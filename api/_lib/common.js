// Shared helpers for the serverless functions.
// Secrets come only from environment variables set in the hosting dashboard.
// Nothing here is ever sent to the browser except model names and timings.
import { readFileSync } from "node:fs";

export const directory = JSON.parse(readFileSync(new URL("./directory.json", import.meta.url), "utf8"));
export const byId = Object.fromEntries(directory.services.map((s) => [s.id, s]));

export const NEBIUS_BASE_URL = process.env.NEBIUS_BASE_URL || "https://api.tokenfactory.nebius.com/v1/";
// Pick a current chat model from the Token Factory catalog and set NEBIUS_MODEL.
export const NEBIUS_MODEL = process.env.NEBIUS_MODEL || "zai-org/GLM-5.3-Flash";

export function councilFor(borough) {
  const b = directory.boroughs.find((x) => x.name === borough);
  if (!b) return null;
  return { id: "my_council", cat: "local", name: `${b.name} Council`, link: `https://www.${b.domain}` };
}

// Best-effort limit per visitor, so a public demo can't run up the token bill.
const hits = new Map();
export function limited(req, perMinute) {
  const ip = String(req.headers["x-forwarded-for"] || req.socket?.remoteAddress || "anon").split(",")[0].trim();
  const key = `${req.url}|${ip}`;
  const now = Date.now();
  const list = (hits.get(key) || []).filter((t) => now - t < 60_000);
  list.push(now);
  hits.set(key, list);
  return list.length > perMinute;
}

export function onlyPost(req, res) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    res.status(405).json({ error: "Use POST" });
    return true;
  }
  return false;
}

// Calls Nebius Token Factory (OpenAI-compatible chat completions).
// Returns the text, the model name Token Factory reports and the real response time.
export async function nebiusChat(messages, { maxTokens = 700, json = false, timeoutMs = 25_000 } = {}) {
  const key = process.env.NEBIUS_API_KEY;
  if (!key) throw Object.assign(new Error("NEBIUS_API_KEY is not set"), { code: "no_key" });
  const started = performance.now();
  const r = await fetch(new URL("chat/completions", NEBIUS_BASE_URL), {
    method: "POST",
    headers: { "Content-Type": "application/json", Authorization: `Bearer ${key}` },
    body: JSON.stringify({
      model: NEBIUS_MODEL,
      messages,
      temperature: 0.3,
      max_tokens: maxTokens,
      ...(json ? { response_format: { type: "json_object" } } : {}),
    }),
    signal: AbortSignal.timeout(timeoutMs),
  });
  const ms = Math.round(performance.now() - started);
  if (!r.ok) {
    const detail = (await r.text()).slice(0, 300);
    throw Object.assign(new Error(`Token Factory returned ${r.status}`), { code: "upstream", status: r.status, detail });
  }
  const data = await r.json();
  return {
    text: data.choices?.[0]?.message?.content || "",
    model: data.model || NEBIUS_MODEL,
    ms,
    usage: data.usage || null,
  };
}

export function parseJson(text) {
  const a = text.indexOf("{");
  const b = text.lastIndexOf("}");
  if (a < 0 || b < a) throw new Error("No JSON in model reply");
  return JSON.parse(text.slice(a, b + 1));
}

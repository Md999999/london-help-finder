// Shared helpers for the serverless functions.
// Secrets come only from environment variables set in the hosting dashboard.
// Nothing here is ever sent to the browser except model names and timings.
import { readFileSync } from "node:fs";

export const directory = JSON.parse(readFileSync(new URL("./directory.json", import.meta.url), "utf8"));
export const byId = Object.fromEntries(directory.services.map((s) => [s.id, s]));

// AI providers. The first one with a key set in the hosting dashboard is used.
// All three speak the OpenAI chat-completions format. Model names change often,
// so each can be overridden with an environment variable.
const PROVIDERS = [
  { name: "Groq", keyVar: "GROQ_API_KEY", base: process.env.GROQ_BASE_URL || "https://api.groq.com/openai/v1/", model: process.env.GROQ_MODEL || "openai/gpt-oss-120b", json: true },
  { name: "Google Gemini", keyVar: "GEMINI_API_KEY", base: process.env.GEMINI_BASE_URL || "https://generativelanguage.googleapis.com/v1beta/openai/", model: process.env.GEMINI_MODEL || "gemini-3.8-flash", json: false },
  { name: "Nebius Token Factory", keyVar: "NEBIUS_API_KEY", base: process.env.NEBIUS_BASE_URL || "https://api.tokenfactory.nebius.com/v1/", model: process.env.NEBIUS_MODEL || "zai-org/GLM-5.3-Flash", json: true },
];
export function aiProvider() {
  return PROVIDERS.find((p) => process.env[p.keyVar]) || null;
}
// Kept for the older Nebius-only code paths.
export const NEBIUS_MODEL = PROVIDERS[2].model;

export function councilFor(borough) {
  const b = directory.boroughs.find((x) => x.name === borough);
  if (!b) return null;
  return { id: "my_council", cat: "local", name: `${b.name} Council`, link: `https://www.${b.domain}` };
}

// The borough council's own money help page (for example BD Money in Barking and Dagenham).
export function moneyFor(borough) {
  const b = directory.boroughs.find((x) => x.name === borough);
  if (!b || !b.money) return null;
  return { id: "my_money", cat: "money", name: `${b.money.name} (${b.name} Council)`, link: b.money.link, phone: b.money.phone };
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

// Calls whichever AI provider is configured (OpenAI-compatible chat completions).
// Returns the text, the model name the provider reports and the real response time.
export async function aiChat(messages, { maxTokens = 900, json = false, timeoutMs = 25_000 } = {}) {
  const p = aiProvider();
  if (!p) throw Object.assign(new Error("No AI key is set"), { code: "no_key" });
  const call = async (useJson) => {
    const started = performance.now();
    const r = await fetch(new URL("chat/completions", p.base), {
      method: "POST",
      headers: { "Content-Type": "application/json", Authorization: `Bearer ${process.env[p.keyVar]}` },
      body: JSON.stringify({
        model: p.model,
        messages,
        temperature: 0.3,
        max_tokens: maxTokens,
        ...(useJson ? { response_format: { type: "json_object" } } : {}),
      }),
      signal: AbortSignal.timeout(timeoutMs),
    });
    return { r, ms: Math.round(performance.now() - started) };
  };
  let { r, ms } = await call(json && p.json);
  // Some models refuse JSON mode; try once more without it.
  if (r.status === 400 && json && p.json) ({ r, ms } = await call(false));
  if (!r.ok) {
    const detail = (await r.text()).slice(0, 300);
    throw Object.assign(new Error(`${p.name} returned ${r.status}`), { code: "upstream", status: r.status, detail });
  }
  const data = await r.json();
  return { text: data.choices?.[0]?.message?.content || "", model: data.model || p.model, provider: p.name, ms, usage: data.usage || null };
}
// Old name, so nothing else breaks.
export const nebiusChat = aiChat;

export function parseJson(text) {
  const a = text.indexOf("{");
  const b = text.lastIndexOf("}");
  if (a < 0 || b < a) throw new Error("No JSON in model reply");
  return JSON.parse(text.slice(a, b + 1));
}

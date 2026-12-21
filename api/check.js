// POST /api/check  { id, borough }
// "Live check": an agent opens the service's official website inside a fresh
// Luxor Sandbox (a real Linux computer in the cloud), checks the page is up and
// pulls out any lines about opening hours, Christmas or closures. Nebius then
// turns that into one plain-English sentence. The result appears on the card.
//
// Safety: only websites already in the checked directory can be visited, and the
// sandbox's network is locked to that one website's domain.
import { LuxorSandbox } from "@luxorai/sandbox";
import { byId, councilFor, moneyFor, limited, onlyPost, nebiusChat } from "./_lib/common.js";

// Runs inside the sandbox. Uses only the Python standard library.
const AGENT_SCRIPT = String.raw`
import sys, json, re, time, html, urllib.request
url = sys.argv[1]
t = time.time()
out = {"url": url}
try:
    req = urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0 (LondonHelpFinder live check)"})
    with urllib.request.urlopen(req, timeout=20) as r:
        out["status"] = r.status
        out["finalUrl"] = r.geturl()
        body = r.read(1500000).decode("utf-8", "ignore")
    m = re.search(r"<title[^>]*>(.*?)</title>", body, re.S | re.I)
    out["title"] = html.unescape(m.group(1)).strip()[:160] if m else ""
    text = re.sub(r"(?is)<(script|style|noscript)[^>]*>.*?</\1>", " ", body)
    text = html.unescape(re.sub(r"(?s)<[^>]+>", " ", text))
    text = re.sub(r"\s+", " ", text)
    keys = re.compile(r"christmas|new year|bank holiday|opening (hours|times)|open (from|until|today)|closed|closure|holiday hours|24/7|24 hours", re.I)
    found = []
    for s in re.split(r"(?<=[.!?])\s+", text):
        if keys.search(s) and 20 < len(s) < 260 and s not in found:
            found.append(s.strip())
        if len(found) >= 4:
            break
    out["snippets"] = found
except Exception as e:
    out["status"] = getattr(e, "code", None)
    out["error"] = type(e).__name__ + ": " + str(e)[:200]
out["fetchMs"] = int((time.time() - t) * 1000)
print(json.dumps(out))
`;

function allowedDomains(link) {
  const host = new URL(link).hostname;
  const base = host.replace(/^www\./, "");
  return [base, `**.${base}`];
}

export default async function handler(req, res) {
  if (onlyPost(req, res)) return;
  if (limited(req, 4)) return res.status(429).json({ error: "Too many checks. Please wait a minute." });
  if (!(process.env.LUXOR_API_KEY || process.env.LUXOR_AUTH_TOKEN)) return res.status(503).json({ error: "Live checks are switched off." });

  const body = typeof req.body === "string" ? JSON.parse(req.body || "{}") : req.body || {};
  const svc = body.id === "my_council" ? councilFor(body.borough) : body.id === "my_money" ? moneyFor(body.borough) : byId[body.id];
  if (!svc || !svc.link || !svc.link.startsWith("https://")) return res.status(400).json({ error: "This service has no website to check." });

  const started = performance.now();
  const sandbox = new LuxorSandbox(); // reads LUXOR_API_KEY or LUXOR_AUTH_TOKEN
  let session;
  try {
    session = await sandbox.create({
      name: `live-check-${svc.id}`,
      cpuCores: 1,
      memoryMb: 1024,
      allowInbound: false,
      allowDomains: allowedDomains(svc.link),
      tags: ["london-help-finder", "live-check"],
    });
    const bootMs = Math.round(performance.now() - started);
    let result = await session.run(["python3", "-c", AGENT_SCRIPT, svc.link], { timeoutMs: 30_000, maxOutputBytes: 64_000 });
    let page;
    if (result.exitCode === 0) {
      page = JSON.parse(new TextDecoder().decode(result.stdout).trim().split("\n").pop());
    } else {
      // Fallback if the image has no Python: a plain status check with curl.
      result = await session.run(["curl", "-sSL", "-o", "/dev/null", "-w", "%{http_code} %{url_effective}", "--max-time", "20", svc.link], { timeoutMs: 30_000 });
      const [code, finalUrl] = new TextDecoder().decode(result.stdout).trim().split(" ");
      page = { url: svc.link, status: Number(code) || null, finalUrl, title: "", snippets: [] };
    }
    const totalMs = Math.round(performance.now() - started);

    const up = page.status >= 200 && page.status < 400;
    let summary = !up
      ? `The website didn't load (${page.status || page.error || "no reply"}). Try phoning instead.`
      : page.snippets?.length
        ? `The website is up. It mentions opening times or closures, shown below. Check them before you go.`
        : `The website is up. It didn't list opening times on its main page, so check before you go.`;
    // Optional: if a Nebius key is set, an open model rewrites the lines as one plain sentence.
    let ai = null;
    if (up && page.snippets?.length && process.env.NEBIUS_API_KEY) {
      try {
        const out = await nebiusChat(
          [
            { role: "system", content: "Summarise website text for someone looking for help in London. One or two short, plain sentences, under 40 words. Only state what the text says; never guess dates or hours that are not in it. If the text is not about opening times or closures, say the page is up and to check times before going." },
            { role: "user", content: `Service: ${svc.name}\nPage title: ${page.title}\nLines found on the page:\n- ${page.snippets.join("\n- ")}` },
          ],
          { maxTokens: 120, timeoutMs: 15_000 },
        );
        summary = out.text.trim().slice(0, 300) || summary;
        ai = { model: out.model, ms: out.ms };
      } catch (e) {
        console.error("summary failed", e.message);
      }
    }

    res.status(200).json({
      id: svc.id,
      up,
      status: page.status,
      title: page.title || "",
      snippets: (page.snippets || []).slice(0, 3),
      summary,
      checkedAt: new Date().toISOString(),
      sandbox: { provider: "Luxor Sandbox", sessionId: session.id || null, bootMs, totalMs, fetchMs: page.fetchMs ?? null, allowedDomains: allowedDomains(svc.link) },
      ai,
    });
  } catch (err) {
    console.error("check failed", err.name, err.message);
    res.status(502).json({ error: "The live check couldn't run right now." });
  } finally {
    if (session) await session.close().catch(() => {});
  }
}

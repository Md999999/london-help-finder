// Tells the page which features are switched on. Never returns key values.
import { aiProvider } from "./_lib/common.js";

export default function handler(req, res) {
  res.setHeader("Cache-Control", "no-store");
  const ai = aiProvider();
  res.status(200).json({
    ai: Boolean(ai),
    provider: ai ? ai.name : null,
    model: ai ? ai.model : null,
    nebius: Boolean(ai), // older pages read this flag
    luxor: Boolean(process.env.LUXOR_API_KEY || process.env.LUXOR_AUTH_TOKEN),
  });
}

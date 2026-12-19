// Tells the page which power-ups are switched on. Never returns key values.
import { NEBIUS_MODEL } from "./_lib/common.js";

export default function handler(req, res) {
  res.setHeader("Cache-Control", "no-store");
  res.status(200).json({
    nebius: Boolean(process.env.NEBIUS_API_KEY),
    model: NEBIUS_MODEL,
    luxor: Boolean(process.env.LUXOR_API_KEY || process.env.LUXOR_AUTH_TOKEN),
  });
}

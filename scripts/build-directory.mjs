// Copies the service directory and borough list out of index.html into
// api/_lib/directory.json, so the server only ever picks real services.
// Run after editing services in index.html:  node scripts/build-directory.mjs
import { readFileSync, writeFileSync } from "node:fs";
import vm from "node:vm";

const html = readFileSync(new URL("../index.html", import.meta.url), "utf8");
const grab = (name) => {
  const m = html.match(new RegExp(`const ${name}=(\\[[\\s\\S]*?\\]);\\n`));
  if (!m) throw new Error(`Could not find ${name} in index.html`);
  return vm.runInNewContext(m[1]);
};
const services = grab("D").map(({ id, cat, name, for: who, what, phone, link }) => ({ id, cat, name, for: who, what, phone, link }));
const boroughs = grab("BOROUGHS").map(([name, domain]) => ({ name, domain }));
writeFileSync(new URL("../api/_lib/directory.json", import.meta.url), JSON.stringify({ services, boroughs }, null, 1) + "\n");
console.log(`Wrote ${services.length} services and ${boroughs.length} boroughs`);

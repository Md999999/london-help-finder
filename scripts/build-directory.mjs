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
const moneyM = html.match(/const MONEY=(\{[\s\S]*?\});\n/);
if (!moneyM) throw new Error("Could not find MONEY in index.html");
const money = vm.runInNewContext("(" + moneyM[1] + ")");
const boroughs = grab("BOROUGHS").map(([name, domain]) => {
  const [moneyName, moneyLink, moneyPhone] = money[name] || [];
  return { name, domain, ...(moneyLink ? { money: { name: moneyName, link: moneyLink, ...(moneyPhone ? { phone: moneyPhone } : {}) } } : {}) };
});
writeFileSync(new URL("../api/_lib/directory.json", import.meta.url), JSON.stringify({ services, boroughs }, null, 1) + "\n");
console.log(`Wrote ${services.length} services and ${boroughs.length} boroughs (${boroughs.filter((b) => b.money).length} with a council money help page)`);

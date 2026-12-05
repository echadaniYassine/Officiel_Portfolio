// Checks every external link used by the site. Run: node scripts/check-links.mjs
import { projects } from "../src/data/projects.js";
import { profile, experience } from "../src/data/profile.js";

const urls = new Map(); // url -> where it is used
const add = (u, where) => u && !urls.has(u) && urls.set(u, where);
projects.forEach((p) => {
  add(p.liveLink, `${p.title} (live)`);
  add(p.githubLink, `${p.title} (code)`);
});
profile.socials.forEach((s) => add(s.url, `social: ${s.name}`));
experience.forEach((e) => add(e.url, `company: ${e.company}`));

// These sites block scripts on purpose, so a failure there only means "check by hand"
const BLOCKS = /linkedin\.com|instagram\.com|(^|\.)x\.com|twitter\.com/;
const headers = { "User-Agent": "Mozilla/5.0 (link-check)" };

async function status(url) {
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), 12000);
  try {
    let res = await fetch(url, { method: "HEAD", redirect: "follow", signal: ctrl.signal, headers });
    if ([400, 403, 405].includes(res.status)) {
      res = await fetch(url, { method: "GET", redirect: "follow", signal: ctrl.signal, headers });
    }
    return res.status;
  } catch (e) {
    return e.name === "AbortError" ? "timeout" : "unreachable";
  } finally {
    clearTimeout(timer);
  }
}

let failed = 0;
for (const [url, where] of urls) {
  const s = await status(url);
  const ok = typeof s === "number" && s >= 200 && s < 400;
  const manual = !ok && BLOCKS.test(new URL(url).hostname);
  if (!ok && !manual) failed++;
  console.log(`${ok ? "OK    " : manual ? "CHECK " : "FAIL  "} ${String(s).padEnd(11)} ${where}\n       ${url}`);
}
console.log(failed ? `\n${failed} link(s) need fixing.` : "\nAll links are fine.");
process.exit(failed ? 1 : 0);
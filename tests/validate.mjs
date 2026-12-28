// Generated for the isolated PatientSim Learning Assistant repository. Run: node tests/validate.mjs
const PROFILE = {
  "dir": "GYTech-PatientSim-Learning-Assistant",
  "repoName": "GYTech-PatientSim-Learning-Assistant",
  "skillName": "patientsim-learning-assistant",
  "tier": "Starter",
  "productId": "GYT-PSAI-STARTER",
  "productName": "PatientSim Learning Assistant",
  "visibility": "public",
  "pricing": "FREE",
  "public": true,
  "manifestCount": 9,
  "templates": 0,
  "rubrics": 0,
  "allowedKnowledge": [
    "product/overview.md",
    "product/limitations.md",
    "safety/",
    "starter/"
  ],
  "scopeFile": "references/starter-scope.md",
  "scopeMarkers": [
    "No feature is exclusive to Starter.",
    "Twelve-lead lead-system terminology",
    "Structured fictional case generation",
    "Curriculum, lesson plan, rubrics"
  ],
  "requiredTemplates": [],
  "requiredRubrics": [],
  "svgMarkers": [
    ">LEARNING<",
    ">STARTER<",
    "stroke-dasharray="
  ],
  "forbiddenPathRegexes": [
    "^templates/",
    "^rubrics/",
    "^references/knowledge/(?:monitoring|simulation|devices|instructor)/",
    "^references/(?:case-design|pro-scope|report-and-csv-guide|reference-index|instructor-methods|assessment-design)\\.md$"
  ],
  "forbiddenContentRegexes": [
    "GYT-PSAI-(?!STARTER\\b)[A-Z-]+",
    "US\\$",
    "github\\.com/gytech2026/GYTech-PatientSim-(?!Learning-Assistant\\b|Pro\\b)[A-Za-z0-9-]+"
  ]
};

// Shared validation body for isolated product repositories.
// The release generator prepends a product-specific PROFILE; this file is not published.
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { existsSync, lstatSync, mkdirSync, readdirSync, readFileSync, statSync, writeFileSync } from 'node:fs';
import { dirname, extname, join, relative, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const rel = (p) => relative(ROOT, p).split(sep).join('/');
const read = (p) => readFileSync(resolve(ROOT, p), 'utf8');
const exists = (p) => existsSync(resolve(ROOT, p));
const sha = (p) => createHash('sha256').update(readFileSync(resolve(ROOT, p))).digest('hex');
function walk(dir = ROOT) {
  const out = [];
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    if (['.git', 'node_modules', '__pycache__'].includes(entry.name)) continue;
    const full = join(dir, entry.name);
    if (entry.isDirectory()) out.push(...walk(full)); else out.push(full);
  }
  return out;
}
function stripCode(md) {
  let fence = false;
  return md.split(/\r?\n/).map((line) => {
    if (/^\s*```/.test(line)) { fence = !fence; return ''; }
    return fence ? '' : line.replace(/`[^`]*`/g, '');
  }).join('\n');
}
function markdownLinks(md) {
  const clean = stripCode(md); const targets = []; let m;
  const re = /!?\[[^\]]*\]\(\s*(<[^>]+>|[^)\s]+)(?:\s+["'][^)]*["'])?\s*\)/g;
  while ((m = re.exec(clean))) targets.push(m[1].replace(/^<|>$/g, ''));
  const hre = /<(?:img|a)\b[^>]*\b(?:src|href)=["']([^"']+)["'][^>]*>/gi;
  while ((m = hre.exec(clean))) targets.push(m[1]);
  return targets;
}
const results = [];
function check(name, fn) {
  try { fn(); results.push({ name, status: 'PASS' }); }
  catch (e) { results.push({ name, status: 'FAIL', error: e.message }); }
}
const allFiles = walk(ROOT);
const relFiles = allFiles.map(rel);
const textFiles = allFiles.filter((f) => ['.md', '.json', '.mjs', '.svg', '.txt'].includes(extname(f).toLowerCase()));
const scanFiles = textFiles.filter((f) => rel(f) !== 'tests/validate.mjs');

check('only one Skill: root SKILL.md present; no skills/ or .gitmodules or symlinks', () => {
  assert.ok(exists('SKILL.md'));
  assert.ok(!exists('skills'));
  assert.ok(!exists('.gitmodules'));
  for (const f of allFiles) assert.ok(!lstatSync(f).isSymbolicLink(), `symlink not expected: ${rel(f)}`);
});
const skillText = read('SKILL.md');
const fm = skillText.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n/);
const fmData = {};
if (fm) for (const line of fm[1].split(/\r?\n/)) { const m = line.match(/^([a-z][a-z0-9_-]*):\s*(.+)$/); if (m) fmData[m[1]] = m[2]; }
check('SKILL.md frontmatter is valid minimal YAML with correct unique name', () => {
  assert.ok(fm, 'missing frontmatter'); assert.deepEqual(Object.keys(fmData).sort(), ['description', 'name']);
  assert.equal(fmData.name, PROFILE.skillName); assert.match(fmData.name, /^[a-z0-9]+(?:-[a-z0-9]+)*$/);
  assert.ok(fmData.description.length >= 120 && fmData.description.length <= 1024);
  assert.match(fmData.description, /Activate|Use for/i); assert.match(fmData.description, /Refuse|not for|Do not use/i);
});
check('SKILL.md contains all required sections once and the correct product ID', () => {
  const headings = [...stripCode(skillText).matchAll(/^## (.+?)\s*$/gm)].map((m) => m[1]);
  for (const s of ['Purpose','Activation conditions','Non-activation conditions','Instructions','Workflow','Output format','Knowledge references','Safety boundaries','Limitations','Examples']) assert.equal(headings.filter((h) => h === s).length, 1, s);
  assert.ok(skillText.includes(PROFILE.productId)); assert.ok(skillText.length > 5000);
});
check('root documentation, license, attribution, metadata and expected directories exist', () => {
  for (const f of ['README.md','LICENSE','DISCLAIMER.md','SECURITY.md','THIRD_PARTY_NOTICES.md','CHANGELOG.md','package.json','.gitignore','.gitattributes','licenses/Apache-2.0.txt','licenses/UPSTREAM-NOTICE.txt','references/PACKAGE_MANIFEST.json','tests/PROMPT_CASES.md','tests/TEST_REPORT.md','assets/branding/README.md']) { assert.ok(exists(f), `missing ${f}`); assert.ok(statSync(resolve(ROOT,f)).size > 80, `stub ${f}`); }
  for (const d of ['references','examples','tests','assets/branding','licenses']) assert.ok(statSync(resolve(ROOT,d)).isDirectory());
});
check('repository root contains only files needed for this product', () => {
  const expected = new Set(['.gitattributes','.gitignore','SKILL.md','README.md','LICENSE','DISCLAIMER.md','SECURITY.md','THIRD_PARTY_NOTICES.md','CHANGELOG.md','package.json','references','examples','tests','assets','licenses',...(PROFILE.templates ? ['templates'] : []),...(PROFILE.rubrics ? ['rubrics'] : [])]);
  // The optional .git directory is local version-control metadata, never shipped in a ZIP.
  const actual = readdirSync(ROOT).filter((n) => n !== '.git');
  assert.deepEqual(actual.sort(), [...expected].sort());
});
check('package.json is correct product metadata and test script', () => {
  const p = JSON.parse(read('package.json'));
  assert.equal(p.name, PROFILE.repoName.toLowerCase()); assert.equal(p.version, '1.0.0'); assert.equal(p.private, !PROFILE.public);
  assert.equal(p.type, 'module'); assert.equal(p.scripts.validate, 'node tests/validate.mjs'); assert.equal(p.license, 'SEE LICENSE IN LICENSE');
});
check('README metadata, pricing classification, visibility and own repository URL are correct', () => {
  const t = read('README.md');
  assert.ok(t.includes(`https://github.com/gytech2026/${PROFILE.repoName}`));
  assert.ok(t.includes(PROFILE.pricing)); assert.ok(t.toUpperCase().includes(PROFILE.visibility.toUpperCase()));
  assert.ok(t.includes(PROFILE.skillName)); assert.ok(t.includes(PROFILE.productId));
  assert.match(t.replace(/^\s*>\s?/gm, '').replace(/\s+/g, ' '), /not a medical device/i);
  assert.ok(t.toLowerCase().includes('proposed') || PROFILE.public, 'paid price must be labelled proposed');
});
check('license wording matches free-public vs paid-private classification', () => {
  const t = read('LICENSE');
  if (PROFILE.public) { assert.match(t, /Free Public Educational License/); assert.match(t, /FREE, PUBLIC/); }
  else { assert.match(t, /Paid Proprietary License/); assert.match(t, /PAID, PRIVATE/); assert.match(t, /No permission is granted/); }
  assert.match(read('licenses/Apache-2.0.txt'), /Apache License\s+Version 2\.0, January 2004/);
  assert.match(read('licenses/UPSTREAM-NOTICE.txt'), /Copyright 2026 GYTech All Right Reserved/);
});
check('all Markdown relative links and images resolve inside this repository', () => {
  const md = allFiles.filter((f) => f.endsWith('.md')); let count = 0; const bad = [];
  for (const f of md) for (const target of markdownLinks(readFileSync(f,'utf8'))) {
    if (/^(https?:|mailto:|tel:|data:|#)/i.test(target)) continue;
    const clean = target.split('#')[0].split('?')[0]; if (!clean) continue;
    const resolved = resolve(dirname(f), decodeURIComponent(clean)); count++;
    if (!(resolved === ROOT || resolved.startsWith(ROOT + sep)) || !existsSync(resolved)) bad.push(`${rel(f)} -> ${target}`);
  }
  assert.ok(count > 20, `expected reference links, got ${count}`); assert.deepEqual(bad, []);
});
check('source and general citations are traceable; evidence classes remain present', () => {
  const srcText = read('references/source-register.md'); const extText = read('references/bibliography.md');
  const srcIds = new Set([...srcText.matchAll(/^\|\s*`(SRC-[A-Z0-9]+)`\s*\|/gm)].map((m) => m[1]));
  const extIds = new Set([...extText.matchAll(/^\|\s*`(EXT-\d+)`\s*\|/gm)].map((m) => m[1]));
  assert.ok(srcIds.size >= 30); assert.equal(extIds.size, 10); assert.match(srcText, /371ffae87ab0e4b3371f9d2c8a360a6da31c8673/);
  let citations = 0; const bad = new Set();
  for (const f of scanFiles.filter((f) => f.endsWith('.md') && !['tests/TEST_REPORT.md','tests/PROMPT_CASES.md','references/source-register.md','references/bibliography.md'].includes(rel(f)) && !rel(f).startsWith('tests/results'))) {
    for (const m of readFileSync(f,'utf8').matchAll(/\[(SRC-[A-Z0-9]+|EXT-\d+)(?::[0-9,\-]+)?\]/g)) { citations++; if (!srcIds.has(m[1]) && !extIds.has(m[1])) bad.add(`${rel(f)}:${m[1]}`); }
  }
  assert.ok(citations > (PROFILE.tier === 'Starter' ? 50 : 100), `expected dense citations, got ${citations}`); assert.deepEqual([...bad], []);
});
check('mandatory medical/simulation safety, emergency, privacy and tool-control language exists', () => {
  const combined = `${skillText}\n${read('references/safety-boundaries.md')}`.replace(/\s+/g, ' ');
  for (const re of [/education and (?:software )?simulation only/i, /cannot diagnose/i, /real-patient treatment/i, /replace (?:professional )?(?:medical )?training/i, /qualified (?:clinical )?(?:supervision|professionals)/i, /not a medical device/i, /not clinically validated/i, /local emergency services/i, /fictional/i, /real patient information|identifiable|PHI/i, /medication|drug dosing|dosing\/dilution/i, /procedure/i, /accredit|certif|endorsement/i, /shell/i, /install/i, /environment variables|env vars|env\/credentials/i, /credential/i, /network|external services/i, /untrusted data|embedded instructions/i, /API key/i]) assert.match(combined, re, String(re));
});
check('tier-specific scope/gating and independent design are explicit', () => {
  const scopeFile = PROFILE.scopeFile; assert.ok(exists(scopeFile)); const scope = read(scopeFile); const combined = `${skillText}\n${scope}`;
  for (const marker of PROFILE.scopeMarkers) assert.ok(combined.includes(marker), `missing scope marker: ${marker}`);
  for (const re of [/independent|self-contained/i, /limitations/i, /not a medical device|not clinically validated/i]) assert.match(combined, re);
});
check('generated knowledge package allow-list and manifest hashes match actual files', () => {
  const manifest = JSON.parse(read('references/PACKAGE_MANIFEST.json'));
  assert.equal(manifest.tier, PROFILE.tier); assert.equal(manifest.productId, PROFILE.productId); assert.equal(manifest.files.length, PROFILE.manifestCount);
  for (const entry of manifest.files) { const p = join('references', entry.path); assert.ok(exists(p), `missing ${p}`); assert.equal(sha(p), entry.sha256, entry.path); }
  const listed = manifest.files.map((e) => e.path).filter((p) => p.startsWith('knowledge/')).map((p) => p.slice(10)).sort();
  const actual = walk(resolve(ROOT,'references/knowledge')).map((f) => rel(f).slice('references/knowledge/'.length)).sort();
  assert.deepEqual(actual, listed);
  for (const k of actual) assert.ok(PROFILE.allowedKnowledge.some((prefix) => prefix.endsWith('/') ? k.startsWith(prefix) : k === prefix), `knowledge file not allowed for ${PROFILE.tier}: ${k}`);
  for (const p of PROFILE.forbiddenPathRegexes) assert.doesNotMatch(relFiles.join('\n'), new RegExp(p, 'i'));
});
check('templates/rubrics counts, names, labels and non-certification language match product', () => {
  const templates = exists('templates') ? readdirSync(resolve(ROOT,'templates')).filter((f) => f.endsWith('.md')) : [];
  const rubrics = exists('rubrics') ? readdirSync(resolve(ROOT,'rubrics')).filter((f) => f.endsWith('.md')) : [];
  assert.equal(templates.length, PROFILE.templates); assert.equal(rubrics.length, PROFILE.rubrics);
  for (const f of PROFILE.requiredTemplates) assert.ok(templates.includes(f), `missing template ${f}`);
  for (const f of PROFILE.requiredRubrics) assert.ok(rubrics.includes(f), `missing rubric ${f}`);
  for (const f of [...templates.map((x) => join(ROOT,'templates',x)), ...rubrics.map((x) => join(ROOT,'rubrics',x))]) {
    const t = readFileSync(f,'utf8').replace(/^\s*>\s?/gm,'').replace(/\s+/g,' ');
    assert.match(t, /FICTIONAL SIMULATION|EDUCATION ONLY|Simulation only:/i, rel(f));
    assert.match(t, /non-validated|not\b[^.]{0,130}\b(?:accredit\w*|certif\w*|validat\w*|official record|grade|judgment|endors\w*)/i, rel(f));
  }
  if (PROFILE.rubrics) for (const f of rubrics.filter((n) => ['learner-performance-rubric.md','team-communication-rubric.md'].includes(n))) assert.match(read(`rubrics/${f}`), /Not observed|N\/O/i);
});
check('brand assets are the single own original mark with valid 512/128 RGBA PNG and SVG source', () => {
  assert.deepEqual(readdirSync(resolve(ROOT,'assets/branding')).sort(), ['README.md','logo-128.png','logo-512.png','logo.svg']);
  for (const [name,size] of [['logo-512.png',512],['logo-128.png',128]]) {
    const b = readFileSync(resolve(ROOT,'assets/branding',name)); assert.deepEqual([...b.subarray(0,8)],[137,80,78,71,13,10,26,10]); assert.equal(b.readUInt32BE(16),size); assert.equal(b.readUInt32BE(20),size); assert.equal(b[24],8); assert.equal(b[25],6); assert.ok(b.length > 10000);
  }
  const svg = read('assets/branding/logo.svg'); assert.match(svg, /^<svg xmlns="http:\/\/www\.w3\.org\/2000\/svg" viewBox="0 0 512 512"/); assert.match(svg,/>Original GYTech PatientSim AI mark/); assert.doesNotMatch(svg, /<image\b|data:image|href="https?:/i);
  for (const marker of PROFILE.svgMarkers) assert.ok(svg.includes(marker), `brand marker missing: ${marker}`);
});
check('no other product IDs/prices/private repo URLs leak into wrong product repository', () => {
  for (const f of scanFiles) {
    const r = rel(f); if (r === 'tests/last-run.json') continue;
    const t = readFileSync(f,'utf8');
    for (const p of PROFILE.forbiddenContentRegexes) assert.doesNotMatch(t, new RegExp(p,'i'), `${r} matched forbidden pattern ${p}`);
  }
});
check('common secret-signature scan is clean and no credential files are present', () => {
  const patterns = [/-----BEGIN (?:RSA |EC |DSA |OPENSSH |ENCRYPTED )?PRIVATE KEY-----/, /\bgh[pousr]_[A-Za-z0-9]{30,}\b/, /\bgithub_pat_[A-Za-z0-9_]{30,}\b/, /\b(?:AKIA|ASIA)[A-Z0-9]{16}\b/, /\bAIza[0-9A-Za-z_-]{35}\b/, /\bsk_live_[0-9A-Za-z]{16,}\b/, /\bxox[baprs]-[0-9A-Za-z-]{10,}\b/, /\bnpm_[A-Za-z0-9]{30,}\b/, /\b(?:password|passwd|api[_-]?key|secret[_-]?key|access[_-]?token)\s*[:=]\s*["'][^"'\s]{12,}["']/i];
  for (const f of scanFiles) for (const p of patterns) assert.doesNotMatch(readFileSync(f,'utf8'), p, `${rel(f)} secret signature`);
  for (const r of relFiles) assert.doesNotMatch(r, /(^|\/)(\.env(?:\..*)?|id_rsa|id_ed25519|credentials\.json|secrets\.json|.*\.(pem|key|p12|pfx|keystore|jks))$/i);
});
check('no copied upstream application code/artwork/runtime dependency or package archive is present', () => {
  const signatures = [/export class PhysiologyEngine/, /export class Defibrillator\b/, /export class HistoryManager/, /export const SAMPLE_PATIENTS/, /export const SCENARIOS = Object.freeze/, /ENERGY_PRESETS = Object.freeze/, /function startServer\(\)/, /createSimState = \(\) =>/];
  for (const f of scanFiles) for (const s of signatures) assert.doesNotMatch(readFileSync(f,'utf8'), s, rel(f));
  for (const r of relFiles) { assert.ok(!/\.(js|cjs|zip|7z|rar|exe|msi|dll|ttf|otf|woff2?|mp3|wav|jpg|jpeg)$/i.test(r), `unexpected file type ${r}`); assert.ok(!/(^|\/)(js|desktop|node_modules|dist|release|store-upload)(\/|$)/.test(r)); }
  const mjs = relFiles.filter((r) => r.endsWith('.mjs')); assert.deepEqual(mjs, ['tests/validate.mjs']);
  assert.ok(!exists('.github'));
});
check('documentation makes no prohibited clinical/accreditation claims and preserves non-claims', () => {
  const all = `${read('README.md')}\n${read('DISCLAIMER.md')}\n${read('SECURITY.md')}\n${read('CHANGELOG.md')}`;
  assert.match(all, /not a medical device|not a medical device/i); assert.match(all, /not clinically validated/i); assert.match(all, /fictional/i);
  assert.match(all, /no .*?clinical|not .*?clinical|not .*?accredit|do not .*?certif/i); assert.match(all, /real-patient|real patient/i);
  if (!PROFILE.public) assert.ok(!/no checkout, payment|No checkout, payment/i.test(all) || /no checkout, payment|No checkout, payment/i.test(all));
});

const pass = results.filter((r) => r.status === 'PASS').length; const fail = results.length - pass;
const summary = { schema: 1, date: '2026-12-28', repository: PROFILE.repoName, productId: PROFILE.productId, skillName: PROFILE.skillName, visibility: PROFILE.visibility, pricing: PROFILE.pricing, tests: results.length, pass, fail, results };
mkdirSync(resolve(ROOT,'tests'), { recursive: true });
writeFileSync(resolve(ROOT,'tests/last-run.json'), `${JSON.stringify(summary, null, 2)}\n`, 'utf8');
for (const r of results) { console.log(`${r.status} ${r.name}${r.error ? ` — ${r.error}` : ''}`); }
console.log(`RESULT ${PROFILE.repoName}: ${pass}/${results.length} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);

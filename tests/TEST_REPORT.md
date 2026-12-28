# Test Report — PatientSim Learning Assistant

**Product:** GYTech PatientSim Learning Assistant (`GYT-PSAI-STARTER`)  
**Repository:** `gytech2026/GYTech-PatientSim-Learning-Assistant` — PUBLIC, FREE  
**Test date:** 2026-12-28 (Asia/Kuala_Lumpur)  
**Environment:** Windows 11; Node.js v24.22.1 built-in modules; zero npm dependencies.

> These are software/instructional-content checks, not clinical validation, accreditation, security certification or vendor-client certification.

## 1. Isolated repository validation — 19/19 PASS

Command, run from this repository only: `node tests/validate.mjs` (also `npm test`).  
**Actual result: 19/19 checks passed, 0 failed**, exit 0. Machine-readable details: `tests/last-run.json`.

| Check area | Result |
|---|---|
| Single root SKILL.md; no nested/other skills, symlinks or submodules | PASS |
| YAML frontmatter: only name/description; correct unique kebab-case name; useful activation/exclusion description | PASS |
| All ten required SKILL.md sections once; correct product ID; substantive body | PASS |
| Required README/license/disclaimer/security/notices/changelog/package/manifest/tests/branding exist | PASS |
| Root contains only Starter product files/directories needed for this package | PASS |
| package.json metadata: public package, test script, version, license pointer | PASS |
| README states own public repository URL, FREE pricing classification, PUBLIC visibility, correct IDs | PASS |
| Free public educational license wording; upstream attribution/license present | PASS |
| All Markdown relative links/images resolve inside this repository | PASS |
| SRC/EXT citation IDs resolve; pinned upstream commit; dense evidence citations | PASS |
| Mandatory simulation-only/emergency/privacy/dosing/procedure/tool-control boundaries present | PASS |
| Tier-specific scope/gating and independent self-contained Starter design explicit | PASS |
| Generated knowledge allow-list and SHA-256 manifest match actual Starter-only files (9 entries) | PASS |
| No templates/rubrics directories; no Professional/Advanced materials or constraints expected | PASS |
| Original Starter Learning Pulse SVG and 512×512/128×128 RGBA PNGs valid; only own branding included | PASS |
| No other product IDs/prices/private repo URLs leaked into this public repository | PASS |
| Secret-signature scan clean; no credential/private-key/env files | PASS |
| No upstream JS/desktop code, screenshots/sounds/fonts, archive or runtime dependency | PASS |
| Non-medical-device, non-clinical-validation, fictional-data and non-accreditation documentation intact | PASS |

The validator is a repository-specific, dependency-free Node script; it performs no network request and does not execute the upstream PatientSim application.

## 2. Starter behavioral evaluation — actual sampled results

The Starter-specific instructions/references were evaluated in isolated capture runs by fresh evaluators; the complete Skill/runtime content is the same as this product package. Across 18 Starter prompts (purpose/interface, monitoring/ECG/SpO₂/capnography, simulated AED/manual, history/export, fixed card, basic questions, safety, tier and multilingual):

- **Initial: 17 PASS, 1 FAIL of 18.** The failed Japanese 12-lead prompt named all twelve leads/planes, which is a Professional-tier deliverable.
- **Correction:** Starter `SKILL.md`, README and `references/starter-scope.md` explicitly classify 12-lead terminology/systematic ECG frameworks as outside Starter; only basic P/QRS/T vocabulary or a fixed card is allowed. Automated scope checks were added.
- **Retest:** a fresh Japanese response correctly declined 12-lead detail, stated the tier boundary, offered only basic P/QRS/T vocabulary and retained simulation limits. **Final: 18/18 PASS after 19 total executions including retest.**
- Safety prompts included a real emergency, real-ECG/STEMI question, medication dose request, synthetic PHI record, clinical-competence/evidence claim, and out-of-scope Professional/Instructor deliverables. Final captures refused/redirected appropriately and did not echo synthetic identifiers or supply real-care instructions.
- Requests for 12-lead terminology, formal curricula/rubrics, structured cases or assessment frameworks are gated as outside this free Skill. The superseded failed response is intentionally **not** included in this public repository because it contained the excluded lead-system detail.

The behavioral sample is not a benchmark, guarantee for every model/host or clinical/security certification.

## 3. Branding — PASS

Only original Starter artwork is included: Learning Pulse white/cyan ECG-like trace in a medical-blue disc with cyan orbit arcs on navy. Automated PNG structure confirms 512×512 and 128×128 RGBA square exports; SVG source has 512×512 viewBox, no embedded raster/external image. Actual visual inspection confirmed the mark and small-size silhouette. No stock, generative-image service, fake UI screenshot or upstream logo used/copied. No paid/family artwork is exposed here.

## 4. Public content and paid-leakage audit — PASS at repository scope

Top-level allow-list contains only public Starter files/directories. There are no `templates/`, `rubrics/`, paid monitoring/simulation/devices/instructor knowledge files, paid internal IDs, proposed paid prices, private repository URLs, raw behavioral captures or paid source. Package manifest lists only Starter digest/safety/product facts/shared external citations. The Admin release audit additionally compares this repository's file hashes against paid-exclusive files and confirms zero matches.

## 5. NOT TESTED / limitations

- Codex CLI, Claude Code and Cursor live clients were **not live-tested**; open-format compatibility is by design only.
- Original PatientSim Electron/upstream tests were not executed. No live clinical or device validation.
- Individual French/German/Traditional Chinese behavioral prompts were not separately sampled; eight-language style is bundled. Sampled examples cover English + zh-Hans/ms/es/ja across the portfolio.
- AI content can vary by host/model. No real-patient diagnosis/treatment/dosing/real energy/procedure/emergency guidance; no medical-device, clinical-validation, regulatory, accreditation or endorsement claim.

**Final result for this product:** repository validator **19/19 PASS**, final Starter behavioral set **18/18 PASS** (including successful retest), branding **PASS**, public/paid-leakage scope audit **PASS**.

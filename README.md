# PatientSim Learning Assistant

**GYTech PatientSim AI — Free Starter Skill**  
**Publisher:** GYTech | Digital Services Solutions  
**Product:** PatientSim Learning Assistant  
**Internal product ID:** `GYT-PSAI-STARTER`  
**Skill name:** `patientsim-learning-assistant`  
**Pricing classification:** FREE · **Repository visibility:** PUBLIC  
**Repository:** <https://github.com/gytech2026/GYTech-PatientSim-Learning-Assistant>  
**Version:** 1.0.0

![PatientSim Learning Assistant original mark](assets/branding/logo-512.png)

> **Simulation only — education with fictional data.** Not a medical device or
> clinically validated. Cannot diagnose or recommend treatment for real patients,
> replace professional medical training or qualified clinical supervision, or be
> used for real emergencies. All patients and learners are fictional. For a real
> emergency, contact local emergency services and qualified professionals.

An independent, public, free Starter Agent Skill for beginners exploring GYTech
PatientSim Pro. It packages plain-language explanations, introductory waveform and
monitoring vocabulary, a small practice-question generator and four fixed
orientation scenarios. **This repository contains only the Starter Skill.**

## What is included

- [`SKILL.md`](SKILL.md) — self-contained instructions, activation/non-activation,
  workflow, output formats, safety boundaries, limitations and read-when paths.
- `references/` — Starter-only knowledge digests, safety/privacy guidance, question
  and output guides, multilingual style and its own SHA-256 package manifest.
- [`examples/`](examples/basic-explanation.md) — worked beginner explanation,
  practice set and safe refusal/scope examples.
- `tests/` — prompt cases, dependency-free validator and actual Starter test report.
- `assets/branding/` — only the original Starter Learning Pulse SVG/PNG assets.

### Use it for

- Purpose and main screen areas of PatientSim Pro.
- Basic monitoring terms including HR, SpO₂, pleth, RR, EtCO₂ and NIBP.
- Introductory ECG/waveform vocabulary and conceptual simulated AED vs manual mode.
- Event-history and simulation export purposes.
- Three-to-five basic recall/comprehension questions with answers.
- One of four fixed short orientation cards.

### Scope limits

Starter is an introduction. It does **not** include comprehensive instructor
curricula, formal lesson plans, advanced structured scenario authoring, a
comprehensive assessment/rubric framework, multi-stage training reports, a full
paid educational library, or any paid Skill code. It never provides real-patient
diagnosis/treatment, medication doses/dilutions, real shock-energy advice,
emergency treatment sequences, procedure instructions, PHI processing or
accreditation/certification claims. Requests beyond Starter are refused/redirected
rather than fulfilled under another name.

## Install or use

Use this repository directory as a standalone Agent Skills package. The root
[`SKILL.md`](SKILL.md) has valid minimal YAML frontmatter (`name`, `description`).
Make it available in a compatible host's documented skill location/import
mechanism. No proprietary runtime, API key, network access, package install,
marketplace account or shell command is required for the Skill itself.

The open Agent Skills layout is intended to work with compatible hosts including
Codex CLI, Claude Code and Cursor. Those vendor clients were **not live-tested**
for this delivery; compatibility is by open format/design, not vendor
certification.

## Independent validation

Requires Node.js 18+ for the local validator only; there are no npm dependencies.

```powershell
node tests/validate.mjs
```

Actual automated, behavioral and visual results are in
[`tests/TEST_REPORT.md`](tests/TEST_REPORT.md). The passing Starter behavior was
evaluated independently using this product's own instructions and references.

## Evidence and safety

Software facts are pinned to GYTech PatientSim Pro v1.0.2 at upstream commit
`371ffae87ab0e4b3371f9d2c8a360a6da31c8673`; `references/source-register.md` maps
claims to source paths/lines. General educational vocabulary comes from the real
external sources in `references/bibliography.md`. Paired medical terminology is
important; English is authoritative and multilingual output guidance is bundled.

- [Medical/educational disclaimer](DISCLAIMER.md)
- [Security and privacy policy](SECURITY.md)
- [Third-party/upstream notices](THIRD_PARTY_NOTICES.md)
- [Free public educational license](LICENSE)
- [Changelog](CHANGELOG.md)

No clinical validation, regulatory approval, accreditation or official endorsement
is claimed. Other GYTech PatientSim AI products, if offered, are maintained as
separate repositories and are not part of this public Starter package.

<p align="center">
  <img src="assets/branding/logo-512.png" alt="PatientSim Learning Assistant — original Learning Pulse mark" width="180" height="180">
</p>

<h1 align="center">PatientSim Learning Assistant</h1>

<p align="center"><strong>Learn the language of PatientSim Pro — one clear concept at a time.</strong></p>

<p align="center">
  <img alt="Product: Starter" src="https://img.shields.io/badge/PRODUCT-STARTER-2474E8?style=flat-square&labelColor=0B2238">
  <img alt="Visibility: Public" src="https://img.shields.io/badge/VISIBILITY-PUBLIC-0F766E?style=flat-square&labelColor=0B2238">
  <img alt="Pricing classification: Free" src="https://img.shields.io/badge/PRICING-FREE-22B8CF?style=flat-square&labelColor=0B2238">
  <img alt="Agent Skill: SKILL.md" src="https://img.shields.io/badge/AGENT%20SKILL-SKILL.md-3B9CFF?style=flat-square&labelColor=0B2238">
  <img alt="Validation: 19 of 19 passed" src="https://img.shields.io/badge/VALIDATION-19%2F19%20PASS-0F766E?style=flat-square&labelColor=0B2238">
</p>

> **Simulation only — education and software simulation with fictional data.** Not a medical device or clinically validated. This Skill cannot diagnose or recommend treatment for real patients, replace professional medical training or qualified clinical supervision, or guide real emergencies. For a real emergency, contact local emergency services and qualified professionals.

---

## Overview

**PatientSim Learning Assistant** is the free, public Starter entry into the GYTech PatientSim AI family. It turns the first steps of learning GYTech PatientSim Pro into clear, approachable explanations: what the interface shows, what the monitoring labels mean, how waveform vocabulary differs from numbers, and why simulated values can become unavailable.

Built as a self-contained Agent Skill, it gives beginners a calm starting point without exposing instructor curricula, advanced scenario authoring or paid Skill source. It is designed for students, first-time simulation learners and educators who want concise orientation material grounded in verified simulator behaviour.

<p align="center"><strong>Beginner-friendly by design. Evidence-pinned by default. Simulation-only by principle.</strong></p>

## At a glance

| | |
|---|---|
| **Product** | PatientSim Learning Assistant |
| **Internal product ID** | `GYT-PSAI-STARTER` |
| **Skill name** | `patientsim-learning-assistant` |
| **Tier / pricing classification** | **FREE** · Starter |
| **Repository visibility** | PUBLIC |
| **Repository** | <https://github.com/gytech2026/GYTech-PatientSim-Learning-Assistant> |
| **Version** | 1.0.0 |
| **Format** | Open SKILL.md convention — YAML frontmatter + Markdown references |
| **Runtime** | Read-only, offline, conversation-only; no API key, dependency or network required |
| **Evidence baseline** | GYTech PatientSim Pro v1.0.2, commit `371ffae87ab0e4b3371f9d2c8a360a6da31c8673` |

## What you can learn

| Focus | What the Skill helps with |
|---|---|
| **Orientation** | The purpose of PatientSim Pro and its five interface areas: status bar, waveforms, vital-signs rail, defibrillator panel and control dock. |
| **Monitoring vocabulary** | Plain-language explanations of HR, SpO₂, pleth, RR, EtCO₂, NIBP and related terminology, including why a simulated reading may be unavailable rather than zero. |
| **ECG foundations** | The P wave, QRS complex and T wave as introductory waveform vocabulary — explicitly approximate and non-diagnostic. |
| **Respiratory concepts** | The difference between a pulse-related pleth waveform, breathing movement and the exhaled-CO₂ capnogram. |
| **Simulation literacy** | The conceptual difference between the simulated AED workflow and operator-controlled manual mode, plus the purpose of simulation event history and exports. |
| **Practice** | Three-to-five basic recall/comprehension questions with answers, and four short fixed orientation scenarios. |

## Try these prompts

- “I'm new to PatientSim. What is it for, and what are the main parts of the screen?”
- “Explain SpO₂ and pleth for a beginner. How are they connected in the simulation?”
- “What do P wave, QRS complex and T wave mean? Keep it introductory.”
- “How is the simulated AED interface different from manual mode?”
- “What can I export from event history?”
- “Give me one of your introductory scenarios.”

The Skill answers in the requested language. English is the authoritative source; initial guidance covers English, Simplified Chinese, Traditional Chinese, Malay, Spanish, French, German and Japanese. Technical terms can be shown with their English equivalent to preserve meaning.

## Scope, by design

| Included in this free public release | Deliberately not included |
|---|---|
| Clear beginner explanations and a small question set | Comprehensive instructor curricula or lesson plans |
| Four fixed orientation cards drawn from public simulator behaviour | Advanced structured scenario authoring or multi-stage plans |
| Starter-only knowledge digests, examples and tests | Rubrics, competency mapping, structured debrief programmes or multi-learner reports |
| Its own original Learning Pulse branding | Any paid Skill source, paid knowledge library or private repository content |

Requests outside this scope are politely refused or redirected. Starter never silently produces an advanced deliverable under a different name.

## Quick start

1. **Make the Skill available.** Use this repository directory with a compatible Agent Skills host's documented skill location/import mechanism, or have the Agent load [`SKILL.md`](SKILL.md).
2. **Ask an introductory question.** Start with a concept, a term or one of the fixed scenarios above.
3. **Use the built-in boundaries.** The Skill reads only its own bundled references and returns its answer in conversation — it does not run the simulator, execute code, access the network or modify files.

No proprietary runtime, API key, external service or `npm install` is required. The open Agent Skills layout is intended for compatible hosts including Codex CLI, Claude Code and Cursor; those vendor clients were **not live-tested** for this release, so compatibility is by format design rather than vendor certification.

### One-time local validation

Node.js 18+ is needed only to run the included dependency-free validator:

```powershell
node tests/validate.mjs
```

## Inside the package

```text
GYTech-PatientSim-Learning-Assistant/
├── SKILL.md                    # Agent entry point and scope contract
├── README.md                   # This product overview
├── assets/branding/            # Original Starter SVG + 512/128 RGBA PNGs
├── references/
│   ├── knowledge/              # Starter-only digests, safety and product facts
│   ├── bibliography.md         # Real external references for general vocabulary
│   ├── source-register.md      # Path/line evidence pinned to upstream commit
│   └── PACKAGE_MANIFEST.json   # SHA-256 of the complete Starter knowledge bundle
├── examples/                   # Worked explanation, practice set, refusal examples
├── tests/                      # Prompt cases, standalone validator, actual report
├── licenses/                   # Upstream Apache-2.0/NOTICE attribution
└── LICENSE                     # Free Public Educational License 1.0
```

### Evidence you can trace

- **Verified software facts** are tied to `SRC-*` entries in [`references/source-register.md`](references/source-register.md), pinned to the audited upstream commit.
- **General educational vocabulary** is tied to real external sources in [`references/bibliography.md`](references/bibliography.md).
- **Simulation-only teaching design** is labelled as authored educational guidance — never clinical validation.

## Validation snapshot

| Check | Actual result |
|---|---|
| Isolated repository validator — `node tests/validate.mjs` | **19/19 PASS, 0 failed** |
| Starter behavioral sample | Final **18/18 PASS** after scope hardening and a fresh retest for the single earlier tier-boundary failure |
| Original branding inspection | **PASS** — own mark only; valid 512×512 and 128×128 RGBA exports |
| Public-content / paid-leakage audit | **PASS** — only Starter material; no paid-exclusive content or metadata |

Full results, tested scope and NOT-TESTED items: [`tests/TEST_REPORT.md`](tests/TEST_REPORT.md).

## Safety and non-claims

This Skill exists for **education and software simulation using fictional data only**. It cannot diagnose or recommend treatment for a real patient, prescribe or calculate medication doses, give real-world defibrillation energy or emergency treatment sequences, perform procedures, replace qualified training/supervision, or make real emergency decisions. It does not process real patient information and must not be used to collect personal data.

PatientSim models are approximate educational representations. This free Starter material is not clinically validated, accredited, certified, regulator-approved or officially endorsed, and no clinical or learning-effectiveness outcome is guaranteed. A passing validator result is software assurance for the package — not clinical validation. Agent behavior can vary by host/model.

See [`DISCLAIMER.md`](DISCLAIMER.md) and [`SECURITY.md`](SECURITY.md) for the full boundaries.

## License and attribution

Original Starter materials are released under the **GYTech PatientSim Learning Assistant — Free Public Educational License 1.0** ([`LICENSE`](LICENSE)). It is free to use for non-commercial educational purposes with attribution and notices retained; it does not grant rights to other GYTech products or marks.

Upstream GYTech PatientSim Pro remains under Apache-2.0. No upstream application code, screenshots, sounds or logo were copied. Attribution is preserved in [`THIRD_PARTY_NOTICES.md`](THIRD_PARTY_NOTICES.md) and [`licenses/`](licenses/UPSTREAM-NOTICE.txt).

---

<p align="center"><strong>GYTech | Digital Services Solutions</strong><br><sub>PatientSim Learning Assistant · Free Starter Agent Skill · Simulation only</sub></p>

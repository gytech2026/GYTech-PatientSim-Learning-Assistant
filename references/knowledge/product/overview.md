# Product Overview — GYTech PatientSim Pro

> **Use class:** verified software background. This file describes the upstream
> simulator, not the AI Skills. PatientSim Pro is an educational software
> simulation, not a medical device and not clinically validated
> `[SRC-DISCLAIMER]`.

## Identity

| Field | Verified fact |
|---|---|
| Product | GYTech PatientSim Pro |
| Full title | Advanced Patient Vital Signs Monitor & Defibrillator Simulator |
| Publisher / copyright holder | GYTech |
| Version at audit | 1.0.2 `[SRC-STATE:14-18]` `[SRC-PACKAGE]` |
| Application type | Browser-based multiparameter monitoring and emergency-response simulator; an Electron desktop shell wraps the same renderer `[SRC-README]` `[SRC-ARCH]` |
| Upstream license | Apache-2.0 `[SRC-LICENSE]` `[SRC-NOTICE]` |
| Upstream visibility at audit | Public repository `gytech2026/GYTech-PatientSim-Pro`, commit `371ffae` `[SRC-REPO]` |

The upstream project is public and open source; **this AI Skills repository is a
separate private, closed-source work**. The upstream project was not renamed,
modified, or made private.

## Purpose

PatientSim Pro combines a bedside-monitor style interface with a software-only
defibrillator/pacing simulation so learners can explore monitoring concepts,
waveforms, alarms, scenario progression and simulated device workflows without a
physical patient or device `[SRC-README]` `[SRC-DEFIBGUIDE]`.

Its documented audiences include students practising monitor concepts under
supervision, educators preparing demonstrations, simulation technicians, and
software engineers reviewing the simulation architecture `[SRC-README]`. These
are intended audiences, not evidence of effectiveness.

## What the simulation contains

- A fictional software patient driven by one central physiological state; scen-
  ario, instructor, CPR and pacing effects update connected parameters together
  `[SRC-ARCH]` `[SRC-PHYS]`.
- Live Canvas-drawn waveforms for ECG, plethysmography, respiration,
  capnography, and simplified invasive pressures `[SRC-ARCH]`.
- Numeric monitoring labels: HR, PR, SpO₂, NIBP/SYS/DIA/MAP, RR, EtCO₂,
  temperature 1/temperature 2 and difference, ART, CVP, PA, ICP and BIS
  `[SRC-STATE]` `[SRC-PHYS:1308-1367]` `[SRC-README]`.
- Central alarm logic, six fictional sample profiles, twenty deterministic
  built-in scenarios, event history and exports `[SRC-README]` `[SRC-ALARMS]`
  `[SRC-SCEN]` `[SRC-HIST]`.
- Device simulation modes labelled Monitor, Manual Defib, AED, Sync
  Cardioversion and Pacing `[SRC-DEFIB:23-29]`.
- A CPR simulation with rate/depth controls, counters, pause time and a teaching
  quality calculation `[SRC-PHYS:714-822]`.
- An Electron desktop edition and optional update-check plumbing, separate from
  the core browser simulation `[SRC-ARCH]` `[SRC-PRIVACY]`.

These are capabilities of **the simulator**, not actions an Agent can execute or
verify live. The AI Skills reason over the documentation and user-supplied data.

## Authority and evidence status

- Upstream `README.md`, `DISCLAIMER.md` and the detailed guides are primary
  descriptions; source modules were inspected to confirm status and behaviour.
- Where docs and code differ, code at the pinned commit controls software facts
  and the discrepancy is noted in `docs/SOURCE_AUDIT.md`.
- Upstream reported tests are not this repository's test results. See
  `product/limitations.md` and the upstream test report only as historical claims.

## Key limitations at a glance

No physical output, real sensors, real patient connection or clinical validation;
approximate waveforms and models; partial sync, pacing and multi-lead display;
partial localization; some platforms unverified `[SRC-DISCLAIMER]`
`[SRC-README]` `[SRC-ROADMAP]`. Full detail is in `product/limitations.md`.

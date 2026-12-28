# Source Register — Verified Software Evidence

All software-fact citations in the knowledge base use identifiers from this
register. Line numbers are 1-based and refer to the audited upstream commit.
The upstream repository was read only and was never modified.

- **Upstream:** `gytech2026/GYTech-PatientSim-Pro`
- **Audited commit:** `371ffae87ab0e4b3371f9d2c8a360a6da31c8673`
- **Version metadata:** `1.0.2` (`SRC-STATE:14-18`; `package.json`)
- **Permalinks:** `https://github.com/gytech2026/GYTech-PatientSim-Pro/blob/371ffae87ab0e4b3371f9d2c8a360a6da31c8673/<path>`

Cite code facts as `[SRC-ID:start-end]` or `[SRC-ID]`. A range identifies the
implementing lines. A documentation statement alone is labelled as a documented
claim and, where material, checked against implementation.

| ID | Upstream path | What was inspected / usable evidence |
|---|---|---|
| `SRC-REPO` | Repository metadata | Remote `main` HEAD equal to local clone HEAD at audit. |
| `SRC-README` | `README.md` | Project identity, feature list with status labels, limits, scenario table, license and disclaimer. |
| `SRC-LICENSE` | `LICENSE` | Apache License 2.0 text. |
| `SRC-NOTICE` | `NOTICE` | Copyright, Apache-2.0, trademark and medical-not-device notice. |
| `SRC-DISCLAIMER` | `DISCLAIMER.md` | Full educational/medical disclaimer, no device or electrical output, limitations. |
| `SRC-CHANGELOG` | `CHANGELOG.md` | Versions, 1.0.2 changes, unresolved/planned items, deprecated statement. |
| `SRC-ROADMAP` | `ROADMAP.md` | Completed, in-progress, planned and under-consideration items. |
| `SRC-PRIVACY` | `PRIVACY.md` | Local storage, desktop update-check data flow, no GYTech backend/telemetry. |
| `SRC-INSTALL` | `INSTALLATION.md` | Headings, edition/platform descriptions and availability claims. |
| `SRC-DEVELOPER` | `DEVELOPER_GUIDE.md` | Headings and targeted architecture/security/testing statements. |
| `SRC-TESTREPORT` | `TESTING_REPORT.md` | Upstream-reported results only; not re-executed for this project. |
| `SRC-ARCH` | `docs/ARCHITECTURE.md` | Architecture, state flow, persistence, security, limitations. |
| `SRC-SIMGUIDE` | `docs/SIMULATION_GUIDE.md` | Physiology, ROSC, scenario model and list, instructor controls, CPR. |
| `SRC-ECGGUIDE` | `docs/ECG_GUIDE.md` | Rhythm model, display settings, 12-lead view, sync markers, limitations. |
| `SRC-DEFIBGUIDE` | `docs/DEFIBRILLATOR_GUIDE.md` | Modes, FSM, interlocks, manual/AED/sync/pacing, battery, review. |
| `SRC-ALARMGUIDE` | `docs/ALARM_GUIDE.md` | Priorities, limits, ack/silence/escalation, technical alarms, audio limits. |
| `SRC-USERGUIDE` | `docs/USER_GUIDE.md` | Interface regions, patient, monitoring, settings, history, privacy. |
| `SRC-TESTS` | `tests/README.md`, `tests/*.js` | Reviewed test harness names/assertions; no upstream suite executed here. |
| `SRC-STATE` | `js/state.js` | Identity, defaults, rhythm enum, sensor keys, simulation state structure. |
| `SRC-PATIENT` | `js/patient.js` | Six sample fictional patients, profile fields and baseline shape. |
| `SRC-PHYS` | `js/physiology.js` | Central model, effective circulation, NIBP, pacing capture, AED classification, shock/ROSC, CPR, scenarios, vitals snapshot. |
| `SRC-SCEN` | `js/scenarios.js` | Twenty deterministic scenario definitions, instructions, outcomes, progressions. |
| `SRC-ECG` | `js/ecg.js` | Fourteen rhythm labels/models, parameterised beat/morphology synthesis, lead-vector constants. |
| `SRC-ECG12` | `js/ecg12lead.js` | Twelve shared-timeline leads, 5 s display, gain values, PNG capture and print report. |
| `SRC-SPO2` | `js/spo2.js` | Pleth synthesis dependencies and display-state labels. |
| `SRC-RESP` | `js/respiration.js` | Respiratory motion pattern synthesis and disconnected/apnea behaviour. |
| `SRC-CAPNO` | `js/capnography.js` | Patterns and synthesis; obstruction/rebreathing/disconnected behaviour. |
| `SRC-BP` | `js/bloodpressure.js` | Simplified ART/CVP/PA/ICP pressure source shapes; non-calibrated disclaimer. |
| `SRC-TEMP` | `js/temperature.js` | Celsius storage, probe status, temperature difference, display helper. |
| `SRC-DEFIB` | `js/defibrillator.js` | Modes, FSM states, guards, energy presets, workflow, sync, self-test, status. Numeric energy presets deliberately not reproduced in learner content. |
| `SRC-AED` | `js/aed.js` | Analysis duration, phases, recommendation gates, safety confirmation, post-event reset. |
| `SRC-PACING` | `js/pacing.js` | Pacing limits, availability, activation checks, separate capture statuses. |
| `SRC-ALARMS` | `js/alarms.js` | Alarm priorities, 45 s escalation, silence/acknowledge mechanics. |
| `SRC-HIST` | `js/history.js` | Event shape, 2,500-entry cap, filter/search, CSV columns/preamble, print report first 200 entries. |
| `SRC-APP` | `js/app.js` | Targeted CPR bindings/history display and safety toast wording. |
| `SRC-UTIL` | `js/utilities.js` | Targeted CSV/date/file helpers where referenced. |
| `SRC-PACKAGE` | `package.json` | Name, version, Apache-2.0, scripts and engine metadata. |

## Audit checks

- `git ls-remote` returned the same commit as the fresh clone.
- The upstream working tree had one pre-existing untracked `store-upload/`
  directory, left untouched. No upstream file was written by this project.
- Upstream documentation and implementation disagree in places, notably the
  changelog footer "No published release exists yet" versus the current README
  and package version. This is treated as stale historical text, not a feature
  fact.
- Only statuses corroborated by current source or explicitly scoped in current
  documentation are repeated. Unimplemented roadmap ideas are not capabilities.

# Verified Limitations and Non-Claims

> **Educational software only.** PatientSim Pro is not a medical device, is not
> clinically validated, and must not guide real-patient care `[SRC-DISCLAIMER]`.

## Clinical and scientific boundaries

- Waveforms are approximate educational models; lead morphology/12-lead patterns
  are not clinically validated, and there is no diagnostic ECG algorithm,
  electrode model, axis calculation or ST-pathology model `[SRC-DISCLAIMER]`
  `[SRC-ECGGUIDE:73-80]`.
- Blood pressure, capnography, temperature and perfusion models are simplified;
  pressure waveforms are not calibrated signals `[SRC-DISCLAIMER:39-53]`
  `[SRC-BP:10-13]`.
- The AED shock/no-shock output is a teaching classifier over the configured
  simulated rhythm plus pulse state, not a clinical rhythm algorithm with claimed
  sensitivity or specificity `[SRC-DISCLAIMER:41-47]` `[SRC-PHYS:550-590]`.
- CPR quality is computed from the selected simulation rate/depth. It is not a
  sensor measurement and is not clinical performance certification
  `[SRC-DISCLAIMER:48-51]` `[SRC-PHYS:774-791]`.
- ROSC is a configured simulation transition, not a prediction or guarantee
  `[SRC-DISCLAIMER:50-51]` `[SRC-PHYS:671-712]`.
- No regulatory clearance, certification, clinical validation, cybersecurity
  certification or endorsement is claimed `[SRC-DISCLAIMER:85-97]`.

## Device and data boundaries

- The application does not connect to real monitors, sensors, defibrillators,
  pacemakers, hospital networks or EHRs; no electrical energy is generated,
  stored, discharged or transmitted `[SRC-DISCLAIMER:22-37]`.
- No physical patient exists; all vitals, waveforms, alarms and device states are
  simulated `[SRC-DISCLAIMER:22-27]`.
- Patient profiles and history persist unencrypted in browser/desktop local
  storage and are not a secure clinical record `[SRC-PRIVACY:39-53]`
  `[SRC-README:960-963]`.
- Real patient information, credentials or sensitive data must not be entered
  `[SRC-PRIVACY:11-12]`.
- Upstream warns exported files/reports/logs may not be suitable for clinical,
  legal or accreditation processes `[SRC-DISCLAIMER:82-84]`.

## Functional limitations visible to learners

- Synchronized cardioversion: simulated eligibility/markers only, not real
  R-wave-timed hardware output `[SRC-DEFIBGUIDE:120-133]`.
- Pacing failure-to-capture: simplified, no complete intrinsic-rhythm overlap
  `[SRC-DEFIBGUIDE:152-156]`.
- Bedside 3-/5-lead simultaneous strips are partial; the separate 12-lead view is
  an educational approximation `[SRC-README:229-245]`.
- Upstream does not provide a native custom scenario editor; one is only under
  consideration `[SRC-ROADMAP:131-140]`.
- Upstream localization is partial; English/Spanish core navigation only
  `[SRC-README:345-350]`.
- Acoustic alarm output, speech synthesis, native print dialogs, accessibility
  and cross-browser behavior are not fully automated/verified upstream
  `[SRC-README:955-963]`.
- Linux/macOS desktop builds are configured but were not built/tested on the
  upstream Windows host; Windows 11 x64 is the verified platform; Windows 10 is
  not verified `[SRC-README:923-963]`.
- Upstream GitHub Windows installers are unsigned; SmartScreen may warn; macOS
  signing/notarisation is not configured `[SRC-README:932-939]`.

## Evidence limitations inherited by the AI Skills

- A source inspection cannot establish runtime bug freedom, accessibility,
  clinical safety or effectiveness. Upstream reported tests in `TESTING_REPORT.md`
  are claims by that repository, not tests re-executed by this project
  `[SRC-TESTREPORT]`.
- This project did not execute the Electron simulator or its native installers.
  Its tests exercise repository structure, traceability, package integrity and
  skill-behaviour walkthroughs only.
- Unknowns must be stated when answering. Never fill a gap with invented hospital
  policy, local emergency numbers, clinical thresholds, protocols, doses, energy
  recommendations or accreditation claims.

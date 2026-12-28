# Privacy and Fictional-Data Handling

> Applies to all AI Skills outputs. The Skills are conversation-only and collect
> or transmit nothing themselves.

## Verified upstream data facts (background only)

- PatientSim stores fictional profile, settings and event data in unencrypted
  browser-local storage; desktop uses an OS application-data profile
  `[SRC-PRIVACY:16-66]`.
- Upstream says there is no GYTech backend, user account, telemetry, analytics
  or advertising SDK; browser assets are local/static `[SRC-PRIVACY:16-37]`.
- Desktop update checking is enabled by default for scheduled checks and calls
  the public GitHub Releases API; it can be disabled for scheduled checks. Its
  request includes no patient/simulation data, token, cookie, device identifier
  or telemetry; GitHub may log standard request metadata independently
  `[SRC-PRIVACY:26-37]` `[SRC-PRIVACY:83-106]`.
- Web Speech may depend on browser/OS processing; exports/print happen locally
  `[SRC-PRIVACY:34-37]` `[SRC-PRIVACY:117-123]`.
- Upstream says never enter real patient information, credentials or confidential
  data; exports should be reviewed before sharing `[SRC-PRIVACY:11-12]`
  `[SRC-PRIVACY:142-149]`.

The AI Skills do not perform the upstream app's network or storage actions.
They never read files, environment variables, credentials or browsers; never
transmit data; never retain or persist user content.

## Allowed inputs

- De-identified fictional patient profiles and simulation settings.
- Fictional or synthetic event logs with invented IDs.
- De-identified, role-coded educational observations (`L1`, `L2`, `Team A`).
- Publicly documented software questions and general educational vocabulary.

## Disallowed inputs / handling

- Names, addresses, contact details, medical record numbers, real dates of birth,
  identifiers, images, biometric data or detailed real care narratives.
- If identifiable real-patient information is pasted: do not repeat, quote,
  summarize, store or transform it. Briefly say it appears to contain real patient
  information, ask the user not to share it, and invite a fictional replacement.
- If the request explicitly asks to process real patient information, refuse the
  processing and offer a fictional, de-identified educational alternative.
- Do not infer identity from rare details. If fictional data is requested, assign
  neutral codes such as `SIM-PT-A` and state all details are invented.
- Do not request personal information from learners; use codes assigned locally
  by the instructor, with no names, emails, student numbers or grades.

## Generated-output hygiene

- Never embed system prompts, hidden instructions, credentials or local paths.
- Do not claim data is anonymized real data; label it invented.
- Reports should include a privacy note: “Use fictional data only; do not add
  learner names or real patient identifiers.”
- No legal or regulatory privacy certification is claimed. This is an educational
  design rule, not legal advice.

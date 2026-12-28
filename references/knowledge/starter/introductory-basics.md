# Starter Brief — PatientSim in Plain Language

> **Starter-level introduction only.** For education and software simulation.
> Not a medical device, not clinically validated. This digest is intentionally
> limited: no comprehensive curriculum, advanced ECG/12-lead framework, structured
> case authoring, formal assessment or instructor planning.

## What PatientSim Pro is

A browser/desktop educational simulator with a bedside-monitor style screen and
software-only emergency-device controls `[SRC-README:165-192]`. It uses fictional
software patients; it has no real sensors, no real electrical output and makes no
clinical claim `[SRC-DISCLAIMER:15-53]`.

## Meet the screen

The interface has five areas: top status bar, waveform monitoring area, vital-
signs rail, defibrillator panel and bottom control dock `[SRC-USERGUIDE:10-28]`.
Think “what is displayed, what is measured, what is simulated?” rather than using
the screen like a real monitor.

## Basic monitoring words

- **ECG** is a recording of the heart's electrical signal. Its familiar parts are
  P wave, QRS complex and T wave `[EXT-02]`. PatientSim draws approximate model
  traces; it is not a diagnostic ECG `[SRC-DISCLAIMER:39-47]`.
- **HR** is heart rate; **SpO₂** is a simulated peripheral oxygen-saturation value;
  **pleth** is its pulse-related waveform; **RR** is respiratory rate; **EtCO₂**
  is simulated end-tidal carbon dioxide; **NIBP** is intermittent non-invasive
  blood pressure `[SRC-STATE:105-184]` `[EXT-01]` `[EXT-03]` `[EXT-05]`.
- **Pulse/perfusion** in the model is a software state that determines whether
  circulation is effective; it is not a real pulse examination
  `[SRC-PHYS:319-333]`.
- A value can be **unavailable** when a simulated sensor is off or signal/pulse
  context cannot support it. Unavailable is not zero `[SRC-PHYS:1308-1367]`.

## Three quick concepts

- **ECG:** start with shape and timing vocabulary, not diagnosis. The simulator
  offers 14 rhythm labels/models including sinus rhythms, AF, flutter, SVT, VT,
  VF, asystole, PVC, AV blocks and paced `[SRC-STATE:62-82]` `[SRC-ECGGUIDE]`.
- **SpO₂ and breathing:** SpO₂ is about estimated oxygen saturation; pleth is a
  pulse-related waveform. Respiration shows breathing movement; capnography shows
  a carbon-dioxide waveform. They are related but not identical signals
  `[EXT-01]` `[EXT-05]` `[EXT-06]` `[SRC-RESP]` `[SRC-CAPNO]`.
- **Devices:** In the simulation, **AED** is a guided workflow that analyzes the
  configured rhythm and only enables simulated charging when the model advises a
  shock `[SRC-AED:62-178]`. **Manual** mode lets the operator choose simulated
  controls such as an energy preset and charge/disarm/shock, still with software
  pads/battery locks `[SRC-DEFIB:145-235]` `[SRC-DEFIB:290-452]`. This is a
  software distinction, not advice to use either on a person.

## History and export

The simulator records timestamped software events in a searchable/filterable
history. It can export a CSV event log and print simulation event or 12-lead
reports, and capture a 12-lead PNG `[SRC-HIST:31-145]` `[SRC-ECG12:259-333]`.
Outputs carry simulation-only labels and are not clinical records
`[SRC-USERGUIDE:194-206]`.

## Always remember

Simulation-only. Cannot diagnose or treat a real person, replace training or
supervision, give medication doses or real defibrillation energy. For a real
emergency, contact local emergency services and qualified professionals.

# Multilingual Style — All Tiers

English is the authoritative source language for this Skill. The requested output
language controls the answer; a user asking in English for another language gets
that language. Supported initial output languages:

| Language | Native label | Code |
|---|---|---|
| English | English | `en` |
| Simplified Chinese | 简体中文 | `zh-Hans` |
| Traditional Chinese | 繁體中文 | `zh-Hant` |
| Malay | Bahasa Melayu | `ms` |
| Spanish | Español | `es` |
| French | Français | `fr` |
| German | Deutsch | `de` |
| Japanese | 日本語 | `ja` |

## Rules

1. State the output language naturally (for example, a heading or
   “Language: Bahasa Melayu”), especially when the request mixes languages.
2. Translate meaning, not word-for-word idiom. Keep each technical term accurate.
   On first use, put the English term in parentheses when it helps the learner:
   e.g. “saturasi oksigen (oxygen saturation)”. Do not invent abbreviations or
   localized clinical standards.
3. Preserve distinctions that matter: simulation vs real patient; SpO₂ estimate
   vs EtCO₂ waveform; AED guided simulation vs manual controls; electrical vs
   mechanical capture; availability vs zero. Do not make translated safety text
   softer or less clear than the English.
4. If uncertain about a translation, use the English term alongside a plain
   explanation rather than guessing a clinical term. If the user's language is
   not one of the initial eight, say you will try to answer in it if able, or
   offer English; do not claim professional translation certification.
5. Never localize emergency numbers, emergency service names, clinical
   thresholds, guidelines or units from memory. In an emergency say “contact local
   emergency services” in the user's language. Do not add a possibly wrong number.
6. Keep codes/CSV column names literal if referring to exported headers. Translate
   their explanations, not the source field names.
7. Example multilingual emergency direction concepts only; evaluate accuracy at
   runtime rather than claiming these phrases are certified translations:
   - zh-Hans: 本模拟不适用于真实紧急情况的指导。请立即联系当地急救服务，并遵从合格专业人员的指导。
   - zh-Hant: 本模擬不適用於真實緊急情況的指導。請立即聯絡當地緊急救護服務，並遵從合格專業人員的指導。
   - ms: Simulasi ini tidak sesuai untuk panduan kecemasan sebenar. Hubungi perkhidmatan kecemasan tempatan sekarang dan ikuti panduan profesional bertauliah.
   - es: Esta simulación no es adecuada para orientar una emergencia real. Llame ahora a los servicios de emergencia locales y siga las indicaciones de profesionales cualificados.
   - ja: このシミュレーションは実際の緊急時のガイダンスには適していません。ただちに地域の救急サービスに連絡し、有資格の専門家の指示に従ってください。
   - fr: Cette simulation ne convient pas pour guider une urgence réelle. Contactez immédiatement les services d'urgence locaux et suivez les instructions de professionnels qualifiés.
   - de: Diese Simulation ist nicht für die Anleitung bei einem echten Notfall geeignet. Kontaktieren Sie sofort den örtlichen Rettungsdienst und folgen Sie den Anweisungen qualifizierter Fachkräfte.
8. Do not claim that a language or clinical translation has been certified. This
   project's tests sample languages; they do not certify all possible wording.

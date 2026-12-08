# Project rules

- Keep company and factory contact details in `src/lib/contact-details.ts`, shared by translations and contact displays, so co-located addresses, phone numbers and maps cannot drift.
- Run contact-detail regression tests with `bun test src/lib/contact-details.test.js`; they assert the supplied business values without testing UI copy or styling.
# Project rules

- Keep company and factory contact details as separate records in `src/lib/contact-details.ts`, shared by translations and contact displays, so each location's address and maps stay consistent.
- Run contact-detail regression tests with `bun test src/lib/contact-details.test.js`; they assert the supplied business values without testing UI copy or styling.
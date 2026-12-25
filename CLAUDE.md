# Hope for Life

One-page React (CRA) + Tailwind site for one family in Gaza. No backend, no accounts.

- `src/pages/Home.jsx` stacks the sections in `src/components/`; the menu links to `#needs`, `#story` and `#help`.
- All text lives in `src/locales/en.json` and `ar.json`. Edit both together. Arabic is right-to-left: use `start`/`end` classes, not `left`/`right`.
- Privacy: do not add personal details beyond what is already in the locale files without asking the family.
- Contact details are in `src/constants/contact.js`. The QR image must match the WhatsApp number.

# Hope for Life

A one-page site telling the story of a family in Gaza, in English and Arabic.
Built with React and Tailwind CSS. There is no backend.

## Run it

```bash
npm install --legacy-peer-deps
npm run dev      # http://localhost:3000
npm run build    # finished site in build/
```

## Where to change things

| What | File |
|---|---|
| All text | `src/locales/en.json` and `src/locales/ar.json` (edit both) |
| WhatsApp and email | `src/constants/contact.js` |
| WhatsApp QR code | `src/assets/img/whatsapp-qr.svg` (make a new one if the number changes) |
| Photos | `src/assets/img/photos/`, chosen in `src/components/HeroSection.jsx` |
| Story video (optional) | `src/constants/video.js` |
| Logo | `src/assets/logo/`, `public/favicon*`, `public/og-image.png` |
| Colours | `src/index.css` and `tailwind.config.js` |

## Publishing

`vercel.json` is ready for Vercel: import the project and deploy. No settings needed.

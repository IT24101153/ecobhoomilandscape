# Eco Bhoomi Landscaping

React + Vite site. `/` is the public page and `/admin` is the quotation generator (no login).

```bash
npm install
npm run dev
npm test
npm run build   # output in dist/
```

## Search engines

`npm run build` also writes the finished HTML of `/` (English) and `/si` (Sinhala), `sitemap.xml` and `robots.txt`. This is in `src/prerender.jsx`. Page titles and descriptions are under `seo` in `src/content.js`.

They use the live address, `SITE` in `src/business.js`. Change it there if the domain changes.

## Prices

Fill in `PRICES` in `src/business.js`. The Prices section appears once at least one service has a price.

## Bookings

The form sends each booking to [Web3Forms](https://web3forms.com), which emails it to the address the access key was created with. The visitor then sees `/thank-you.html`. If sending fails, the form offers WhatsApp with the details filled in.

The access key is the `VITE_WEB3FORMS_KEY` environment variable. Locally, copy `.env.example` to `.env.local` and fill it in. On Vercel, add it under Settings > Environment Variables, then redeploy: it is read at build time. The key ends up in the public page, which Web3Forms allows.

All page text, English and Sinhala, is in `src/content.js`. Business details are in `src/business.js`. Project photos are in `src/assets/work`.

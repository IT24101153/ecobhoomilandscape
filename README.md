# Eco Bhoomi Landscaping

React + Vite site. `/` is the public page and `/admin` is the quotation generator (no login).

```bash
npm install
npm run dev
npm test
npm run build   # output in dist/
```

## Appointment API

Copy `.env.example` to `.env` and set `VITE_APPOINTMENT_API_URL`, then rebuild. The form sends a JSON `POST`:

```json
{
  "name": "", "phone": "", "location": "", "service": "",
  "date": "YYYY-MM-DD", "time": "Morning | Afternoon", "message": ""
}
```

Any 2xx response counts as success. If the API is on another domain, it must allow this site with CORS.
Validate the fields again in the API. The URL is public, so never put a secret key in it.
Until the URL is set, the form opens WhatsApp with the details filled in.

All page text, English and Sinhala, is in `src/content.js`. Business details are in `src/business.js`. Project photos are in `src/assets/work`.

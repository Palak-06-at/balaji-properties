# Making the enquiry form live

The form is built and validated. It does not pretend to send: until an endpoint
is configured it shows "that did not send" and offers the phone number instead.

## 1. Pick where leads should land

Any service that accepts a JSON `POST` and returns a 2xx works.

| Option | Cost | What you get | Effort |
| --- | --- | --- | --- |
| Formspree | Free tier ~50 submissions/month, paid from about $8 | Email on every enquiry, spam filtering, CSV export | 10 minutes |
| Getform / Basin | Similar free tiers | Same, plus simple dashboard | 10 minutes |
| Google Apps Script web app | Free | Rows appended to a Google Sheet you already use | 30 minutes, needs the script below |
| Your own API (Cloudflare Worker, Vercel function) | Free tier | Full control, can push to a CRM or WhatsApp API later | Developer needed |

A Google Sheet is the cheapest way to start, because the family already reads
sheets. The Apps Script below appends one row per enquiry and emails a copy.

```js
function doPost(e) {
  const lead = JSON.parse(e.postData.contents)
  const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName('Leads')
  sheet.appendRow([
    new Date(),
    lead.name,
    lead.phone,
    lead.whatsapp || '',
    lead.interest,
    lead.locality,
    lead.budget,
    lead.requirements,
    lead.source,
    lead.propertySlug || '',
    lead.pageUrl,
    lead.consent ? 'yes' : 'no',
  ])
  MailApp.sendEmail('OWNER_EMAIL_HERE', 'New property enquiry', JSON.stringify(lead, null, 2))
  return ContentService.createTextOutput(JSON.stringify({ ok: true })).setMimeType(ContentService.MimeType.JSON)
}
```

Deploy it as a web app with access "Anyone", then use the `/exec` URL.

## 2. Point the site at it

```bash
cp .env.example .env
# edit .env
VITE_LEADS_ENDPOINT=https://script.google.com/macros/s/AKfy.../exec
npm run build
```

The variable is read at build time, so rebuild after changing it. Never put a
secret key in this file: everything in a `VITE_` variable is visible in the
browser bundle.

## 3. Check it actually works

1. `npm run build && npm run preview`
2. Open the site, wait six seconds, submit the form with a real number.
3. The thank-you state should name the number back to you.
4. Check the sheet or the form service inbox for the row.
5. Submit the same number twice within ten minutes: the second attempt should
   say "we already have this one" and must not create a second row.

## What the payload contains

```json
{
  "name": "Asha Sharma",
  "phone": "9876543210",
  "whatsapp": "",
  "interest": "buy",
  "locality": "vasundhara",
  "budget": "₹40 lakh to ₹60 lakh",
  "requirements": "2 BHK, parking, March",
  "consent": true,
  "consentText": "Visitor agreed to be contacted by phone or WhatsApp about this property enquiry.",
  "source": "hero",
  "propertySlug": "",
  "pageUrl": "https://balajiproperties.example/",
  "referrer": "",
  "submittedAt": "2026-12-30T04:12:00.000Z"
}
```

`source` tells you where the enquiry came from (`hero`, `navbar`, `auto-timer`,
`exit-intent`, `property-detail`, `contact-section`, `sell-page`), which is the
first thing worth measuring.

## If you later want a real CRM

The same payload is all a CRM needs. Point `VITE_LEADS_ENDPOINT` at a small
function that maps it to the CRM's contact API, and keep the frontend unchanged.

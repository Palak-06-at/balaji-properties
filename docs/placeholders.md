# Everything still marked as a placeholder

Nothing below is a real business fact. Each is either written as an obvious
placeholder on the page, or absent on purpose.

## Contact and business details (`src/lib/site.ts`)

| Field | Current value | Where it shows |
| --- | --- | --- |
<<<<<<< HEAD
| `phone.display` / `phone.href` | **set**: `+91 98991 88264` / `tel:+919899188264` | Navbar drawer, contact section, footer, enquiry handoff |
| `whatsapp.display` / `whatsapp.number` | **set**: `+91 98991 88264` / `919899188264` | Every WhatsApp button and the enquiry handoff |
| `email.display` | `hello@example.com` | Contact section, footer, privacy page |
| `hours.display` | Monday to Sunday, 9:00 am to 9:00 pm | Contact section, footer |
| `address.landmark` | `[Landmark to be added]` | Contact section, footer |
| `address.pin` | `[PIN code to be added]` | Contact section, footer |
=======
| `phone.display` / `phone.href` | `+91 00000 00000` / `tel:+910000000000` | Navbar drawer, contact section, footer, thank-you copy |
| `whatsapp.display` / `whatsapp.number` | `+91 00000 00000` / `910000000000` | WhatsApp buttons (until set, they open the enquiry form instead) |
| `email.display` | `hello@example.com` | Contact section, footer, privacy page |
| `hours.display` | Monday to Sunday, 9:00 am to 9:00 pm | Contact section, footer |
| `address.lines` | Shop number and street to be added, Vasundhara, Ghaziabad 201012 | Contact section, footer |
>>>>>>> b3197578ca2ec384a5a5688467a88b2f0661fc8d
| `map.embedUrl` | empty | A dashed "map placeholder" box |
| `socials` | empty list | Footer says social profiles are not set up yet |

Each has `placeholder: true`. Set the real value and flip the flag; the
"(placeholder)" labels and the WhatsApp fallback disappear by themselves.

## Deliberately absent

- Years in business, number of deals, team size, client counts. The About
  section says they are not written until the business confirms them.
<<<<<<< HEAD
- Reviews. The section was removed on 1 January 2027 until real client reviews
  exist; nothing is written in its place and no quote is invented.
=======
- Testimonials. Three dashed slots say a review will appear once one is given.
>>>>>>> b3197578ca2ec384a5a5688467a88b2f0661fc8d
- A logo file. The mark is drawn in SVG plus type; replace it with the real
  logo when there is one.
- A street address on the structured data (`RealEstateAgent` JSON-LD), because
  an address that is not real would be worse than none.

## Sample content

- **8 sample listings** in `src/lib/properties.ts`, every card tagged "Sample"
  and every price labelled "Sample price". Photographs are stock interiors.
- **4 locality descriptions** in `src/lib/localities.ts`. Written to be
  descriptive about the kind of stock, with no prices, yields or market claims.
- **Photographs** are Unsplash stock, self-hosted in `public/images`. Replace
  with real property photos before launch, and check the licence of anything
  you swap in.
- **Privacy policy and terms** are honest drafts with `[phone number]` and
  `[email address]` left in them for the business to fill and have checked.
- **Domain** in `public/sitemap.xml` and `public/robots.txt` is
  `balaji-properties.example`. Replace it with the live domain.

# Galaxy World Travels Services — Cinematic Travel Frontend

A premium, responsive travel discovery and package presentation frontend built with Next.js, React, TypeScript, Motion, Tailwind CSS, and selected Three.js capabilities.

## Brand and product direction

- Public-facing brand: **Galaxy World Travels Services**.
- Business scope: Nepal tours, trekking journeys, cultural experiences, wildlife and nature travel, and tailor-made travel enquiries.
- Visual direction: cinematic Himalayan photography, editorial typography, warm neutral surfaces, alpine blue, and restrained motion.
- Existing header and footer component structure is retained while the brand, navigation labels, and copy are updated.
- The homepage focuses on discovery, package selection, planning clarity, and enquiry.

## Development

```bash
npm install
npm run dev
```

Quality checks:

```bash
npm run lint
npm run typecheck
npm run build
```

## Main frontend routes

- `/` — cinematic homepage and travel discovery.
- `/destinations` and `/destinations/[slug]` — destination discovery.
- `/packages` and `/packages/[slug]` — tour and trekking catalogue and details.
- `/guides` — practical planning checklist.
- `/about` — company introduction and information standards.
- `/blog` — archive preview of existing travel articles.
- `/gallery` — editorial travel imagery.
- `/faq` — common planning questions.
- `/contact` — frontend enquiry preview.

Legacy helicopter-directory routes redirect to the corresponding travel pages so that visitors do not encounter conflicting product language.

## Trust and content rules

- Do not invent company registration details, licences, association memberships, awards, office addresses, phone numbers, customer counts, reviews, or years of experience.
- The currently published Galaxy website has displayed placeholder contact data. Approved business phone, email, physical address, registration identity, and legal entity details must be supplied by the client before launch.
- Package names and durations in the preview are based on the existing public package catalogue and must be checked against the client's current approved catalogue.
- Do not hardcode old package prices. Request and display current, date-specific quotations only after the client approves the pricing rules and inclusions.
- Each live package must have an approved itinerary, accurate inclusions and exclusions, booking/payment terms, cancellation/refund policy, and responsible supplier information before publication.
- Do not fabricate testimonials, review counts, customer photographs, or trust badges.
- Stock/editorial images are visual placeholders, not evidence of actual trips, guides, accommodation, operators, wildlife sightings, or client relationships. Replace them with client-owned or otherwise approved assets where possible.
- Older article dates are preserved as archive metadata. Review older advice for current accuracy before relying on it.

## Frontend-only boundary

- The enquiry form currently performs browser validation and shows a preview notice only.
- No booking, payment, authentication, CRM, email delivery, customer database, or live availability integration is implemented.
- No form submission is sent or stored.
- Noindex is intentionally retained while content and brand identity are under client review. Enable indexing only after final content, contact details, image rights, policies, and SEO metadata have been approved.

## Image sources

See `docs/assets/image-source-register.md` for the current editorial asset register. Re-check image source pages and licenses before deployment; replace provisional photos with client-provided, authorized photography where available.

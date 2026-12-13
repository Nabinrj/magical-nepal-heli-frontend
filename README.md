# Galaxy World Travels Services — Premium Frontend

A premium editorial travel website for Galaxy World Travels Services, built with Next.js, React, TypeScript, Tailwind CSS, Motion and the existing custom media library.

## Brand and product

- Public brand: **Galaxy World Travels Services**
- Primary base shown on the site: Thamel, Kathmandu, Nepal
- Travel catalogue: trekking, hiking, cultural tours, wildlife journeys, pilgrimage travel, selected helicopter experiences and other listed activities
- Visual direction: understated Himalayan editorial design, warm mineral neutrals, forest green, muted brass, Cormorant Garamond display typography and Manrope body typography
- Existing custom logos, uploaded photographs, package content and route structure are retained.

## Run locally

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

- `/` — editorial homepage, trip search, packages, destination discovery, planning standards, original review links and travel journal.
- `/destinations` and `/destinations/[slug]` — destination discovery.
- `/packages` and `/packages/[slug]` — package filters and trip details.
- `/activities` and `/activities/[slug]` — activity discovery.
- `/our-services` — service overview.
- `/about` — company introduction and planning approach.
- `/plan-your-trip` and `/contact` — enquiry preparation.
- `/frequently-asked-question` — trip-planning FAQs.
- `/blog` and `/blog/[slug]` — journal content.
- `/page/[slug]` — draft legal and policy information.

## Trust and content handling

- Package cards do not display the old hard-coded prices, review counts or discount labels. They direct visitors to request a current quotation.
- Trip-detail pages retain the existing itinerary and package copy, but make it clear that routes, suppliers, permits, inclusions, total cost and availability must be confirmed for the requested dates.
- The website does not reproduce customer quotes or star ratings as if independently verified. It links to the original Google and Tripadvisor profiles instead.
- Generic social-media homepage links have been removed. Add only the exact official profile URLs supplied by the company.
- No unsupported years-of-experience claims, customer totals, accreditation statements, safety guarantees or fabricated testimonials are used in the new homepage.
- The FAQs advise travellers to confirm the assigned guide, responsible operator, activity arrangements, emergency procedures and insurance for their specific trip.
- The company contact data currently comes from the existing repository content and must be re-confirmed by the client before launch. The public root domain has displayed inconsistent placeholder phone/email values, so do not treat a repository value as final without company sign-off.
- The legal, payment and cancellation pages are draft information, not a substitute for approved company terms or legal review.

## Enquiry behaviour

The enquiry form now prepares a `mailto:` message with the visitor's details. It opens the visitor's configured email application; the visitor must review and send the email. The website itself does not receive or store the enquiry.

There is no booking engine, CRM submission, authentication, payment processing, availability API or server-side email integration in this frontend-only scope.

## SEO and deployment

- The staging metadata base remains `https://magical.nepalheliservices.com`.
- `noindex` remains enabled while the redesign and client details are being reviewed.
- Do not change the metadata base, enable indexing, or deploy until the production domain, company identity, contact details, policies, package catalogue and media permissions are approved.

## Client sign-off required before launch

See `docs/content-approval-checklist.md` for the outstanding content, contact, legal, package and image confirmations.

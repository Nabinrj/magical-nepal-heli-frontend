# Nepal Heli Services — Cinematic Frontend

A Joby-inspired, Himalayan editorial and discovery website built with Next.js, React, TypeScript, Motion, and React Three Fiber.

## Product model

The public Nepal Heli Services website describes the business as an independent information and discovery platform. It is not a helicopter operator and does not own aircraft, employ pilots, operate flights, or process bookings. The frontend therefore focuses on destination discovery, practical guides, news, and a neutral company directory.

## Development

npm install
npm run dev

Quality checks:

npm run lint
npm run typecheck
npm run build

## Visual direction

- Joby-inspired cinematic storytelling, pinned scroll narrative, large typography, and image showcases.
- Original Himalayan editorial palette: cream, white, alpine blue, ink, glacier mist, and warm dusk.
- Scroll-linked storytelling on desktop; a reduced, stacked story on mobile.
- Illustrative 3D helicopter model and stylised terrain. The model is not an aircraft owned or operated by Nepal Heli Services.

## Image sources

Editorial imagery is loaded from Unsplash image CDN URLs. Credits, original source pages, and license references are maintained in docs/assets/image-source-register.md. Replace these temporary editorial images with client-owned assets where available.

## Important content rules

- Do not describe the platform as a helicopter operator.
- Do not imply that a destination card is a bookable flight or confirmed landing.
- Directory listings are neutral informational entries, not ratings, endorsements, accreditation, or safety verification.
- Actual arrangements must be confirmed directly with the relevant operator or agency.
- The public parent site states that basic company listings are currently free and guest publishing is a separate commercial service. Verify these terms before launch.
- The contact address info@nepalheliservices.com and location Kathmandu, Nepal are shown on the public parent site.

## Frontend-only boundary

No booking engine, API submission, authentication, customer database, payment, newsletter persistence, or flight availability system is implemented.

The subdomain metadata is currently configured with noindex while the design is under review. Change this only after the client approves the content and deployment target.

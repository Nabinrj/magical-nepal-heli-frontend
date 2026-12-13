# Project Rules — Nepal Heli Services

## Product truth
- Treat Nepal Heli Services as an independent information and discovery platform, consistent with its published parent website.
- It is not a helicopter operator and does not own aircraft, employ pilots, operate flights, or process bookings.
- Never invent operator relationships, availability, route access, landing permission, prices, aircraft ownership, certifications, ratings, reviews, or safety claims.
- Directory entries are neutral information, not endorsements, verification, accreditation, or ranking.
- Use current public-site content as source material, and flag any facts that require client approval.

## Visual direction
- Reference: Joby Aviation website storytelling and Landing Love review.
- Do not copy Joby branding, assets, exact layouts, eVTOL aircraft, or company claims.
- Design language: cinematic editorial, Himalayan photography, pinned scroll narrative, oversized typography, restrained alpine blue accents, image-led sections, and a careful 3D aircraft illustration.
- Palette: cream #F3F0E8, paper #FCFBF8, alpine blue #1769E8, deep blue #0D3C70, ink #111820, glacier mist #A8C7DE, dusk #D79A72, slate #697781.
- Use Manrope as the main typeface.
- Keep spacing, image ratios, and component treatments consistent.

## Imagery
- Prefer client-owned and licensed Himalayan photographs.
- Current Unsplash images are editorial placeholders and must retain source records in docs/assets/image-source-register.md.
- Never present a generic helicopter photograph or procedural 3D model as the company's aircraft.
- Keep alt text factual and avoid assigning an exact destination to a photograph unless its source verifies that location.

## Motion and 3D
- Use Motion scroll values and CSS sticky layout for the pinned story.
- Desktop may use a pinned narrative; mobile and reduced-motion users must get a simple stacked story.
- Use React Three Fiber only for the illustrative model.
- 3D must have a loading state and a non-WebGL fallback.
- Avoid scroll hijacking and heavy continuous animation.
- Respect prefers-reduced-motion and dispose resources correctly.

## Engineering
- TypeScript strict mode; avoid any.
- Keep components typed and reusable.
- Prefer server components unless client interactivity is required.
- No backend, database, booking, payment, authentication, or persistent form submission in this phase.
- Every visible interactive control must work.
- Do not introduce unnecessary dependencies.
- Preserve noindex during preview until content is approved.

## Verification
Run npm run lint, npm run typecheck, and npm run build. Report only checks that actually executed.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

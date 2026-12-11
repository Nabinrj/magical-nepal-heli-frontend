# Project Engineering Rules

## Product
- Build a premium, trustworthy helicopter-tourism frontend for Nepal Heli Services.
- The codebase is frontend-only until the owner explicitly scopes backend work.
- Never invent business facts, certifications, aircraft ownership, flight schedules, routes, prices, testimonials, or availability.
- Mark sample content as unverified and keep launch blockers in docs.

## Design
- Visual direction: premium editorial travel + Himalayan aviation + restrained immersive 3D.
- Proposed palette: midnight navy #14283B, deep navy #0C1B2A, warm ivory #F7F5F0, glacier blue #83B5D0, ice mist #E7F0F5, mountain amber #C68B50, charcoal #242C33, slate #66737D.
- Typography: Cormorant Garamond for display headings and Manrope for body/interface text.
- Use a consistent spacing scale and responsive layouts.
- Avoid generic gradients, excessive glassmorphism, noisy animations, and decorative effects without a UX purpose.
- Keep the header/footer structure conservative if existing brand assets or structure become available.

## Engineering
- TypeScript strict mode. Avoid the any type.
- Prefer Server Components; add client boundaries only for interactions, animation, and WebGL.
- Keep components small, reusable, and typed.
- Do not add dependencies without a clear need.
- Use semantic HTML and accessible names.
- Every visible control must work or be explicitly disabled/labelled as a placeholder.
- All external imagery must be client-owned or properly licensed; keep an asset source register.
- All 3D scenes need a loading state, an error/fallback state, reduced-motion consideration, and a non-WebGL fallback.
- Do not embed secrets or credentials.
- Do not connect to a backend, database, payment provider, or production reservation system in the frontend-only phase.

## Verification
Before reporting completion, run lint, typecheck, build, and relevant browser checks when the environment permits. State which checks actually ran and their outcomes. Never claim a check passed if it was not executed.

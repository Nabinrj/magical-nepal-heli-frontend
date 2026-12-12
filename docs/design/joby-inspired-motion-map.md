# Joby-Inspired Himalayan Storytelling Map

## Reference
- Landing Love review: https://www.landing.love/sites/jobyaviation/
- Official reference: https://www.jobyaviation.com/

The Landing Love review characterises Joby's page as an aspiration-first narrative with bold high-contrast imagery, cool blues, scroll transitions, and credibility cues after the emotional introduction. It highlights About, Showcase, Features, Stats, and CTA moments and identifies scroll and image animation patterns.

## Translation for Nepal Heli Services
Do not copy Joby's branding, eVTOL aircraft, partner logos, visual assets, or booking claims. The local business model is an independent helicopter-travel information and discovery platform.

| Story beat | Nepal Heli Services content | Interaction |
|---|---|---|
| Hero | Himalayan aerial imagery and independent guide positioning | Light image entrance and headline reveal |
| Journey | Discover / Understand / Explore | Desktop sticky scroll sequence with synchronized text and crossfading images |
| Manifesto | Big landscapes, better-informed journeys | Large typographic statement |
| Discover platform | Destinations, travel guides, cost guides, safety, pilgrimage, heli trekking, directory | Editorial category grid |
| Aviation showcase | Illustrative helicopter model | Lazy-loaded React Three Fiber scene, clearly labelled illustrative |
| News | Real article titles and published dates from the parent website | Image-led editorial cards |
| Directory | Neutral company information | Link to the published company/operator directory |
| Closing | Independent information and more meaningful journeys | Cinematic image and guide CTA |

## Scroll story behavior
- Desktop section height: approximately 300svh.
- Inner stage: sticky, 100svh.
- Three progress phases: discover, understand, explore.
- Text and image layers crossfade with scroll progress.
- Progress indicator follows the scroll value.
- No custom scroll hijacking.
- Mobile uses a vertical stacked presentation.
- prefers-reduced-motion also uses the stacked presentation.

## 3D experience
The 3D aircraft is a procedural illustration until the client supplies a licensed model. It must not be shown as a specific operator's aircraft. Use a restrained camera, stylised terrain, low-cost lighting, and fallback text if WebGL is unavailable.

## Palette
- Cream: #F3F0E8
- Paper: #FCFBF8
- Alpine Blue: #1769E8
- Deep Blue: #0D3C70
- Ink: #111820
- Glacier Mist: #A8C7DE
- Himalayan Dusk: #D79A72

## QA
Test desktop, tablet, mobile, keyboard operation, reduced motion, WebGL fallback, and the pinned section around boundary transitions. Confirm that the story does not trap the page scroll or hide important content.

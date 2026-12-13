# MoniTools Visual & Architecture Direction

## Visual World
Dark Precision Instrument / Swiss Technical Broadsheet.
Built for developers, AI engineers, prediction-market analysts, and multi-chain crypto operators working in dark environments who need zero-latency local computation and verifiable live cross-chain quotes.

## Palette
- Canvas: `#0B0D10` (deep neutral-graphite obsidian)
- Panel surface: `#12161B` (elevated instrument block)
- Inset field surface: `#0E1116`
- Hairline rule / border: `#222933` (elevation declared once via 1px borders; no ghost double shadows)
- Primary ink: `#EEF1F4`
- Secondary ink: `#A1ACB9`
- Muted label ink: `#7D8A9A` (>= 4.7:1 contrast on `#0B0D10` and `#12161B`)
- Primary signal accent: `#F59E0B` (precision amber; hover `#FBBF24`; ink on amber `#0B0D10`)
- Positive / live semantic: `#10B981`
- Negative / warning semantic: `#F43F5E`

## Typography & Surfaces
- Body & UI: `IBM Plex Sans`, system sans fallback, `65–72ch` prose measure, balanced headings (`letter-spacing: -0.025em`).
- Measurements, hashes, calldata, rates, timestamps: `IBM Plex Mono`, `font-variant-numeric: tabular-nums`.
- Browser chrome themed to match: `::selection`, `caret-color`, `:focus-visible`, custom subtle scrollbars.
- Zero kickers/eyebrows above headings, zero section numbers, zero purple gradients, zero emoji icons (consistent inline 1.5px stroke SVG icons), zero nested cards.

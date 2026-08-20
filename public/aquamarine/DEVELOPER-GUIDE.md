# Aquamarine — developer asset guide

All raster artwork in this folder was generated from scratch. No screenshot crop, mockup extraction, traced pixel area, or mockup upscale is included.

## Responsive hero

```html
<picture>
  <source media="(max-width: 600px)" srcset="hero/mobile-2160x3840.png">
  <source media="(max-width: 1024px) and (orientation: portrait)" srcset="hero/tablet-portrait-2048x2732.png">
  <source media="(max-width: 1366px)" srcset="hero/tablet-landscape-2732x2048.png">
  <img src="hero/desktop-3840x2160.png" alt="" width="3840" height="2160" fetchpriority="high">
</picture>
```

Each source is a separately composed native image, not a crop of another breakpoint.

## Supporting imagery

| Asset ID | File | Pixels | Intended slot |
|---|---|---:|---|
| `bottom-cta` | `imagery/bottom-cta-vault.png` | 3840×2160 | bottom-cta |
| `certification-dossier` | `imagery/certificate-dossier-unbranded.png` | 2048×2048 | certification-dossier |
| `gem-detail` | `imagery/details-aquamarine-square.png` | 2048×2048 | gem-detail |
| `gallery-cushion-cut` | `imagery/gallery-cushion-cut.png` | 2048×2048 | gallery-cushion-cut |
| `gallery-emerald-cut` | `imagery/gallery-emerald-cut.png` | 2048×2048 | gallery-emerald-cut |
| `gallery-natural-crystal` | `imagery/gallery-natural-crystal.png` | 2048×2048 | gallery-natural-crystal |
| `gallery-oval-cut` | `imagery/gallery-oval-cut.png` | 2048×2048 | gallery-oval-cut |
| `gallery-pear-cut` | `imagery/gallery-pear-cut.png` | 2048×2048 | gallery-pear-cut |
| `gallery-round-cut` | `imagery/gallery-round-cut.png` | 2048×2048 | gallery-round-cut |
| `origin-map` | `imagery/origin-map-text-free.png` | 2048×2048 | origin-map |

Square 2048×2048 masters are universal card/gallery assets. Wide 3840×2160 masters are section backgrounds or banners and should use `object-fit: cover` only when the layout intentionally allows edge loss.

## Icons and interface shapes

- `26` page-mapped SVG icons: `icons/scalable-svg/`
- Icon descriptions and mockup locations: `icons/reference-specification.json`
- Audited mapping from each visible symbol to its SVG: `icons/icon-map.json`
- `10` page-routed editable code-native UI SVGs: `ui-shapes/`
- All SVGs are resolution-independent; do not rasterize them unless required by the target platform.

### UI placement map

| File | Mockup slot | Device | Variant | Instances | Primary color |
|---|---|---|---|---:|---|
| `ui-shapes/hero-readability-overlay-desktop.svg` | desktop hero text-readability layer | `desktop` | `directional-hero-fade` | 1 | `#03070A` |
| `ui-shapes/hero-readability-overlay-tablet-landscape.svg` | tablet-landscape hero text-readability layer | `tablet-landscape` | `directional-hero-fade` | 1 | `#03070A` |
| `ui-shapes/hero-readability-overlay-tablet-portrait.svg` | tablet-portrait hero text-readability layer | `tablet-portrait` | `directional-hero-fade` | 1 | `#03070A` |
| `ui-shapes/hero-readability-overlay-mobile.svg` | mobile hero text-readability layer | `mobile` | `directional-hero-fade` | 1 | `#03070A` |
| `ui-shapes/header-waitlist-button-outline.svg` | Desktop header Join Waitlist control | `desktop` | `outline-pill` | 1 | `#65D8EE` |
| `ui-shapes/primary-body-cta-button.svg` | Primary body call-to-action | `responsive` | `filled-pill` | 1 | `#65D8EE` |
| `ui-shapes/section-heading-divider.svg` | Section heading separators | `responsive` | `gem-accent-rule` | 1 | `#65D8EE` |
| `ui-shapes/aquamarine-gallery-tile.svg` | Aquamarine gallery | `responsive` | `gallery-image-tile` | 6 | `#65D8EE` |
| `ui-shapes/aquamarine-specification-table.svg` | Aquamarine specifications | `responsive` | `7-row-2-column-key-value` | 1 | `#65D8EE` |
| `ui-shapes/aquamarine-provenance-table.svg` | Aquamarine provenance | `responsive` | `6-row-2-column-key-value` | 1 | `#65D8EE` |

The instance count identifies repeated uses of one reusable geometry master. Text remains HTML/CSS content and is intentionally not baked into these SVGs.

## Colors

- Derived and normalized color roles: `colors/palette.json`
- CSS variables: `colors/tokens.css`
- Visual swatches: `colors/swatches.svg`

## Provenance and QA

- Exact generation prompts: `generation-log.json`
- Machine-readable asset routing: `manifest.json`
- Page audit: `audit.json`

# Building the Bridge Between Real Gems and Digital Assets. — developer asset guide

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
| `swiss-matterhorn-3840x2160` | `imagery/swiss-matterhorn-3840x2160.png` | 3840×2160 | page section imagery |
| `diamond-tweezers-2048x2048` | `imagery/diamond-tweezers-2048x2048.png` | 2048×2048 | page section imagery |
| `institutional-vault-2048x2048` | `imagery/institutional-vault-2048x2048.png` | 2048×2048 | page section imagery |
| `smartphone-passport-2048x2048` | `imagery/smartphone-passport-2048x2048.png` | 2048×2048 | page section imagery |
| `blue-blockchain-network-3840x2160` | `imagery/blue-blockchain-network-3840x2160.png` | 3840×2160 | page section imagery |
| `jewelry-box-ruby-2048x2048` | `imagery/jewelry-box-ruby-2048x2048.png` | 2048×2048 | page section imagery |
| `gem-cluster-banner-3840x2160` | `imagery/gem-cluster-banner-3840x2160.png` | 3840×2160 | page section imagery |

Square 2048×2048 masters are universal card/gallery assets. Wide 3840×2160 masters are section backgrounds or banners and should use `object-fit: cover` only when the layout intentionally allows edge loss.

## Icons and interface shapes

- `20` page-mapped SVG icons: `icons/scalable-svg/`
- Icon descriptions and mockup locations: `icons/reference-specification.json`
- Audited mapping from each visible symbol to its SVG: `icons/icon-map.json`
- `7` page-routed editable code-native UI SVGs: `ui-shapes/`
- All SVGs are resolution-independent; do not rasterize them unless required by the target platform.

### UI placement map

| File | Mockup slot | Device | Variant | Instances | Primary color |
|---|---|---|---|---:|---|
| `ui-shapes/hero-readability-overlay-desktop.svg` | desktop hero text-readability layer | `desktop` | `directional-hero-fade` | 1 | `#020709` |
| `ui-shapes/hero-readability-overlay-tablet-landscape.svg` | tablet-landscape hero text-readability layer | `tablet-landscape` | `directional-hero-fade` | 1 | `#020709` |
| `ui-shapes/hero-readability-overlay-tablet-portrait.svg` | tablet-portrait hero text-readability layer | `tablet-portrait` | `directional-hero-fade` | 1 | `#020709` |
| `ui-shapes/hero-readability-overlay-mobile.svg` | mobile hero text-readability layer | `mobile` | `directional-hero-fade` | 1 | `#020709` |
| `ui-shapes/header-waitlist-button-outline.svg` | Desktop header Join Waitlist control | `desktop` | `outline-pill` | 1 | `#D8BC77` |
| `ui-shapes/primary-body-cta-button.svg` | Primary body call-to-action | `responsive` | `filled-pill` | 1 | `#D8BC77` |
| `ui-shapes/section-heading-divider.svg` | Section heading separators | `responsive` | `flanked-diamond` | 1 | `#D8BC77` |

The instance count identifies repeated uses of one reusable geometry master. Text remains HTML/CSS content and is intentionally not baked into these SVGs.

## Colors

- Derived and normalized color roles: `colors/palette.json`
- CSS variables: `colors/tokens.css`
- Visual swatches: `colors/swatches.svg`

## Provenance and QA

- Exact generation prompts: `generation-log.json`
- Machine-readable asset routing: `manifest.json`
- Page audit: `audit.json`

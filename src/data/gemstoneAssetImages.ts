export interface GemstoneAssetSet {
  folder: string;
  hero: string;
  heroMobile: string;
  heroTabletPortrait: string;
  heroTabletLandscape: string;
  gallery: string[];
  icons: {
    brand: string;
    certificate: string;
    overview: string;
    trust: string;
  };
  divider: string;
  theme: {
    background: string;
    surface: string;
    border: string;
    accent: string;
    bright: string;
    text: string;
    muted: string;
  };
}

const createAssetSet = (
  folder: string,
  gallery: string[],
  theme: GemstoneAssetSet['theme']
): GemstoneAssetSet => ({
  folder,
  hero: `/${folder}/hero/desktop-3840x2160.png`,
  heroMobile: `/${folder}/hero/mobile-2160x3840.png`,
  heroTabletPortrait: `/${folder}/hero/tablet-portrait-2048x2732.png`,
  heroTabletLandscape: `/${folder}/hero/tablet-landscape-2732x2048.png`,
  gallery: gallery.map(file => `/${folder}/imagery/${file}`),
  icons: {
    brand: `/${folder}/icons/scalable-svg/brand-crest.svg`,
    certificate: `/${folder}/icons/scalable-svg/overview-diamond.svg`,
    overview: `/${folder}/icons/scalable-svg/overview-diamond.svg`,
    trust: `/${folder}/icons/scalable-svg/trust-diamond.svg`
  },
  divider: `/${folder}/ui-shapes/section-heading-divider.svg`,
  theme
});

const themes = {
  ruby: { background: '#020708', surface: '#0F1212', border: '#423D3A', accent: '#B82432', bright: '#F22845', text: '#C9C1C0', muted: '#9A8F8E' },
  emerald: { background: '#020808', surface: '#061413', border: '#674415', accent: '#36B894', bright: '#25D48A', text: '#B7C4BD', muted: '#8C8C87' },
  aquamarine: { background: '#03070A', surface: '#07141A', border: '#3B3730', accent: '#5BA1B4', bright: '#65D8EE', text: '#CFCBC9', muted: '#A1A4A3' },
  peridot: { background: '#020A06', surface: '#0F1811', border: '#483414', accent: '#96B241', bright: '#80D62C', text: '#94967E', muted: '#94967E' },
  tourmaline: { background: '#030909', surface: '#0C1713', border: '#4C2410', accent: '#684D33', bright: '#63C945', text: '#C5D2CA', muted: '#90908D' },
  alexandrite: { background: '#020708', surface: '#0C1918', border: '#4E2B36', accent: '#477575', bright: '#55D9E7', text: '#D1C8C2', muted: '#AD9E97' },
  charoite: { background: '#020509', surface: '#101314', border: '#37373A', accent: '#9763AA', bright: '#BD70E7', text: '#D6C1CF', muted: '#BA9DB3' },
  spinel: { background: '#020608', surface: '#111212', border: '#3D3234', accent: '#D21E33', bright: '#F02D4A', text: '#DEDDDD', muted: '#ACA0A2' },
  jade: { background: '#030707', surface: '#101010', border: '#3B3831', accent: '#618D38', bright: '#78C930', text: '#D6C8B2', muted: '#B5A487' },
  sapphire: { background: '#030709', surface: '#121414', border: '#52401F', accent: '#C08F42', bright: '#F0AD00', text: '#E1D9CB', muted: '#AFA394' }
} as const;

export const GEMSTONE_ASSET_SETS: Record<string, GemstoneAssetSet> = {
  'burmese-ruby': createAssetSet('ruby', ['about-gem-lineup.png', 'custody-vault-and-gems.png'], themes.ruby),
  'colombian-emerald': createAssetSet('emerald', ['about-gem-lineup.png', 'custody-vault-and-gems.png'], themes.emerald),
  'blue-sapphire': createAssetSet('natural-rough-rutilated-quartz', ['about-rough-lineup.png', 'custody-vault-with-rough-stones.png'], themes.sapphire),
  'padparadscha-sapphire': createAssetSet('natural-rough-tourmaline', ['about-rough-lineup.png', 'custody-vault-with-rough-stones.png'], themes.tourmaline),
  aquamarine: createAssetSet('aquamarine', ['details-aquamarine-square.png', 'gallery-oval-cut.png', 'gallery-pear-cut.png'], themes.aquamarine),
  'black-opal': createAssetSet('natural-raw-charoite', ['about-rough-lineup.png', 'custody-vault-with-rough-stones.png'], themes.charoite),
  spinel: createAssetSet('natural-rough-ruby-c-quality', ['about-rough-lineup.png', 'custody-vault-with-rough-stones.png'], themes.spinel),
  'pink-diamond': createAssetSet('natural-rough-italian-jade', ['about-rough-lineup.png', 'custody-vault-with-rough-stones.png'], themes.jade),
  alexandrite: createAssetSet('natural-rough-alexandrite', ['daylight-green-alexandrite-2048x2048.png', 'incandescent-red-alexandrite-2048x2048.png', 'about-rough-lineup.png'], themes.alexandrite),
  'garnet-collection': createAssetSet('tourmaline', ['about-gem-lineup.png', 'custody-vault-and-gems.png'], themes.peridot)
};

export const getGemstoneAssetSet = (slug: string): GemstoneAssetSet | undefined =>
  GEMSTONE_ASSET_SETS[slug];

export const getGemstoneAssetImage = (slug: string, fallback: string): string =>
  getGemstoneAssetSet(slug)?.hero || fallback;

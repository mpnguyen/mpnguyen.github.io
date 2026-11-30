// Build-time social preview images (1200×630 PNG) for blog posts, in the site's workbench style.
// Satori lays out the card and writes SVG; sharp turns it into a PNG.
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import satori from 'satori';
import sharp from 'sharp';
import { profile } from '../data/cv';

// Satori needs static TTF/OTF/WOFF files (not WOFF2, not variable fonts).
const fontFile = (pkg: string, file: string) => readFileSync(join(process.cwd(), 'node_modules/@fontsource', pkg, 'files', file));

const fonts = [
  { name: 'Bricolage', data: fontFile('bricolage-grotesque', 'bricolage-grotesque-latin-700-normal.woff'), weight: 700 },
  { name: 'Atkinson', data: fontFile('atkinson-hyperlegible', 'atkinson-hyperlegible-latin-400-normal.woff'), weight: 400 },
  { name: 'Mono', data: fontFile('jetbrains-mono', 'jetbrains-mono-latin-500-normal.woff'), weight: 500 },
] as const;

// Same palette as the dark theme in global.css.
const c = { bg: '#111315', text: '#e7e5e0', muted: '#979ca1', faint: '#868b91', accent: '#e3cb4c' };

type Node = { type: string; props: Record<string, unknown> };
const h = (type: string, style: Record<string, unknown>, ...children: (Node | string)[]): Node => ({
  type,
  props: { style: { display: 'flex', ...style }, children },
});

export type OgPost = { title: string; date: string; tags: string[] };

function titleSize(title: string): number {
  if (title.length <= 36) return 84;
  if (title.length <= 60) return 72;
  if (title.length <= 90) return 60;
  return 50;
}

export async function renderPostOgImage({ title, date, tags }: OgPost): Promise<Buffer> {
  const card = h(
    'div',
    {
      width: '100%',
      height: '100%',
      flexDirection: 'column',
      justifyContent: 'space-between',
      padding: '72px 84px',
      backgroundColor: c.bg,
      color: c.text,
    },
    h(
      'div',
      { justifyContent: 'space-between', fontFamily: 'Mono', fontSize: 26, color: c.muted },
      h('div', {}, h('span', { color: c.accent }, '~/'), 'mpnguyen.github.io/blog'),
      h('div', {}, date),
    ),
    h(
      'div',
      { fontFamily: 'Bricolage', fontSize: titleSize(title), lineHeight: 1.08, letterSpacing: '-0.02em', maxWidth: 1030, textWrap: 'balance' },
      title,
    ),
    h(
      'div',
      { justifyContent: 'space-between', alignItems: 'flex-end' },
      h(
        'div',
        { flexDirection: 'column' },
        h('div', { fontFamily: 'Bricolage', fontSize: 40 }, profile.name),
        h('div', { fontFamily: 'Atkinson', fontSize: 28, color: c.muted }, `${profile.role} · ${profile.location.split(',')[0]}`),
      ),
      h('div', { fontFamily: 'Mono', fontSize: 22, color: c.faint, gap: 18 }, ...tags.slice(0, 3).map((t) => h('span', {}, `#${t}`))),
    ),
  );

  const svg = await satori(card as Parameters<typeof satori>[0], { width: 1200, height: 630, fonts: [...fonts] });
  return sharp(Buffer.from(svg)).png({ compressionLevel: 9 }).toBuffer();
}

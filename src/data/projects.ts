// Side projects shown on the home page "workbench", newest first.
// Every image is a real screenshot or photo; anything with private data uses mock data.
import type { ImageMetadata } from 'astro';
import moods from '../assets/workbench/moods.jpg';
import pibuddy from '../assets/workbench/pibuddy.jpg';
import bloomjar from '../assets/workbench/bloomjar.jpg';
import kindle from '../assets/workbench/kindle.jpg';
import cyberpi from '../assets/workbench/cyberpi.jpg';
import pocketrealm from '../assets/workbench/pocketrealm.jpg';
import devboard from '../assets/workbench/devboard.jpg';
import gridfinity from '../assets/workbench/gridfinity.jpg';
import kechuyen from '../assets/workbench/kechuyen.jpg';
import mdsync from '../assets/workbench/mdsync.jpg';

export type ProjectStatus = 'on my desk' | 'daily use' | 'live' | 'works' | 'printed' | 'in progress' | 'experiment';

export type SideProject = {
  name: string;
  image: ImageMetadata;
  alt: string;
  /** Portrait screenshots are capped in height and centred. */
  tall?: boolean;
  status?: ProjectStatus;
  summary: string;
  hardPart?: string;
  stack: string[];
  link?: { href: string; label: string };
};

// Statuses shown in the muted colour instead of the accent.
export const unfinished: ProjectStatus[] = ['in progress', 'experiment'];

export const projects: SideProject[] = [
  {
    name: 'Mochi cat',
    image: moods,
    alt: 'Mochi’s 11 moods',
    status: 'on my desk',
    summary:
      'A 3D-printed desk cat. Its face is a tiny screen; tap its head and it reacts, shake it and it gets dizzy. Shows the time and notes sent from my phone.',
    hardPart: 'telling a soft tap from a hard one with a cheap MPU6050, and fitting it all in a case I modelled in code.',
    stack: ['ESP32-C3', 'ST7789', 'MPU6050', 'build123d', 'Bambu A1'],
  },
  {
    name: 'pi-buddy',
    image: pibuddy,
    alt: 'pi-buddy screen showing Pip and three coding sessions',
    status: 'daily use',
    summary:
      'A pixel-art pet on a Raspberry Pi screen that watches my Claude Code sessions and tells me which one needs me.',
    hardPart: 'clearing alerts by itself when I act on my laptop, so I never have to touch the screen.',
    stack: ['Raspberry Pi', 'Python', 'Claude Code hooks'],
  },
  {
    name: 'Bloomjar',
    image: bloomjar,
    alt: 'Bloomjar level 21',
    tall: true,
    status: 'live',
    summary: 'A sort puzzle where seeds bloom into flowers and fill your garden. Installable, works offline.',
    hardPart: 'tuning a difficulty curve across 300 curated levels, then generating the rest.',
    stack: ['TypeScript', 'Vite', 'PWA', 'Capacitor'],
    link: { href: 'https://bloomjar.pages.dev', label: 'Play it →' },
  },
  {
    name: 'Kindle dashboard',
    image: kindle,
    alt: 'Kindle e-ink dashboard',
    status: 'on my desk',
    summary:
      'A jailbroken Kindle Paperwhite turned into an e-ink status board: calendar, todos, weather, and my 3D printer.',
    hardPart: 'designing for grayscale e-ink that only redraws every 10 minutes.',
    stack: ['Kindle PW5', 'Python renderer', 'fbink'],
  },
  {
    name: 'Cyber-Pi',
    image: cyberpi,
    alt: 'Cyber-Pi synapse face, happy',
    status: 'works',
    summary:
      'A Raspberry Pi that watches my home network, learns which devices are normal, and gets suspicious when a new one shows up.',
    stack: ['Raspberry Pi 4', 'Python', '3.5" touchscreen'],
  },
  {
    name: 'Pocket Realm',
    image: pocketrealm,
    alt: 'Pocket Realm village: town hall, gold mine, builder hut and villagers',
    status: 'in progress',
    summary:
      'An isometric village builder with raids. Every building, tree and villager is drawn in code, with no art files.',
    hardPart: 'an upgrade grammar where every level adds a visible detail and every tier changes the silhouette.',
    stack: ['TypeScript', 'PixiJS'],
  },
  {
    name: 'Dev Board',
    image: devboard,
    alt: 'Dev Board kanban with Todo, In Progress and Done columns (mock data)',
    status: 'daily use',
    summary:
      'A calmer, phone-friendly front end for my GitHub Project. GitHub stays the source of truth; every drag writes straight back to it.',
    hardPart: 'keyboard drag and drop between columns, and staying in sync without a database of its own.',
    stack: ['Next.js', 'GitHub GraphQL', 'dnd-kit'],
  },
  {
    name: 'Desk organizer',
    image: gridfinity,
    alt: 'Gridfinity baseplate render',
    status: 'printed',
    summary:
      'Gridfinity bins and holders for pliers, Dupont wires and a breadboard. Described to Claude, modelled in code, printed.',
    stack: ['build123d', 'Gridfinity', 'Bambu A1'],
  },
  {
    name: 'Nội kể chuyện',
    image: kechuyen,
    alt: 'Thumbnail of a Nội kể chuyện story video',
    status: 'experiment',
    summary: 'Vietnamese folk-horror stories, narrated with a local TTS model and cut into videos automatically.',
    stack: ['TTS', 'Remotion', 'ffmpeg'],
  },
  {
    name: 'mdSync',
    image: mdsync,
    alt: 'mdSync reading a note on a phone (demo content)',
    tall: true,
    summary: 'A phone-first reader for my folder of Markdown notes. Syncs a directory, reads offline.',
    stack: ['React', 'Vite PWA', 'Express'],
  },
];

export const now = {
  updated: 'Nov 2026',
  items: [
    {
      label: 'Work',
      html: 'Building <a href="https://www.unifi.me/benefits-mini" target="_blank" rel="noopener">Unifi Mini</a>: discounted vouchers for your trip to Korea, bought inside LINE.',
    },
    { label: 'Bench', html: 'Giving Mochi a focus timer and a water reminder.' },
    { label: 'Learning', html: 'CAD in Python, and how to make a game feel good.' },
  ],
};

// Single source of truth for the CV shown on the home page.
// Dates are "YYYY-MM"; use null for "Present".

export const profile = {
  name: 'Phu Nguyen',
  role: 'Frontend Engineer',
  location: 'Ho Chi Minh City, Vietnam',
  email: 'minhphu.it@gmail.com',
  github: 'https://github.com/mpnguyen',
  linkedin: 'https://www.linkedin.com/in/mphu-nguyen/',
  summary: [
    'Frontend engineer in Ho Chi Minh City, building for the web since 2016. For the past six years I have been at LINE (now LY Corporation), building web apps, a browser extension and in-app experiences used across Asia.',
    'I like turning complex flows (sign-in, payments, wallets, editors) into interfaces that feel simple, and I stay around to maintain what I ship.',
  ],
};

export const skills: { group: string; items: string[] }[] = [
  { group: 'Languages', items: ['TypeScript', 'JavaScript', 'HTML & CSS'] },
  { group: 'Frontend', items: ['React', 'Redux Toolkit', 'Redux Saga', 'Next.js', 'Vue', 'React Native'] },
  { group: 'Product', items: ['Browser extensions', 'In-app web views (LINE)', 'Payment gateways (Stripe, Payletter)', 'Web3 integrations'] },
  { group: 'Also', items: ['WebGL & Canvas', 'Node.js', 'MongoDB', 'Agile, pair programming'] },
];

export type Project = {
  name: string;
  formerly?: string;
  start: string;
  end: string | null;
  description: string;
  stack: string[];
  url?: string;
};

export type Job = {
  company: string;
  companyNote?: string;
  role: string;
  start: string;
  end: string | null;
  summary?: string;
  projects: Project[];
};

export const experience: Job[] = [
  {
    company: 'LINE',
    companyNote: 'LY Corporation since Oct 2023',
    role: 'Frontend Engineer',
    start: '2020-06',
    end: null,
    summary:
      'Frontend engineer across several LINE product teams, including LINE NEXT, ads and the LINE Blockchain (now Finschia) platform.',
    projects: [
      {
        name: 'Unifi',
        formerly: 'Dapp Portal',
        start: '2024-11',
        end: null,
        description:
          'An app hub inside LINE Messenger. Launched as Dapp Portal in January 2025 so LINE users can open Mini Dapps (games, rewards, lifestyle apps) without installing anything; rebranded as Unifi in 2026 with stablecoin deposits and payments.',
        stack: ['React', 'TypeScript', 'Redux Toolkit'],
        url: 'https://x.com/unifi_x',
      },
      {
        name: 'Kaia Wallet Extension',
        formerly: 'Kaikas',
        start: '2024-11',
        end: null,
        description:
          'The official Chrome extension wallet for the Kaia network. Built alongside Dapp Portal and still maintained.',
        stack: ['React', 'TypeScript', 'Browser extension'],
        url: 'https://chromewebstore.google.com/detail/kaia-wallet/jblndlipeogpafnldhgmapagcccfchpi',
      },
      {
        name: 'DOSI',
        start: '2023-11',
        end: null,
        description:
          'Profile features for DOSI, LINE NEXT’s digital commerce platform for trading app memberships, game items and tickets as digital products, officially launched in 2024 in 180 countries.',
        stack: ['React', 'TypeScript', 'Redux Saga'],
        url: 'https://apps.apple.com/app/dosi-vault/id6473919354',
      },
      {
        name: 'DOSI Wallet',
        start: '2021-11',
        end: '2024-01', // service shut down on 5 Jan 2024
        description:
          'A “social passport” for NFTs: buy, transfer and manage NFTs from games, artists and sports brands, with social login and payment gateway integrations (Stripe, Payletter).',
        stack: ['React', 'TypeScript', 'Redux Saga'],
      },
      {
        name: 'LINE Blockchain Wallet',
        start: '2021-04',
        end: '2021-10',
        description: 'NFT storage and marketplace for the Japanese market: purchase, sell and transfer NFTs.',
        stack: ['React', 'Redux Saga'],
      },
      {
        name: 'LINE Blockchain Developers',
        start: '2021-04',
        end: '2021-10',
        description:
          'Developer console for building, publishing and operating services on LINE Blockchain (renamed Finschia in 2023).',
        stack: ['Vue 2', 'Vuex'],
      },
      {
        name: 'LINE Creative Lab',
        start: '2020-09',
        end: '2021-04',
        description:
          'Free tool for advertisers and LINE Official Account owners to create image and video ad creatives and publish them as ads across LINE services.',
        stack: ['Vue', 'WebGL', 'Canvas'],
        url: 'https://creativelab-tips.line.me/en/',
      },
      {
        name: 'LINE Blockchain Explorer',
        start: '2020-06',
        end: '2021-03',
        description:
          'Search UI for transactions, addresses and other activity on LINE Blockchain. Built v1 in Vue, then rewrote v2 in React and TypeScript.',
        stack: ['Vue', 'React', 'TypeScript'],
      },
    ],
  },
  {
    company: 'Fetch Technology',
    role: 'Frontend Engineer',
    start: '2019-07',
    end: '2020-04',
    summary: 'Embedded engineer for ResDiary, a UK restaurant reservation software company.',
    projects: [
      {
        name: 'Dish Cult',
        start: '2019-07',
        end: '2020-04',
        description: 'Diner app, powered by ResDiary, for discovering restaurants and booking tables.',
        stack: ['React Native', 'Redux Saga'],
        url: 'https://apps.apple.com/us/app/-/id1141667303',
      },
      {
        name: 'ResDiary Lite',
        start: '2019-07',
        end: '2020-04',
        description:
          'A simplified web-based reservation diary for venues moving from paper to digital, with access to online booking channels.',
        stack: ['React', 'Redux Saga', 'Ant Design'],
        url: 'https://resdiary.com/resdiary-lite',
      },
    ],
  },
  {
    company: 'Cititech Technology',
    role: 'Fullstack Engineer → Engineering Team Lead',
    start: '2017-05',
    end: '2019-05',
    summary: 'Mobile and web studio building products for startups. Led the engineering team from mid-2018.',
    projects: [
      {
        name: 'Weva',
        start: '2017-05',
        end: '2019-05',
        description:
          'Cloud booking and CRM software for beauty salons and dental clinics: admin and merchant web apps, plus mobile apps for merchants and end users.',
        stack: ['Node.js', 'MongoDB', 'React', 'React Native'],
      },
      {
        name: 'Eva247.vn',
        start: '2018-07',
        end: '2019-05',
        description: 'Online newspaper: backend, crawler, CMS and a frontend tuned for performance and SEO.',
        stack: ['Node.js', 'MongoDB', 'Redis', 'Next.js'],
      },
      {
        name: 'Travel Badger',
        start: '2018-07',
        end: '2019-05',
        description: 'Outsourced travel product; led the engineering team.',
        stack: ['Node.js', 'MongoDB', 'React', 'React Native'],
      },
      {
        name: 'Womi',
        start: '2017-05',
        end: '2018-06',
        description: 'Cosmetic surgery marketplace and social network: backend, CMS and mobile app.',
        stack: ['Parse Server', 'MongoDB', 'React', 'React Native'],
      },
      {
        name: 'Pokket',
        start: '2017-05',
        end: '2018-06',
        description: 'Outsourced marketplace app: backend, CMS and mobile app.',
        stack: ['Parse Server', 'MongoDB', 'React', 'React Native'],
      },
    ],
  },
  {
    company: 'Somotsoft',
    role: 'Software Engineer Intern',
    start: '2016-03',
    end: '2017-04',
    summary: 'Built automated tests and CMS features for FMS at the Ho Chi Minh City offshore centre.',
    projects: [],
  },
];

export const education = [
  {
    school: 'University of Science, VNU-HCM',
    degree: 'Bachelor of Information Technology, Software Engineering',
    start: '2013',
    end: '2017',
  },
];

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

export function formatMonth(value: string | null): string {
  if (value === null) return 'Present';
  const [y, m] = value.split('-');
  if (!m) return value;
  return `${MONTHS[Number(m) - 1]} ${y}`;
}

export function formatRange(start: string, end: string | null): string {
  return `${formatMonth(start)} – ${formatMonth(end)}`;
}

// Projects highlighted on the home page.
export type Featured = {
  name: string;
  formerly?: string;
  org: string;
  period: string;
  tagline: string;
  stack: string[];
  url?: string;
  hue: number; // accent hue for the card artwork
  glyph: string;
};

export const featured: Featured[] = [
  {
    name: 'Unifi',
    formerly: 'Dapp Portal',
    org: 'LINE NEXT · Kaia',
    period: '2024 – now',
    tagline: 'An app hub inside LINE Messenger: open games and mini apps in one tap, no extra install.',
    stack: ['React', 'TypeScript', 'Redux Toolkit'],
    url: 'https://x.com/unifi_x',
    hue: 158,
    glyph: 'U',
  },
  {
    name: 'Kaia Wallet',
    formerly: 'Kaikas',
    org: 'Kaia',
    period: '2024 – now',
    tagline: 'The official Chrome extension wallet for Kaia. Built alongside Dapp Portal and still maintained.',
    stack: ['React', 'TypeScript', 'Browser extension'],
    url: 'https://chromewebstore.google.com/detail/kaia-wallet/jblndlipeogpafnldhgmapagcccfchpi',
    hue: 265,
    glyph: 'K',
  },
  {
    name: 'DOSI',
    org: 'LINE NEXT',
    period: '2021 – now',
    tagline: 'Web app for a digital commerce platform in 180 countries: memberships, game items and tickets, with Stripe and local payments.',
    stack: ['React', 'TypeScript', 'Redux Saga', 'Stripe'],
    url: 'https://apps.apple.com/app/dosi-vault/id6473919354',
    hue: 32,
    glyph: 'D',
  },
  {
    name: 'LINE Creative Lab',
    org: 'LINE',
    period: '2020 – 2021',
    tagline: 'An in-browser editor for advertisers to make image and video ad creatives, rendered with WebGL and Canvas.',
    stack: ['Vue', 'WebGL', 'Canvas'],
    url: 'https://creativelab-tips.line.me/en/',
    hue: 205,
    glyph: 'C',
  },
];

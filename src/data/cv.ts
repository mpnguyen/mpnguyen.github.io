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
    'Frontend engineer in Ho Chi Minh City, building for the web since 2016. For the past six years I have worked at LINE (now LY Corporation) on blockchain and Web3 products, from a block explorer and NFT wallets to the Web3 gateway inside LINE Messenger.',
    'I care about interfaces that feel simple even when the system behind them is not: wallets, payments, and products used by millions of people across Asia.',
  ],
};

export const skills: { group: string; items: string[] }[] = [
  { group: 'Languages', items: ['TypeScript', 'JavaScript', 'HTML & CSS'] },
  { group: 'Frontend', items: ['React', 'Redux Toolkit', 'Redux Saga', 'Next.js', 'Vue', 'React Native'] },
  { group: 'Web3', items: ['Wallets', 'Browser extensions', 'NFT platforms', 'Payment gateways (Stripe, Payletter)'] },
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
      'Frontend work across LINE’s blockchain businesses: LINE Blockchain (now Finschia), LINE NEXT and the Kaia ecosystem.',
    projects: [
      {
        name: 'Unifi',
        formerly: 'Dapp Portal',
        start: '2024-11',
        end: null,
        description:
          'The Web3 gateway inside LINE Messenger. Launched as Dapp Portal in January 2025, giving LINE users access to Kaia-powered Mini Dapps (games, rewards, lifestyle apps) without installing a separate app. Rebranded as Unifi in 2026 with stablecoin (USDT) deposits and payments.',
        stack: ['React', 'TypeScript', 'Redux Toolkit'],
        url: 'https://x.com/unifi_x',
      },
      {
        name: 'Kaia Wallet Extension',
        formerly: 'Kaikas',
        start: '2024-11',
        end: null,
        description:
          'The official browser extension wallet for the Kaia network, the chain formed by merging Klaytn and Finschia. Built alongside Dapp Portal and still maintained.',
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
          'The official explorer for LINE Blockchain: search transactions, addresses and other on-chain activity. Built v1 in Vue and rewrote v2 in React and TypeScript.',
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

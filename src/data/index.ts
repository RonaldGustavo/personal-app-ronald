export type ContactId = 'email' | 'linkedin' | 'github' | 'playstore' | 'whatsapp';

export type ContactItem = {
  id: ContactId;
  href: string;
  label: string;
  value: string;
};

export type ExperienceItem = {
  role: string;
  company: string;
  period: string;
  type: string;
  highlights: string[];
  stack: string[];
};

export type PublicationItem = {
  title: string;
  venue: string;
  year: string;
  role: string;
  url: string;
};

export type ProjectItem = {
  title: string;
  category: string;
  url: string;
  tech: string[];
  highlight: string;
  description: string;
};

export type PlayStoreCategory = 'All' | 'Utility & Education' | 'Games';

export type PlayStoreApp = {
  packageId: string;
  name: string;
  category: Exclude<PlayStoreCategory, 'All'>;
  genre: string;
  description: string;
  iconUrl: string;
  playUrl: string;
};

export const NAV_ITEMS = [
  { id: 'home', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Web Projects' },
  { id: 'mobile-apps', label: 'Mobile Apps' },
] as const;

export const PLAYSTORE_DEV_URL =
  'https://play.google.com/store/apps/dev?id=5727526072266179581';

export const RESUME_PATH = '/assets/document/cv-resume-ronaldgustavo.pdf';

export const CORE_STACK: { group: string; items: string[] }[] = [
  {
    group: 'Web Frontend',
    items: ['React', 'Next.js', 'TypeScript', 'Vue.js', 'Nuxt', 'Angular', 'Tailwind CSS'],
  },
  {
    group: 'Mobile & Cross-Platform',
    items: ['React Native CLI', 'Expo CLI', 'Flutter', 'Dart', 'Realm Offline DB'],
  },
  {
    group: 'State, Data & Tooling',
    items: ['Redux', 'GraphQL', 'REST APIs', 'Node.js', 'Three.js', 'Figma'],
  },
];

export const EXPERIENCE_DATA: ExperienceItem[] = [
  {
    role: 'Section Head Frontend Engineer',
    company: 'PT. Depoguna Bangunan Online',
    period: 'Jul 2024 - Present',
    type: 'Full-time · Jakarta',
    highlights: [
      'Optimized offline data sync and download pipelines in the Salesman mobile app and improved web CMS rendering performance.',
      'Established reusable frontend boilerplate architecture and documented Redux state and component data-flow standards.',
      'Built the cross-platform Toko App (iOS & Android, Expo CLI) for store material orders and loyalty point redemption, plus React Web CMS portals and Nuxt mobile webviews.',
    ],
    stack: ['React', 'Expo CLI', 'React Native', 'Redux', 'Nuxt', 'TypeScript'],
  },
  {
    role: 'Frontend Engineer',
    company: 'PT. Depoguna Bangunan Online',
    period: 'May 2023 - Jul 2024',
    type: 'Full-time · Jakarta',
    highlights: [
      'Engineered an offline-first Android Salesman App (React Native CLI + Realm) supporting visits, orders, and achievement tracking.',
      'Built a centralized React Web CMS for orders, stores, visits, and sales operations across principals and distributors.',
      'Delivered a unified Portal App centralizing access to key internal business services.',
    ],
    stack: ['React Native CLI', 'Realm', 'React', 'JavaScript', 'REST APIs'],
  },
  {
    role: 'Frontend Developer Intern',
    company: 'PT. Mandiri Utama Finance',
    period: 'Feb 2022 - Feb 2023',
    type: 'Internship · Jakarta',
    highlights: [
      'Developed an internal Tracking CMS application using Vue.js for operational visibility.',
      'Built a Warehouse Management System (WMS) web interface using React.',
    ],
    stack: ['Vue.js', 'React', 'JavaScript'],
  },
];

export const EDUCATION_DATA = {
  institution: 'Binus University',
  degree: 'B.Sc. in Information Systems (S.Kom)',
  period: '2019 - 2023',
  gpa: 'GPA 3.67 / 4.00',
};

export const PUBLICATIONS_DATA: PublicationItem[] = [
  {
    title:
      'Analysis of Netflix New Policy to Intention to Subscribe after Bubble Burst Phenomenon',
    venue: 'IEEE · ICCOSITE',
    year: '2023',
    role: 'First Author',
    url: 'https://ieeexplore.ieee.org/document/10127841/',
  },
  {
    title:
      'Producing Successful Design Website of Video Based Learning in Hybrid Learning of Higher Education',
    venue: 'IEEE · ICITSI',
    year: '2022',
    role: 'Co-Author & Presenter',
    url: 'https://ieeexplore.ieee.org/document/9971069',
  },
];

export const CONTACTS_DATA: ContactItem[] = [
  {
    id: 'linkedin',
    href: 'https://www.linkedin.com/in/ronald-gustavo-s-kom-369a4820a/',
    label: 'LinkedIn',
    value: 'ronald-gustavo',
  },
  {
    id: 'github',
    href: 'https://github.com/RonaldGustavo',
    label: 'GitHub',
    value: 'RonaldGustavo',
  },
  {
    id: 'playstore',
    href: PLAYSTORE_DEV_URL,
    label: 'Google Play',
    value: '10 Published Apps',
  },
  {
    id: 'email',
    href: 'mailto:ronaldgustavo.rg@gmail.com',
    label: 'Email',
    value: 'ronaldgustavo.rg@gmail.com',
  },
  {
    id: 'whatsapp',
    href: 'https://wa.me/6281278541350',
    label: 'WhatsApp',
    value: '+62 812-7854-1350',
  },
];

export const PROJECTS_DATA: ProjectItem[] = [
  {
    title: 'Pokemon App',
    category: 'Next.js · TypeScript',
    url: 'https://pokemon-app-next-six.vercel.app',
    tech: ['Next.js', 'TypeScript', 'Tailwind CSS'],
    highlight: 'Real-time search, filtering, and responsive grid architecture.',
    description:
      'A responsive Pokedex web app built with Next.js, TypeScript, and Tailwind CSS, featuring real-time data from PokeAPI, instant search and filter controls, and mobile-first layout.',
  },
  {
    title: 'Animelist App',
    category: 'Nuxt 3 · GraphQL',
    url: 'https://animelist-nuxt-ts.vercel.app',
    tech: ['Nuxt 3', 'TypeScript', 'GraphQL'],
    highlight: 'Typed GraphQL queries for lean over-the-wire payloads.',
    description:
      'A responsive Anime discovery web application built with Nuxt 3 and TypeScript, leveraging GraphQL to fetch structured data cleanly from the AniList API.',
  },
  {
    title: '3D Animation',
    category: 'WebGL · Three.js',
    url: 'https://threejs-3-d-animation.vercel.app',
    tech: ['Three.js', 'JavaScript', 'Vite'],
    highlight: 'Interactive 3D scene rendering and animation loop.',
    description:
      'An interactive 3D graphics showcase built with Three.js and vanilla JavaScript, bundled with Vite for fast startup and smooth frame pacing.',
  },
  {
    title: 'To Do List Task',
    category: 'React · Drag & Drop',
    url: 'https://to-do-list-react-nine-ruby.vercel.app/',
    tech: ['React', 'Vanilla CSS'],
    highlight: 'Kanban board state with full CRUD and drag-and-drop.',
    description:
      'A board-style task management application built with React. Supports full CRUD workflows and drag-and-drop transitions across task statuses.',
  },
  {
    title: 'CMS TMDB',
    category: 'React · Data Management',
    url: 'https://cms-tmdb-react.vercel.app',
    tech: ['React', 'TMDb API'],
    highlight: 'Structured catalog management powered by TMDb API.',
    description:
      'A Content Management System (CMS) interface for browsing, inspecting, and organizing movie and TV show datasets fetched from The Movie Database (TMDb) API.',
  },
  {
    title: 'Movie App',
    category: 'React · Search UI',
    url: 'https://movie-ronald.vercel.app',
    tech: ['React', 'JavaScript'],
    highlight: 'Fast client-side movie discovery and detail views.',
    description:
      'A movie search and discovery web application built with React to explore film titles, ratings, and metadata.',
  },
  {
    title: 'Calculator App',
    category: 'Angular 19 · TypeScript',
    url: 'https://angular-calculator-app-beta.vercel.app/calculator',
    tech: ['Angular 19', 'TypeScript'],
    highlight: 'Cross-framework fluency using modern Angular 19.',
    description:
      'A responsive calculator application built with Angular 19 and TypeScript, demonstrating clean state transitions and accessible keyboard/pointer interaction.',
  },
];

export const PLAYSTORE_APPS: PlayStoreApp[] = [
  {
    packageId: 'com.belajarpemrograman',
    name: 'Belajar Pemrograman IT',
    category: 'Utility & Education',
    genre: 'Education',
    description:
      'Interactive learning companion covering frontend, backend, database, and IT infrastructure fundamentals.',
    iconUrl:
      'https://play-lh.googleusercontent.com/IZnnzBfCQnh8FLETbOyQTJT35trujxOnwVQ0jAbg_zhG8RWQUsx-q4rVD5C5hYMpgVRXjVVtVC8nfyd5wKl7Izo=s0-br30',
    playUrl: 'https://play.google.com/store/apps/details?id=com.belajarpemrograman',
  },
  {
    packageId: 'com.filmreviewtrack',
    name: 'Film Review Track',
    category: 'Utility & Education',
    genre: 'Entertainment',
    description:
      'Browse movies, check audience ratings, read synopses, and track film details on mobile.',
    iconUrl:
      'https://play-lh.googleusercontent.com/Hsv8nHdv8Ubaas_SUxmVz4X5doQ88TJZTxjtEgRXz_Gd29sTi1zWOSqBnWjmcd8zGnJAPQTOkcy4t20dGxxD=s0-br30',
    playUrl: 'https://play.google.com/store/apps/details?id=com.filmreviewtrack',
  },
  {
    packageId: 'com.renunganrohanikristen',
    name: 'Renungan Rohani Kristen',
    category: 'Utility & Education',
    genre: 'Books & Reference',
    description:
      'Daily devotional reading app built for calm typography, structured daily entries, and fast offline access.',
    iconUrl:
      'https://play-lh.googleusercontent.com/AeukbpgSXuPQP7di0OKUjxkilVXD1bwjjj0cvo6t_KSivXz8xNdJp-Rf6tNsijRqr6E9gmKvnj3LRvbzDTvv5g=s0-br30',
    playUrl: 'https://play.google.com/store/apps/details?id=com.renunganrohanikristen',
  },
  {
    packageId: 'com.kueultahsimulator',
    name: 'Kue Ultah Simulator',
    category: 'Games',
    genre: 'Simulation',
    description:
      'Interactive birthday cake simulator featuring tactile animations and custom celebration moments.',
    iconUrl:
      'https://play-lh.googleusercontent.com/SwrvBeMf7D1Zqt3SiE_JkifevL9Rhz5P_f0R9wqIzZlvHfdncgB_FYevI1Kyvilo7V9ISlX16VecwnM2PXtY=s0-br30',
    playUrl: 'https://play.google.com/store/apps/details?id=com.kueultahsimulator',
  },
  {
    packageId: 'com.dinointernet',
    name: 'Dino No Internet',
    category: 'Games',
    genre: 'Arcade',
    description:
      'Fast-paced endless runner arcade game with responsive touch jump controls and high-score tracking.',
    iconUrl:
      'https://play-lh.googleusercontent.com/2Q2wvm3IZ25NYol3Mmmt3XmK41iDtj6HZjKFjWVMBtb_hHpCT7yOW-hcyvxWNw4K7MPZbH55nH2k6lUSRzIW=s0-br30',
    playUrl: 'https://play.google.com/store/apps/details?id=com.dinointernet',
  },
  {
    packageId: 'com.leleterbang',
    name: 'Lele Terbang',
    category: 'Games',
    genre: 'Arcade',
    description:
      'Lightweight physics arcade game navigating obstacles with smooth 60fps mobile gesture loops.',
    iconUrl:
      'https://play-lh.googleusercontent.com/JY-0XG7YTSjBUqabID64tC0wWp6NMqeVLhAn72WI6nwvAYbXZk5ikYP45pNMe2mWEnfKRrak9HTy-rVhrq5t=s0-br30',
    playUrl: 'https://play.google.com/store/apps/details?id=com.leleterbang',
  },
  {
    packageId: 'com.penaltyfootball',
    name: 'Penalty Football',
    category: 'Games',
    genre: 'Sports',
    description:
      'Interactive penalty shootout sports game with swipe-based shot trajectories and score progression.',
    iconUrl:
      'https://play-lh.googleusercontent.com/BecqaacNsVDj-06siND30dQuU7lN3mjJ5iupza50aBPfHvd1FthO8ChG22ybz4EEYiBwYQ3TpEyBRlnhkUtF0w=s0-br30',
    playUrl: 'https://play.google.com/store/apps/details?id=com.penaltyfootball',
  },
  {
    packageId: 'com.tebakmatematika',
    name: 'Tebak Matematika',
    category: 'Utility & Education',
    genre: 'Educational Game',
    description:
      'Timed arithmetic quiz application designed for quick mental math practice and progressive scoring.',
    iconUrl:
      'https://play-lh.googleusercontent.com/oaL5rRFR7HIKRoQzu6dfkK1Hb8FNy6KvAbqGYdcr0x9EIH0gVIHFkJrB5H1CMQTgug_hpBCT7zAQGNKOoGzc=s0-br30',
    playUrl: 'https://play.google.com/store/apps/details?id=com.tebakmatematika',
  },
  {
    packageId: 'com.tebakpengetahuanmakanan',
    name: 'Tebak Pengetahuan Makanan',
    category: 'Games',
    genre: 'Trivia',
    description:
      'Culinary trivia game testing ingredient and dish knowledge across progressive challenge rounds.',
    iconUrl:
      'https://play-lh.googleusercontent.com/gt1WjrnjZw8kTkdT0B6HAgrLo6qzeeL0kg6_3mlgfCdBQYRWcZEbO5V5F3WbBwuIv9L7B_odupEe6__FrtDM=s0-br30',
    playUrl: 'https://play.google.com/store/apps/details?id=com.tebakpengetahuanmakanan',
  },
  {
    packageId: 'com.tebakwarna.app',
    name: 'Tebak Warna Yuk',
    category: 'Utility & Education',
    genre: 'Educational Game',
    description:
      'Color-recognition quiz game crafted with high-contrast palettes and simple, accessible interaction.',
    iconUrl:
      'https://play-lh.googleusercontent.com/JnCT7Yiq6ig3qZICtH95CeNnggbsJnSWjQujyXt1oXHwJMy4UTolTfXfxKFcn84Rd1cYeH5d5YOQFe3Edq2m5yQ=s0-br30',
    playUrl: 'https://play.google.com/store/apps/details?id=com.tebakwarna.app',
  },
];

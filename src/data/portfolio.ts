const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH || '';
const withBasePath = (path: string) => `${BASE_PATH}${path}`;

export const SITE_URL = 'https://joelboazd.github.io/portfolio-app/';

export interface FaqItem {
  question: string;
  answer: string;
}

export interface StatItem {
  value: string;
  label: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  domain: string;
  category: 'wordpress' | 'app';
  description: string;
  tags: string[];
  url: string;
  ctaLabel: string;
  previewUrl?: string;
  fallbackPreviewUrl?: string;
  isAppShowcase?: boolean;
  appShowcaseLabel?: string;
}

export interface ExperienceItem {
  role: string;
  period: string;
  company: string;
  location: string;
  summary: string;
  resumeLine: string;
}

export interface SkillGroup {
  id: 'wordpress' | 'seo' | 'backend';
  title: string;
  skills: string[];
}

export interface EducationItem {
  degree: string;
  institution: string;
  period: string;
}

export interface CertificationItem {
  title: string;
  issuer: string;
  date: string;
  resumeLine: string;
}

export const WHATSAPP_NUMBER = '918921813615';
export const WHATSAPP_MESSAGE =
  'Hi Joel, I visited your portfolio and would like to discuss hiring you for a role or project.';
export const WHATSAPP_HIRING_URL = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
  WHATSAPP_MESSAGE
)}`;
export const WHATSAPP_DIRECT_URL = `https://wa.me/${WHATSAPP_NUMBER}`;

export const profile = {
  brand: 'JOEL',
  brandSuffix: '.DEV',
  name: 'Joel Boaz D',
  role: 'Web WordPress Website Developer / SEO',
  roleDisplay: 'Web WordPress Developer • SEO',
  locationShort: 'Kannur, Kerala',
  locationFull: 'Kannur, Kerala, India (Open to Relocation & Remote)',
  availability: 'Available for Web & WordPress Projects / Roles',
  heroSummary:
    'As a Web WordPress Website Developer & SEO specialist with 4 years of combined experience across WordPress development, basic & on-page SEO, frontend engineering, and cross-platform mobile apps, including international experience in Saudi Arabia, I build fast, clean, responsive websites that turn visitors into real business inquiries.',
  resumeSummary:
    'Web WordPress Website Developer / SEO specialist with 4 years of combined experience across WordPress website development, basic & on-page SEO, frontend engineering, and cross-platform mobile apps, including international experience in Saudi Arabia.',
  avatarUrl: 'https://github.com/joelboazd.png',
  avatarFallbackUrl: 'https://placehold.co/400x400/171E2B/39BCFB?text=Joel+Boaz+D',
  email: 'joelboazd10@gmail.com',
  emailHiringHref:
    'mailto:joelboazd10@gmail.com?subject=Hiring%20Inquiry%20%E2%80%94%20Web%20WordPress%20Developer',
  phones: [
    { display: '+91-8921813615', href: 'tel:+918921813615' },
    { display: '+91-9497144353', href: 'tel:+919497144353' },
  ],
  degreeShort: 'B.E. in Computer Science & Engineering',
  languages: 'English, Malayalam, Tamil, Hindi',
  githubUrl: 'https://github.com/joelboazd',
  githubDisplay: 'github.com/joelboazd',
  linkedinUrl: 'https://www.linkedin.com/in/joel-boaz-d',
  linkedinDisplay: 'linkedin.com/in/joel-boaz-d',
  copyrightYear: 2026,
};

export const navLinks = [
  { href: '#about', label: 'About' },
  { href: '#projects', label: 'Projects' },
  { href: '#experience', label: 'Experience' },
  { href: '#skills', label: 'Skills' },
];

export const stats: StatItem[] = [
  { value: '4', label: 'Years Exp.' },
  { value: '5+', label: 'Live Sites' },
  { value: 'KSA', label: '& India Exp.' },
  { value: 'B.E.', label: 'CSE Grad' },
];

export const projectFilters: { key: 'all' | 'wordpress' | 'app'; label: string }[] = [
  { key: 'all', label: 'All Projects' },
  { key: 'wordpress', label: 'WordPress' },
  { key: 'app', label: 'Web & Mobile Apps' },
];

export const projects: ProjectItem[] = [
  {
    id: 'ziano',
    title: 'Ziano',
    domain: 'ziano.in',
    category: 'wordpress',
    description:
      'Conversion-focused business website for a sales execution partner structured around sales assessment booking and direct WhatsApp lead capture.',
    tags: ['WordPress', 'Lead Flow', 'SEO Setup'],
    url: 'https://ziano.in/',
    ctaLabel: 'Visit Live Site',
    previewUrl: withBasePath('/previews/ziano.jpg'),
    fallbackPreviewUrl: 'https://s0.wp.com/mshots/v1/https%3A%2F%2Fziano.in%2F?w=800&h=500',
  },
  {
    id: 'mec-kerala',
    title: 'MEC Kerala',
    domain: 'meckerala.com',
    category: 'wordpress',
    description:
      'Responsive WordPress website for an AC sales, installation, and commercial HVAC contractor in Kannur with VRF product catalogs and quote request forms.',
    tags: ['WordPress', 'Responsive UI', 'On-Page SEO'],
    url: 'https://meckerala.com/',
    ctaLabel: 'Visit Live Site',
    previewUrl: withBasePath('/previews/meckerala.jpg'),
    fallbackPreviewUrl: 'https://s0.wp.com/mshots/v1/https%3A%2F%2Fmeckerala.com%2F?w=800&h=500',
  },
  {
    id: 'home-style-roofing',
    title: 'Home Style Roofing Co.',
    domain: 'homestyleroofings.com',
    category: 'wordpress',
    description:
      'Product-catalog WordPress website for a Payyanur roofing and building materials supplier showcasing roof tiles, shingles, AAC blocks, and dealer inquiries.',
    tags: ['WordPress', 'CSS3 / JS', 'Basic SEO'],
    url: 'https://homestyleroofings.com/',
    ctaLabel: 'Visit Live Site',
    previewUrl: withBasePath('/previews/homestyleroofings.jpg'),
    fallbackPreviewUrl:
      'https://s0.wp.com/mshots/v1/https%3A%2F%2Fhomestyleroofings.com%2F?w=800&h=500',
  },
  {
    id: 'rayans-creative',
    title: 'Rayans Creative',
    domain: 'rayanscreative.com',
    category: 'wordpress',
    description:
      'Official digital marketing agency website featuring service breakdowns, campaign portfolios, client reviews, pricing packages, and WhatsApp lead flows.',
    tags: ['WordPress', 'HTML5/CSS3', 'Basic & Local SEO'],
    url: 'https://www.rayanscreative.com/',
    ctaLabel: 'Visit Live Site',
    previewUrl: withBasePath('/previews/rayanscreative.jpg'),
    fallbackPreviewUrl:
      'https://s0.wp.com/mshots/v1/https%3A%2F%2Fwww.rayanscreative.com%2F?w=800&h=500',
  },
  {
    id: 'flymond-group',
    title: 'Flymond International Group',
    domain: 'flymondgroup.com',
    category: 'wordpress',
    description:
      'Corporate website for a multi-sector business setup, HR, visa, and consultancy group in Dammam, Saudi Arabia, built with clean service navigation.',
    tags: ['WordPress', 'PHP / CSS3', 'Basic SEO'],
    url: 'https://flymondgroup.com/',
    ctaLabel: 'Visit Live Site',
    previewUrl: withBasePath('/previews/flymondgroup.jpg'),
    fallbackPreviewUrl:
      'https://s0.wp.com/mshots/v1/https%3A%2F%2Fflymondgroup.com%2F?w=800&h=500',
  },
  {
    id: 'tutrlink-flutter',
    title: 'Tutrlink & Flutter Enterprise Apps',
    domain: 'github.com/joelboazd',
    category: 'app',
    description:
      'Full-stack e-learning web platform (React JS, PHP, MySQL) alongside encrypted cooperative communication (Intercom) and Marico field-visit Flutter mobile apps.',
    tags: ['React JS', 'Flutter', 'PHP & MySQL'],
    url: 'https://github.com/joelboazd',
    ctaLabel: 'View on GitHub',
    isAppShowcase: true,
    appShowcaseLabel: 'Full-Stack Web & Flutter Mobile Apps',
  },
];

export const experience: ExperienceItem[] = [
  {
    role: 'Website & WordPress Developer',
    period: 'Aug 2025 – Present',
    company: 'Rayans Creative',
    location: 'Kannur, Kerala',
    summary:
      'Building, customizing, and maintaining responsive client websites on WordPress with conversion-focused inquiry / WhatsApp flows and basic on-page SEO setup.',
    resumeLine: 'Rayans Creative (Aug 2025 – Present)',
  },
  {
    role: 'Website Developer',
    period: 'Nov 2024 – Jul 2025',
    company: 'Flymond International Group',
    location: 'Dammam, Saudi Arabia',
    summary:
      'Developed and launched the corporate portal (flymondgroup.com) on WordPress, handling service pages, foundational SEO, and ongoing website updates.',
    resumeLine: 'Flymond International Group, Dammam, Saudi Arabia (Nov 2024 – Jul 2025)',
  },
  {
    role: 'Claim Assistant',
    period: 'Sep 2022 – Nov 2024',
    company: 'Royal Motors Service Centre',
    location: 'Kerala',
    summary:
      'Managed motor insurance claim documentation, client coordination, and structured digital tracking logs.',
    resumeLine: 'Royal Motors Service Centre (Sep 2022 – Nov 2024)',
  },
  {
    role: 'Flutter Developer',
    period: 'Nov 2020 – Aug 2022',
    company: 'Voyo Technologies India Pvt Ltd.',
    location: 'Kochi, Kerala',
    summary:
      'Built cross-platform Android and iOS applications using Flutter (Dart), REST APIs, and local/cloud databases.',
    resumeLine: 'Voyo Technologies India Pvt Ltd., Kochi (Nov 2020 – Aug 2022)',
  },
];

export const skillGroups: SkillGroup[] = [
  {
    id: 'wordpress',
    title: 'WordPress & Frontend',
    skills: [
      'WordPress',
      'Elementor',
      'Astra',
      'Custom Themes & Plugins',
      'HTML5',
      'CSS3',
      'Bootstrap 5',
      'JavaScript (ES6+)',
      'jQuery',
      'React JS',
      'Next.js',
    ],
  },
  {
    id: 'seo',
    title: 'Basic & On-Page SEO',
    skills: [
      'On-Page SEO Setup',
      'Local SEO Basics',
      'Yoast SEO / Rank Math',
      'Meta Tags & Headings',
      'Page Speed Optimization',
    ],
  },
  {
    id: 'backend',
    title: 'Backend, Databases & Mobile',
    skills: [
      'PHP',
      'MySQL/SQL',
      'MongoDB',
      'REST APIs',
      'Flutter (Dart)',
      'Git & GitHub',
      'cPanel / Hosting / DNS',
    ],
  },
];

export const education: EducationItem[] = [
  {
    degree: 'B.E. in Computer Science and Engineering',
    institution: 'Dhanalakshmi Srinivasan College of Engineering',
    period: '2015 – 2019',
  },
  {
    degree: 'Diploma in Web Development and Design',
    institution: 'ICS-India IT Education',
    period: '2019 – 2020',
  },
];

export const certifications: CertificationItem[] = [
  {
    title: 'AI Tools & Claude Workshop',
    issuer: 'be10x',
    date: 'Issued Nov 16, 2026',
    resumeLine: 'be10x (Issued: Nov 16, 2026)',
  },
  {
    title: 'Certificate Course in Digital Marketing (140 Hours)',
    issuer: 'Reliance Foundation Skilling Academy (Skill India Digital)',
    date: 'Certified Jul 05, 2026',
    resumeLine: 'Reliance Foundation Skilling Academy via Skill India Digital (Certified: Jul 05, 2026)',
  },
];

export const faqs: FaqItem[] = [
  {
    question: 'Who is Joel Boaz D?',
    answer:
      'Joel Boaz D is a Web WordPress Website Developer & SEO specialist based in Kannur, Kerala, India with 4 years of combined experience in WordPress development, basic and on-page SEO, frontend engineering, and cross-platform Flutter mobile apps, including international experience in Dammam, Saudi Arabia.',
  },
  {
    question: 'What technologies and services does Joel Boaz D specialize in?',
    answer:
      'He builds responsive WordPress websites (Elementor, Astra, custom themes and plugins), sets up basic on-page and local SEO (Yoast SEO, Rank Math, meta tags, speed optimization), and develops modern web and mobile apps with HTML5, CSS3, Bootstrap 5, Tailwind CSS, JavaScript, React JS, Next.js, PHP, MySQL, MongoDB, and Flutter (Dart).',
  },
  {
    question: 'Which live websites has Joel Boaz D built?',
    answer:
      'His live WordPress projects include Ziano (ziano.in), MEC Kerala (meckerala.com), Home Style Roofing Co. (homestyleroofings.com), Rayans Creative (rayanscreative.com), and Flymond International Group (flymondgroup.com), alongside Tutrlink and Flutter enterprise apps on GitHub.',
  },
  {
    question: 'Where has Joel Boaz D worked previously?',
    answer:
      'He currently works as a Website and WordPress Developer at Rayans Creative in Kannur (Aug 2025 – Present), previously worked as a Website Developer at Flymond International Group in Dammam, Saudi Arabia (Nov 2024 – Jul 2025), and built Flutter apps at Voyo Technologies in Kochi (Nov 2020 – Aug 2022).',
  },
  {
    question: 'Is Joel Boaz D available for full-time, remote, or freelance work?',
    answer:
      'Yes. He is open to full-time roles, relocation, remote positions, and freelance WordPress or frontend web development projects.',
  },
  {
    question: 'What languages does Joel Boaz D speak and how can I contact him?',
    answer:
      'He speaks English, Malayalam, Tamil, and Hindi. You can reach him directly on WhatsApp or phone at +91-8921813615 (or +91-9497144353), or by email at joelboazd10@gmail.com.',
  },
];

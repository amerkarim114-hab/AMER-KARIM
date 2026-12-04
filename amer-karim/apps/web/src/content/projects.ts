export type ProjectCategory = 'Engineering' | 'AI' | 'Software' | 'Web' | 'Creative' | 'Experimental';
export type ProjectStatus = 'live' | 'building' | 'idea' | 'archived';

export interface Project {
  slug: string;
  name: string;
  summary: string;
  description: string;
  category: ProjectCategory;
  status: ProjectStatus;
  tech: string[];
  year: number;
  liveUrl?: string;
  repoUrl?: string;
  featured?: boolean;
  features: string[];
}

export const projects: Project[] = [
  {
    slug: 'orbit',
    name: 'Orbit — Solar System Explorer',
    summary: 'An interactive model of the solar system: eight planets on real orbital periods, with data for each body.',
    description:
      'Orbit draws the Sun and the eight planets on a canvas and moves them at rates proportional to their real orbital periods. Selecting a body opens its data: diameter, distance from the Sun, day and year length, moons and temperature. The speed slider, orbit paths and labels can all be switched, and the view pans and zooms.',
    category: 'Web',
    status: 'live',
    tech: ['HTML', 'CSS', 'JavaScript', 'Canvas 2D'],
    year: 2026,
    liveUrl: 'https://amerkarim114-hab.github.io/Orbit-Solar-System/',
    repoUrl: 'https://github.com/amerkarim114-hab/Orbit-Solar-System',
    featured: true,
    features: ['Real relative orbital periods', 'Per-body data panel', 'Pan, zoom and focus controls', 'Speed control with pause', 'Responsive layout down to phone width'],
  },
  {
    slug: 'amer-karim-ecosystem',
    name: 'AMER KARIM — Personal Digital Ecosystem',
    summary: 'This site: engineering hub, AI lab, projects, 3D experiences and a digital library in one bilingual system.',
    description:
      'One system with five connected sections, English and Arabic with full RTL support, a shared design system, and a separate API for content, authentication and messages. The public half is a static build that can live on any file host; the server half is a Node service with PostgreSQL.',
    category: 'Web',
    status: 'building',
    tech: ['React', 'TypeScript', 'Vite', 'three.js', 'Fastify', 'Prisma', 'PostgreSQL'],
    year: 2026,
    featured: true,
    features: ['Bilingual with document direction switching', 'Design system with tokens and components', 'Interactive 3D scenes', 'Library with search and reading progress', 'API with auth, RBAC and audit log'],
  },
  {
    slug: 'quiz-app',
    name: 'Quiz App',
    summary: 'A timed multiple-choice quiz app with categories, keyboard play and a score at the end.',
    description:
      'A small quiz application that loads questions, runs a timer, accepts keyboard answers, and scores the run. Built as a single page with no dependencies.',
    category: 'Software',
    status: 'live',
    tech: ['HTML', 'CSS', 'JavaScript'],
    year: 2026,
    liveUrl: 'https://amerkarim114-hab.github.io/Quiz-App/',
    repoUrl: 'https://github.com/amerkarim114-hab/Quiz-App',
    features: ['Question categories', 'Timer per run', 'Keyboard shortcuts', 'Score summary'],
  },
  {
    slug: 'kasper-template',
    name: 'Kasper — Agency Landing Page',
    summary: 'A responsive multi-section landing page: services, portfolio, pricing and contact.',
    description:
      'A landing page rebuilt from scratch: sticky navigation, hero, services grid, portfolio, pricing table and a contact section, with a mobile menu and scroll interactions.',
    category: 'Creative',
    status: 'live',
    tech: ['HTML', 'CSS', 'JavaScript'],
    year: 2026,
    liveUrl: 'https://amerkarim114-hab.github.io/Kasper-Template/',
    repoUrl: 'https://github.com/amerkarim114-hab/Kasper-Template',
    features: ['Sticky header with mobile menu', 'Services and portfolio grids', 'Pricing table', 'Contact section'],
  },
  {
    slug: 'leon-template',
    name: 'Leon — Studio Landing Page',
    summary: 'A minimal studio page: features, services and a closing call to action.',
    description:
      'A clean single-page layout with a hero, feature trio, services list and closing call to action, built to stay readable on every screen size.',
    category: 'Creative',
    status: 'live',
    tech: ['HTML', 'CSS'],
    year: 2026,
    liveUrl: 'https://amerkarim114-hab.github.io/Leon-Template/',
    repoUrl: 'https://github.com/amerkarim114-hab/Leon-Template',
    features: ['Typographic hero', 'Feature and services sections', 'Responsive grid'],
  },
];

export const projectCategories: ProjectCategory[] = ['Engineering', 'AI', 'Software', 'Web', 'Creative', 'Experimental'];
export const projectStatuses: ProjectStatus[] = ['live', 'building', 'idea', 'archived'];

export function findProject(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}

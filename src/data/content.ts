export interface Translation {
  nav: {
    about: string;
    skills: string;
    projects: string;
    contact: string;
  };
  hero: {
    eyebrow: string;
    title: string;
    subtitle: string;
    scrollText: string;
    status: string;
    cvEs: string;
    cvEn: string;
  };
  about: {
    eyebrow: string;
    title: string;
    bio: string;
    items: {
      icon: string;
      text: string;
    }[];
  };
  skills: {
    eyebrow: string;
    title: string;
    groups: {
      name: string;
      tags: string[];
    }[];
  };
  projects: {
    eyebrow: string;
    title: string;
    items: {
      title: string;
      badge: string;
      badgeLabel: string;
      desc: string;
      tech: string[];
      url: string;
      links?: { label: string; url: string }[];
    }[];
  };
  contact: {
    title: string;
    description: string;
    github: string;
    email: string;
    linkedin: string;
  };
  footer: string;
}

export const content: { es: Translation; en: Translation } = {
  es: {
    nav: { about: 'Sobre Mí', skills: 'Habilidades', projects: 'Proyectos', contact: 'Contacto' },
    hero: {
      eyebrow: 'Ingeniería en Desarrollo y Gestión de Software',
      title: 'DAVID SIERRA',
      subtitle: 'Desarrollador Full-Stack Multiplataforma • Cancún, MX',
      scrollText: 'SCROLL PARA MÁS DETALLES',
      status: 'REPRODUCIENDO AHORA',
      cvEs: 'CV Español',
      cvEn: 'CV Inglés'
    },
    about: {
      eyebrow: 'SOBRE MÍ',
      title: 'Sobre mí',
      bio: 'Soy desarrollador full-stack multiplataforma con enfoque en Frontend (React 19, Next.js 16, TypeScript) y experiencia previa como practicante en Genotipo (Mayo–Agosto 2025). TSU en Desarrollo de Software (2023–2025) y actualmente cursando el último cuatrimestre (10.º) de Ingeniería en Desarrollo y Gestión de Software en la Universidad Tecnológica de Cancún. Combino arquitectura limpia, diseño intencional, APIs backend (.NET, Node.js, PHP), Unity/C# e integraciones de IA aplicada con testing y CI/CD.',
      items: [
        { icon: 'code', text: 'Experiencia en Genotipo (PHP/CodeIgniter, Tailwind, Gitflow) y proyectos en producción con Next.js, RAG/pgvector y CI/CD.' },
        { icon: 'map', text: '10.º cuatrimestre de Ingeniería en Desarrollo y Gestión de Software — UT Cancún (Candidato a Estadía Ene–Abr 2027).' },
        { icon: 'user', text: 'Certificado Cisco CCNA, Cisco JS Essentials 1 & 2 e Inglés B1 (TOEFL iBT).' }
      ]
    },
    skills: {
      eyebrow: 'HABILIDADES',
      title: 'Stack técnico',
      groups: [
        { name: 'Frontend', tags: ['React 19', 'Next.js 16', 'TypeScript', 'Tailwind v4', 'Zustand', 'TanStack Query', 'Mapbox GL'] },
        { name: 'Backend & DB', tags: ['Node.js', 'NestJS 11', 'C# / .NET 10', 'PHP', 'PostgreSQL', 'Drizzle ORM', 'Prisma'] },
        { name: 'Herramientas', tags: ['Unity', 'Python / Playwright', 'Vitest', 'GitHub Actions', 'Supabase', 'RAG / Vector DBs', 'LLM APIs'] },
      ],
    },
    projects: {
      eyebrow: 'PROYECTOS',
      title: 'Trabajo seleccionado',
      items: [
        {
          title: 'KBeca',
          badge: 'personal',
          badgeLabel: 'Proyecto Personal',
          desc: 'Plataforma de becas en México con matching GIN en PostgreSQL, ingesta con Python + Playwright + Gemini y Lighthouse 100/100.',
          tech: ['Next.js 16', 'TypeScript', 'Drizzle ORM', 'PostgreSQL', 'Python / Playwright', 'LLM APIs'],
          url: 'https://github.com/DavidSiSx/KBeca',
          links: [
            { label: 'Demo', url: 'https://kbeca.vercel.app/es' },
            { label: 'GitHub', url: 'https://github.com/DavidSiSx/KBeca' },
          ],
        },
        {
          title: 'Hexacore',
          badge: 'personal',
          badgeLabel: 'Proyecto Personal',
          desc: 'Asesor competitivo impulsado por RAG híbrido (Transformers.js + pgvector), Prisma, salidas Gemini vía SSE streaming y Vitest.',
          tech: ['Next.js 16', 'React 19', 'Prisma', 'PostgreSQL', 'RAG / Vector DBs', 'LLM APIs'],
          url: 'https://github.com/DavidSiSx/hexacore',
        },
        {
          title: 'StudyAI',
          badge: 'personal',
          badgeLabel: 'Proyecto Personal',
          desc: 'Plataforma educativa con IA bajo arquitectura FSD, TanStack Query, Zustand, Supabase, optimización LCP y CI en GitHub Actions.',
          tech: ['Next.js 16', 'TypeScript', 'Tailwind v4', 'Zustand', 'Supabase', 'GitHub Actions'],
          url: 'https://github.com/DavidSiSx/StudyAI-Frontend',
        },
        {
          title: 'EchoScrap',
          badge: 'team',
          badgeLabel: 'Proyecto en Equipo',
          desc: 'Roguelite 2.5D en Unity 6 y C# (325+ commits en equipo con Gitflow/PRs) acompañado de portal PWA offline para Demo Day.',
          tech: ['Unity', 'C# / .NET 10', 'Git / GitHub'],
          url: 'https://github.com/ShiroRex/EchoScrap',
          links: [
            { label: 'itch.io', url: 'https://naked-hiro.itch.io/echoscrap' },
            { label: 'PWA', url: 'https://echoscrap-demo-day.vercel.app/#game' },
            { label: 'GitHub', url: 'https://github.com/ShiroRex/EchoScrap' },
          ],
        },
        {
          title: 'Gestor Agrícola',
          badge: 'school',
          badgeLabel: 'Proyecto Escolar',
          desc: 'Plataforma IoT agrícola con trazado geoespacial vía Mapbox GL, telemetría Chart.js, Firebase y API REST Express/JWT/MySQL.',
          tech: ['React 19', 'Mapbox GL', 'Firebase', 'Express', 'MySQL'],
          url: 'https://github.com/DavidSiSx/Front-Gestor-agricola-Terminado',
        },
      ],
    },
    contact: {
      title: '¿Hablamos?',
      description: 'Disponible para estadía profesional (Enero–Abril 2027), proyectos full-stack o desarrollo multiplataforma.',
      github: 'GitHub',
      email: 'Email',
      linkedin: 'LinkedIn',
    },
    footer: '© 2026 David Alejandro Sierra Sosa — Universidad Tecnológica de Cancún',
  },
  en: {
    nav: { about: 'About', skills: 'Skills', projects: 'Projects', contact: 'Contact' },
    hero: {
      eyebrow: 'Software Development & Management Engineering',
      title: 'DAVID SIERRA',
      subtitle: 'Multiplatform Full-Stack Dev • Cancún, MX',
      scrollText: 'SCROLL FOR CONTEXT',
      status: 'NOW PLAYING',
      cvEs: 'CV Spanish',
      cvEn: 'CV English'
    },
    about: {
      eyebrow: 'ABOUT ME',
      title: 'About me',
      bio: 'Multiplatform Full-Stack Developer with a Frontend focus (React 19, Next.js 16, TypeScript) and prior Frontend Intern experience at Genotipo (May–Aug 2025). Associate Degree in IT (2023–2025) and currently in the final (10th) term of Software Development and Management Engineering at UT Cancún. I combine clean architecture and intentional UI design with backend APIs (.NET, Node.js, PHP), Unity/C#, and applied AI pipelines backed by testing and CI/CD.',
      items: [
        { icon: 'code', text: 'Experience at Genotipo (PHP/CodeIgniter, Tailwind, Gitflow) plus production apps using Next.js, RAG/pgvector, and CI/CD.' },
        { icon: 'map', text: 'Final term (10th) in Software Development & Management Engineering — UT Cancún (Internship Candidate Jan–Apr 2027).' },
        { icon: 'user', text: 'Cisco CCNA, Cisco JS Essentials 1 & 2 certified, and English B1 (TOEFL iBT).' }
      ]
    },
    skills: {
      eyebrow: 'SKILLS',
      title: 'Tech stack',
      groups: [
        { name: 'Frontend', tags: ['React 19', 'Next.js 16', 'TypeScript', 'Tailwind v4', 'Zustand', 'TanStack Query', 'Mapbox GL'] },
        { name: 'Backend & DB', tags: ['Node.js', 'NestJS 11', 'C# / .NET 10', 'PHP', 'PostgreSQL', 'Drizzle ORM', 'Prisma'] },
        { name: 'Tooling', tags: ['Unity', 'Python / Playwright', 'Vitest', 'GitHub Actions', 'Supabase', 'RAG / Vector DBs', 'LLM APIs'] },
      ],
    },
    projects: {
      eyebrow: 'PROJECTS',
      title: 'Selected work',
      items: [
        {
          title: 'KBeca',
          badge: 'personal',
          badgeLabel: 'Personal Project',
          desc: 'Mexican scholarship matching platform with PostgreSQL GIN indexes, Python + Playwright + Gemini ingestion, and Lighthouse 100/100.',
          tech: ['Next.js 16', 'TypeScript', 'Drizzle ORM', 'PostgreSQL', 'Python / Playwright', 'LLM APIs'],
          url: 'https://github.com/DavidSiSx/KBeca',
          links: [
            { label: 'Live Demo', url: 'https://kbeca.vercel.app/es' },
            { label: 'GitHub', url: 'https://github.com/DavidSiSx/KBeca' },
          ],
        },
        {
          title: 'Hexacore',
          badge: 'personal',
          badgeLabel: 'Personal Project',
          desc: 'AI competitive tactics builder powered by hybrid RAG (Transformers.js + pgvector), Prisma, Gemini SSE streaming, and Vitest.',
          tech: ['Next.js 16', 'React 19', 'Prisma', 'PostgreSQL', 'RAG / Vector DBs', 'LLM APIs'],
          url: 'https://github.com/DavidSiSx/hexacore',
        },
        {
          title: 'StudyAI',
          badge: 'personal',
          badgeLabel: 'Personal Project',
          desc: 'AI study platform structured with Feature-Sliced Design (FSD), TanStack Query, Zustand, Supabase, LCP tuning, and GitHub Actions CI.',
          tech: ['Next.js 16', 'TypeScript', 'Tailwind v4', 'Zustand', 'Supabase', 'GitHub Actions'],
          url: 'https://github.com/DavidSiSx/StudyAI-Frontend',
        },
        {
          title: 'EchoScrap',
          badge: 'team',
          badgeLabel: 'Team Project',
          desc: '2.5D roguelite in Unity 6 & C# (325+ team commits using Gitflow/PRs) paired with an offline-capable Demo Day companion PWA.',
          tech: ['Unity', 'C# / .NET 10', 'Git / GitHub'],
          url: 'https://github.com/ShiroRex/EchoScrap',
          links: [
            { label: 'itch.io', url: 'https://naked-hiro.itch.io/echoscrap' },
            { label: 'PWA', url: 'https://echoscrap-demo-day.vercel.app/#game' },
            { label: 'GitHub', url: 'https://github.com/ShiroRex/EchoScrap' },
          ],
        },
        {
          title: 'Smart Farm',
          badge: 'school',
          badgeLabel: 'School Project',
          desc: 'Full-stack IoT dashboard featuring Mapbox GL plot routing, Chart.js telemetry, Firebase syncing, and Express/JWT/MySQL REST API.',
          tech: ['React 19', 'Mapbox GL', 'Firebase', 'Express', 'MySQL'],
          url: 'https://github.com/DavidSiSx/Front-Gestor-agricola-Terminado',
        },
      ],
    },
    contact: {
      title: "Let's Connect",
      description: 'Available for engineering internship / estadía (Jan–Apr 2027), full-stack web roles, or multiplatform development.',
      github: 'GitHub',
      email: 'Email',
      linkedin: 'LinkedIn',
    },
    footer: '© 2026 David Alejandro Sierra Sosa — Universidad Tecnológica de Cancún',
  },
};

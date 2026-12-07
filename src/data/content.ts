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
        { name: 'Frontend', tags: ['React 19', 'Next.js 16', 'TypeScript', 'Tailwind v4', 'Mapbox GL', 'Chart.js', 'Recharts'] },
        { name: 'Backend & DB', tags: ['NestJS 11', 'Node.js', 'Express', 'TypeORM', 'Prisma', 'PostgreSQL', 'MySQL'] },
        { name: 'Herramientas', tags: ['Git / GitHub', 'Firebase', 'RAG / Vector DBs', 'LLM APIs'] },
      ],
    },
    projects: {
      eyebrow: 'PROYECTOS',
      title: 'Trabajo seleccionado',
      items: [
        {
          title: 'Hexacore',
          badge: 'personal',
          badgeLabel: 'Proyecto Personal',
          desc: 'Asesor táctico de Pokémon competitivo impulsado por RAG, pgvector y Gemini structured outputs.',
          tech: ['React 19', 'PostgreSQL', 'pgvector', 'Gemini API', 'Transformers.js'],
          url: 'https://github.com/DavidSiSx/hexacore',
        },
        {
          title: 'Invitaciones XV',
          badge: 'school',
          badgeLabel: 'Proyecto Escolar',
          desc: 'Sistema modular de confirmación de asistencia y asignación de mesas con NestJS y 3 frontends independientes.',
          tech: ['NestJS', 'TypeORM', 'MySQL', 'React', 'DTOs'],
          url: 'https://github.com/DavidSiSx/Sistema-InvitacionesXV',
        },
        {
          title: 'Gestor Agrícola',
          badge: 'school',
          badgeLabel: 'Proyecto Escolar',
          desc: 'Plataforma IoT agrícola con trazado geoespacial de parcelas vía Mapbox GL y gráficas de telemetría.',
          tech: ['React', 'Mapbox GL', 'Chart.js', 'Firebase', 'Express', 'JWT'],
          url: 'https://github.com/DavidSiSx/Front-Gestor-agricola-Terminado',
        },
        {
          title: 'Zotz Barber',
          badge: 'school',
          badgeLabel: 'Proyecto Escolar',
          desc: 'Portal web de citas y geolocalización de sucursales integrado con Google Maps JavaScript API.',
          tech: ['React', 'React Router v6', 'Google Maps API', 'CSS'],
          url: 'https://github.com/DavidSiSx/Zotz-Gestion-Para-Barberia',
        },
        {
          title: 'AI Dashboard',
          badge: 'school',
          badgeLabel: 'Proyecto Escolar',
          desc: 'Panel analítico Next.js 16 para procesar y graficar el impacto académico de la IA.',
          tech: ['Next.js 16', 'PapaParse', 'Recharts', 'Tailwind v4'],
          url: 'https://github.com/DavidSiSx/DashboardImpactodeIAenAlumnos',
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
        { name: 'Frontend', tags: ['React 19', 'Next.js 16', 'TypeScript', 'Tailwind v4', 'Mapbox GL', 'Chart.js', 'Recharts'] },
        { name: 'Backend & DB', tags: ['NestJS 11', 'Node.js', 'Express', 'TypeORM', 'Prisma', 'PostgreSQL', 'MySQL'] },
        { name: 'Tooling', tags: ['Git / GitHub', 'Firebase', 'RAG / Vector DBs', 'LLM APIs'] },
      ],
    },
    projects: {
      eyebrow: 'PROJECTS',
      title: 'Selected work',
      items: [
        {
          title: 'Hexacore',
          badge: 'personal',
          badgeLabel: 'Personal Project',
          desc: 'AI-powered competitive Pokémon team builder using RAG, pgvector on PostgreSQL, and Gemini validation.',
          tech: ['React 19', 'PostgreSQL', 'pgvector', 'Gemini API', 'Transformers.js'],
          url: 'https://github.com/DavidSiSx/hexacore',
        },
        {
          title: 'Invitaciones XV',
          badge: 'school',
          badgeLabel: 'School Project',
          desc: 'Modular guest RSVP and table management platform with NestJS API and multiple React frontend apps.',
          tech: ['NestJS', 'TypeORM', 'MySQL', 'React', 'DTOs'],
          url: 'https://github.com/DavidSiSx/Sistema-InvitacionesXV',
        },
        {
          title: 'Smart Farm',
          badge: 'school',
          badgeLabel: 'School Project',
          desc: 'Full-stack IoT dashboard featuring Mapbox GL coordinates routing, Chart.js graphs, and Firebase syncing.',
          tech: ['React', 'Mapbox GL', 'Chart.js', 'Firebase', 'Express', 'JWT'],
          url: 'https://github.com/DavidSiSx/Front-Gestor-agricola-Terminado',
        },
        {
          title: 'Zotz Barber',
          badge: 'school',
          badgeLabel: 'School Project',
          desc: 'Barbershop appointment scheduler and dynamic branch locator integrated with Google Maps JavaScript API.',
          tech: ['React', 'React Router v6', 'Google Maps API', 'CSS'],
          url: 'https://github.com/DavidSiSx/Zotz-Gestion-Para-Barberia',
        },
        {
          title: 'AI Dashboard',
          badge: 'school',
          badgeLabel: 'School Project',
          desc: 'Next.js 16 analytics client parsing CSV datasets locally and outputting interactive Recharts.',
          tech: ['Next.js 16', 'PapaParse', 'Recharts', 'Tailwind v4'],
          url: 'https://github.com/DavidSiSx/DashboardImpactodeIAenAlumnos',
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

import type { Language } from './types';

export interface ServiceItem {
  id: 'dev' | 'design' | 'qa';
  name: string;
  text: string;
  points: string[];
}

export interface ServicesCopy {
  hero: {
    label: string;
    title: string;
    titleHighlight: string;
    intro: string;
    seeServices: string;
    contact: string;
  };
  services: {
    badge: string;
    title: string;
    subtitle: string;
    items: ServiceItem[];
  };
  process: {
    badge: string;
    title: string;
    steps: { name: string; text: string }[];
  };
  who: {
    badge: string;
    title: string;
    items: string[];
  };
  closing: {
    title: string;
    text: string;
    contact: string;
  };
  mailSubject: string;
}

export const services: Record<Language, ServicesCopy> = {
  es: {
    hero: {
      label: 'SERVICIOS · CONSULTORÍA',
      title: 'Consultoría en videojuegos, ',
      titleHighlight: 'de un estudio que hace juegos.',
      intro:
        "En It's Me Games ayudamos a equipos y proyectos a resolver problemas de desarrollo, diseño y calidad, con lo que aprendemos produciendo The Kernel Keeper.",
      seeServices: 'Ver servicios',
      contact: 'Contactar al estudio',
    },
    services: {
      badge: 'Servicios',
      title: 'En qué te ayudamos',
      subtitle: 'Asesoría a medida de tu proyecto, en tres áreas.',
      items: [
        {
          id: 'dev',
          name: 'Desarrollo de videojuegos',
          text: 'Asesoría técnica para que tu proyecto crezca sin trabarse.',
          points: [
            'Arquitectura y organización de proyectos en Unity y C#',
            'Rendimiento y optimización',
            'Herramientas de editor y flujo de trabajo con Git',
          ],
        },
        {
          id: 'design',
          name: 'Game design',
          text: 'Diseño y revisión de lo que hace que tu juego se sienta bien.',
          points: [
            'Mecánicas, progresión y loops de juego',
            'Economía y balance',
            'Documentos de diseño claros para todo el equipo',
          ],
        },
        {
          id: 'qa',
          name: 'QA y testing',
          text: 'Encontrar los problemas antes de que los encuentren tus jugadores.',
          points: [
            'Planes de prueba',
            'Sesiones de playtesting',
            'Reportes de bugs ordenados y reproducibles',
          ],
        },
      ],
    },
    process: {
      badge: 'Cómo trabajamos',
      title: 'Cómo trabajamos',
      steps: [
        {
          name: 'Charla inicial',
          text: 'Nos contás tu proyecto y qué necesitás.',
        },
        {
          name: 'Propuesta',
          text: 'Definimos juntos el alcance, los tiempos y el presupuesto.',
        },
        {
          name: 'Trabajo y seguimiento',
          text: 'Avanzamos con entregas y reuniones de seguimiento.',
        },
      ],
    },
    who: {
      badge: 'Para quién',
      title: 'Para quién es',
      items: [
        'Estudios indie y equipos chicos',
        'Equipos de estudiantes con un proyecto de juego',
        'Empresas e instituciones que quieren hacer un juego',
      ],
    },
    closing: {
      title: '¿Tenés un proyecto?',
      text: 'Contanos qué estás haciendo y vemos cómo te podemos ayudar.',
      contact: 'Escribinos',
    },
    mailSubject: 'Consultoría',
  },
  en: {
    hero: {
      label: 'SERVICES · CONSULTING',
      title: 'Game development consulting, ',
      titleHighlight: 'from a studio that makes games.',
      intro:
        "At It's Me Games we help teams and projects solve development, design and quality problems, drawing on what we learn producing The Kernel Keeper.",
      seeServices: 'See services',
      contact: 'Contact the studio',
    },
    services: {
      badge: 'Services',
      title: 'How we can help',
      subtitle: 'Advice tailored to your project, in three areas.',
      items: [
        {
          id: 'dev',
          name: 'Game development',
          text: 'Technical advice so your project can grow without getting stuck.',
          points: [
            'Unity and C# project architecture and structure',
            'Performance and optimization',
            'Editor tools and Git workflow',
          ],
        },
        {
          id: 'design',
          name: 'Game design',
          text: 'Designing and reviewing what makes your game feel good.',
          points: [
            'Mechanics, progression and gameplay loops',
            'Economy and balancing',
            'Clear design documents for the whole team',
          ],
        },
        {
          id: 'qa',
          name: 'QA and testing',
          text: 'Finding the problems before your players do.',
          points: ['Test plans', 'Playtesting sessions', 'Organized, reproducible bug reports'],
        },
      ],
    },
    process: {
      badge: 'How we work',
      title: 'How we work',
      steps: [
        {
          name: 'First call',
          text: 'You tell us about your project and what you need.',
        },
        {
          name: 'Proposal',
          text: 'We agree on scope, timeline and budget together.',
        },
        {
          name: 'Work and follow-up',
          text: 'We move forward with deliverables and check-in meetings.',
        },
      ],
    },
    who: {
      badge: "Who it's for",
      title: "Who it's for",
      items: [
        'Indie studios and small teams',
        'Student teams with a game project',
        'Companies and institutions that want to make a game',
      ],
    },
    closing: {
      title: 'Have a project?',
      text: "Tell us what you're working on and we'll see how we can help.",
      contact: 'Get in touch',
    },
    mailSubject: 'Consulting',
  },
  pt: {
    hero: {
      label: 'SERVIÇOS · CONSULTORIA',
      title: 'Consultoria em games, ',
      titleHighlight: 'de um estúdio que faz jogos.',
      intro:
        "Na It's Me Games ajudamos equipes e projetos a resolver problemas de desenvolvimento, design e qualidade, com o que aprendemos produzindo The Kernel Keeper.",
      seeServices: 'Ver serviços',
      contact: 'Falar com o estúdio',
    },
    services: {
      badge: 'Serviços',
      title: 'Como podemos ajudar',
      subtitle: 'Assessoria sob medida para o seu projeto, em três áreas.',
      items: [
        {
          id: 'dev',
          name: 'Desenvolvimento de jogos',
          text: 'Assessoria técnica para o seu projeto crescer sem travar.',
          points: [
            'Arquitetura e organização de projetos em Unity e C#',
            'Desempenho e otimização',
            'Ferramentas de editor e fluxo de trabalho com Git',
          ],
        },
        {
          id: 'design',
          name: 'Game design',
          text: 'Design e revisão do que faz o seu jogo ser bom de jogar.',
          points: [
            'Mecânicas, progressão e loops de jogo',
            'Economia e balanceamento',
            'Documentos de design claros para toda a equipe',
          ],
        },
        {
          id: 'qa',
          name: 'QA e testes',
          text: 'Encontrar os problemas antes dos seus jogadores.',
          points: [
            'Planos de teste',
            'Sessões de playtesting',
            'Relatórios de bugs organizados e reproduzíveis',
          ],
        },
      ],
    },
    process: {
      badge: 'Como trabalhamos',
      title: 'Como trabalhamos',
      steps: [
        {
          name: 'Conversa inicial',
          text: 'Você conta sobre o seu projeto e o que precisa.',
        },
        {
          name: 'Proposta',
          text: 'Definimos juntos o escopo, os prazos e o orçamento.',
        },
        {
          name: 'Trabalho e acompanhamento',
          text: 'Avançamos com entregas e reuniões de acompanhamento.',
        },
      ],
    },
    who: {
      badge: 'Para quem',
      title: 'Para quem é',
      items: [
        'Estúdios indie e equipes pequenas',
        'Equipes de estudantes com um projeto de jogo',
        'Empresas e instituições que querem fazer um jogo',
      ],
    },
    closing: {
      title: 'Tem um projeto?',
      text: 'Conte o que você está fazendo e vemos como podemos ajudar.',
      contact: 'Fale com a gente',
    },
    mailSubject: 'Consultoria',
  },
};

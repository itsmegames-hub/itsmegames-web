export interface TeamMember {
  name: string;
  fullName: string;
  role: string;
  emoji: string;
  image: string;
  description: string;
}

export const teamMembers: TeamMember[] = [
  {
    name: 'Brunito',
    fullName: 'Bruno Aresu Barella',
    role: 'Producción general',
    emoji: '🎮',
    image: '/team/brunito.png',
    description:
      'Producción general, dirección creativa, game design, economía, personajes y narrativa.',
  },
  {
    name: 'Maxi',
    fullName: 'Máxima Gentili',
    role: 'Estrategia comercial',
    emoji: '📣',
    image: '/team/maxi.png',
    description: 'Estrategia comercial, marketing y prensa.',
  },
  {
    name: 'Lucas',
    fullName: 'Lucas Segovia',
    role: 'Dirección de arte',
    emoji: '🖌️',
    image: '/team/lucas.png',
    description:
      'Dirección de arte, modelado 3D, animación, shading e iluminación y arte promocional.',
  },
  {
    name: 'Nico',
    fullName: 'Nicolás Bugedo',
    role: 'Diseño de sonido',
    emoji: '🎧',
    image: '/team/nico.jpg',
    description: 'Diseño de sonido, audio diegético y banda sonora original.',
  },
  {
    name: 'Azul',
    fullName: 'Azul Talavera',
    role: 'QA lead',
    emoji: '🎨',
    image: '/team/azul.png',
    description: 'QA lead, diseño de interfaces (UI/UX diegética) y desarrollo web.',
  },
  {
    name: 'Fran',
    fullName: 'Francisco Merlini',
    role: 'QA y tester',
    emoji: '🐞',
    image: '/team/fran.jpg',
    description: 'QA y tester.',
  },
  {
    name: 'Valen',
    fullName: 'Valentino Bongiorno',
    role: 'Tech lead',
    emoji: '💻',
    image: '/team/valen.png',
    description: 'Tech lead, programación C# (Unity URP), level design y gameplay.',
  },
];

/**
 * Última build de The Kernel Keeper: carpeta de Drive restringida, quien entra pide acceso.
 */
export const KERNEL_KEEPER_PROTOTYPE_URL =
  'https://drive.google.com/drive/folders/14Fm1npdUZdo2C7b1XmIhL-WTKts_m5Ai?usp=drive_link';

export interface Game {
  id: number;
  title: string;
  status: string;
  stage: string;
  tagline: string;
  hook: string;
  color: string;
  tags: string[];
  url: string;
  prototypeUrl?: string;
}

export const games: Game[] = [
  {
    id: 1,
    title: 'THE KERNEL KEEPER',
    status: 'EN DESARROLLO',
    stage: 'Capítulo 1 jugable',
    tagline: 'El sistema está podrido. Vos sos la purga.',
    hook: 'Un roguelite twin-stick táctico contra un virus que vuelve en cada época de la computadora. Empieza en 1995.',
    color: 'from-cyan-500 to-blue-600',
    tags: ['Roguelite', 'TwinStick', 'TechHorror'],
    url: '/kernelkeepergame',
    prototypeUrl: KERNEL_KEEPER_PROTOTYPE_URL,
  },
];

import type { Metadata } from 'next';
import { Atkinson_Hyperlegible, IBM_Plex_Mono } from 'next/font/google';
import KernelKeeperLanding from '@/app/kernelkeepergame/_components/KernelKeeperLanding';

const plexMono = IBM_Plex_Mono({
  weight: ['400', '600'],
  subsets: ['latin'],
  variable: '--kk-plex',
});

// Alternativa legible: solo se descarga si alguien la activa
const legible = Atkinson_Hyperlegible({
  weight: ['400', '700'],
  subsets: ['latin'],
  variable: '--kk-legible',
  preload: false,
});

const META = {
  en: {
    title: "The Kernel Keeper | It's Me Games",
    description:
      'The system is rotten. You are the purge. A tactical twin-stick roguelite against an infection that returns in every era of the PC. Play the latest build.',
    locale: 'en_US',
  },
  es: {
    title: "The Kernel Keeper | It's Me Games",
    description:
      'El sistema está podrido. Vos sos la purga. Un roguelite twin-stick táctico contra una infección que vuelve en cada época de la computadora. Jugá la última build.',
    locale: 'es_AR',
  },
  pt: {
    title: "The Kernel Keeper | It's Me Games",
    description:
      'O sistema está podre. Você é o expurgo. Um roguelite twin-stick tático contra uma infecção que volta em cada época do computador. Jogue a última build.',
    locale: 'pt_BR',
  },
};

// El sitio no tiene rutas por idioma: /kernelkeepergame?lang=es da la versión en español
// para buscadores y previsualizaciones en redes.
export async function generateMetadata({
  searchParams,
}: {
  searchParams: Promise<{ lang?: string }>;
}): Promise<Metadata> {
  const { lang } = await searchParams;
  const locale = lang === 'es' || lang === 'pt' ? lang : 'en';
  const meta = META[locale];
  const path = locale === 'en' ? '/kernelkeepergame' : `/kernelkeepergame?lang=${locale}`;

  return {
    title: meta.title,
    description: meta.description,
    alternates: {
      canonical: path,
      languages: {
        en: '/kernelkeepergame',
        es: '/kernelkeepergame?lang=es',
        pt: '/kernelkeepergame?lang=pt',
      },
    },
    openGraph: {
      type: 'website',
      siteName: "It's Me Games",
      title: meta.title,
      description: meta.description,
      locale: meta.locale,
      url: path,
    },
    twitter: {
      card: 'summary_large_image',
      title: meta.title,
      description: meta.description,
    },
  };
}

export default function KernelKeeperGamePage() {
  return <KernelKeeperLanding fontClassName={`${plexMono.variable} ${legible.variable}`} />;
}

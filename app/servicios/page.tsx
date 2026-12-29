import type { Metadata } from 'next';
import ServicesLanding from '@/app/servicios/_components/ServicesLanding';

const META = {
  en: {
    title: "Game Development Consulting | It's Me Games",
    description:
      'Consulting from an indie game studio in Córdoba, Argentina: game development in Unity and C#, game design, and QA and testing.',
    locale: 'en_US',
  },
  es: {
    title: "Consultoría en videojuegos | It's Me Games",
    description:
      'Consultoría de un estudio indie de Córdoba, Argentina: desarrollo de videojuegos en Unity y C#, game design, y QA y testing.',
    locale: 'es_AR',
  },
  pt: {
    title: "Consultoria em games | It's Me Games",
    description:
      'Consultoria de um estúdio indie de Córdoba, Argentina: desenvolvimento de jogos em Unity e C#, game design, e QA e testes.',
    locale: 'pt_BR',
  },
};

// Igual que /kernelkeepergame: /servicios?lang=es da la versión en español
export async function generateMetadata({
  searchParams,
}: {
  searchParams: Promise<{ lang?: string }>;
}): Promise<Metadata> {
  const { lang } = await searchParams;
  const locale = lang === 'es' || lang === 'pt' ? lang : 'en';
  const meta = META[locale];
  const path = locale === 'en' ? '/servicios' : `/servicios?lang=${locale}`;

  return {
    title: meta.title,
    description: meta.description,
    alternates: {
      canonical: path,
      languages: {
        en: '/servicios',
        es: '/servicios?lang=es',
        pt: '/servicios?lang=pt',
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

export default function ServiciosPage() {
  return <ServicesLanding />;
}

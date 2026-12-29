'use client';

import Image from 'next/image';
import { ArrowDown, Bug, CheckCircle2, Code2, Mail, Puzzle } from 'lucide-react';
import { motion } from 'motion/react';
import Footer from '@/app/components/Footer';
import Navbar from '@/app/components/Navbar';
import { services, type ServiceItem } from '@/lib/i18n/services';
import { useLanguage } from '@/lib/i18n/LanguageContext';
import logoPerro from '@/public/brand/logo-perro.png';

// Contacto general del estudio (el mismo que ya figura en el sitio)
const STUDIO_CONTACT = 'bruno.aresubarella@itsmegames.com';

const ICONS: Record<ServiceItem['id'], typeof Code2> = {
  dev: Code2,
  design: Puzzle,
  qa: Bug,
};

const reveal = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-60px' },
  transition: { duration: 0.5 },
};

function SectionTitle({
  badge,
  title,
  subtitle,
}: {
  badge: string;
  title: string;
  subtitle?: string;
}) {
  return (
    <motion.div {...reveal} className="text-center mb-10 md:mb-12">
      <div className="inline-block px-3 py-1 rounded-full border border-brand-green/20 bg-brand-green/10 mb-4">
        <span className="text-[10px] text-brand-green font-fredoka font-semibold uppercase tracking-wider">
          {badge}
        </span>
      </div>
      <h2 className="text-3xl md:text-5xl font-fredoka font-black text-brand-dark tracking-normal uppercase">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-3 text-gray-600 font-satoshi text-sm md:text-base max-w-2xl mx-auto">
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}

export default function ServicesLanding() {
  const { language } = useLanguage();
  const c = services[language];
  const mailto = `mailto:${STUDIO_CONTACT}?subject=${encodeURIComponent(c.mailSubject)}`;

  return (
    <div className="min-h-screen relative bg-darkbg">
      <div className="absolute inset-0 bg-[url('/grid.jpg')] bg-repeat opacity-[0.03] pointer-events-none mix-blend-overlay"></div>
      <div
        className="absolute inset-0 bg-[url('/grid.svg')] bg-center [mask-image:linear-gradient(180deg,white,rgba(255,255,255,0))]"
        style={{ opacity: 0.05, pointerEvents: 'none', backgroundSize: '30px 30px' }}
      ></div>

      <Navbar />

      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-12 md:pt-36 md:pb-20 flex flex-col space-y-20 md:space-y-28 relative z-10">
        {/* --- Hero --- */}
        <section className="flex flex-col-reverse lg:flex-row items-center gap-10 lg:gap-14">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            className="flex-1"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-brand-green/20 bg-brand-green/10 text-brand-green font-fredoka text-[11px] sm:text-xs font-semibold tracking-wider mb-6">
              <span className="w-1.5 h-1.5 rounded-full bg-brand-red animate-ping" />
              {c.hero.label}
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold font-fredoka leading-[1.08] text-brand-dark">
              {c.hero.title}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-green to-brand-tan">
                {c.hero.titleHighlight}
              </span>
            </h1>
            <p className="mt-5 text-base sm:text-lg md:text-xl text-gray-600 max-w-xl font-satoshi leading-relaxed">
              {c.hero.intro}
            </p>
            <div className="mt-8 flex flex-col sm:flex-row gap-3">
              <a
                href="#services"
                className="inline-flex justify-center items-center gap-2 py-3 px-6 rounded-full bg-brand-green text-white font-fredoka font-bold text-sm tracking-wider uppercase shadow-[0_8px_20px_-6px_rgba(24,122,52,0.5)] hover:bg-brand-green/90 hover:-translate-y-0.5 transition-all duration-300"
              >
                <ArrowDown className="w-4 h-4" />
                {c.hero.seeServices}
              </a>
              <a
                href={mailto}
                className="inline-flex justify-center items-center gap-2 py-3 px-6 rounded-full border border-brand-green/25 bg-white/70 text-brand-green font-fredoka font-bold text-sm tracking-wider uppercase hover:bg-brand-green hover:text-white transition-all duration-300"
              >
                <Mail className="w-4 h-4" />
                {c.hero.contact}
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, type: 'spring', bounce: 0.3 }}
            className="relative w-40 h-40 sm:w-52 sm:h-52 lg:w-80 lg:h-80 shrink-0"
          >
            <div className="absolute inset-0 bg-gradient-to-tr from-brand-green/15 to-brand-tan/10 rounded-full blur-[60px] -z-10" />
            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
              className="w-full h-full rounded-full bg-white/95 border border-brand-green/15 shadow-[0_8px_30px_rgba(24,122,52,0.08)] p-3"
            >
              <Image
                src={logoPerro}
                alt="It's Me Games"
                className="w-full h-full object-contain"
                priority
              />
            </motion.div>
          </motion.div>
        </section>

        {/* --- Servicios --- */}
        <section id="services" className="scroll-mt-28">
          <SectionTitle
            badge={c.services.badge}
            title={c.services.title}
            subtitle={c.services.subtitle}
          />
          <div className="grid lg:grid-cols-3 gap-6">
            {c.services.items.map((item, i) => {
              const Icon = ICONS[item.id];
              return (
                <motion.article
                  key={item.id}
                  {...reveal}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                  className="bg-white border border-brand-green/10 rounded-2xl overflow-hidden shadow-sm hover:shadow-[0_10px_30px_-10px_rgba(24,122,52,0.25)] hover:-translate-y-1 transition-all duration-300"
                >
                  <div className="h-1 bg-gradient-to-r from-brand-green to-brand-tan" />
                  <div className="p-6">
                    <div className="w-12 h-12 rounded-xl bg-brand-green/10 text-brand-green flex items-center justify-center mb-4">
                      <Icon className="w-6 h-6" />
                    </div>
                    <h3 className="font-fredoka font-bold text-xl text-brand-dark">{item.name}</h3>
                    <p className="mt-2 font-satoshi text-sm text-gray-600 leading-relaxed">
                      {item.text}
                    </p>
                    <ul className="mt-5 space-y-2.5">
                      {item.points.map((point) => (
                        <li key={point} className="flex gap-2.5 font-satoshi text-sm text-gray-700">
                          <CheckCircle2 className="w-4 h-4 shrink-0 text-brand-green mt-0.5" />
                          {point}
                        </li>
                      ))}
                    </ul>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </section>

        {/* --- Cómo trabajamos --- */}
        <section>
          <SectionTitle badge={c.process.badge} title={c.process.title} />
          <ol className="relative grid md:grid-cols-3 gap-6 md:gap-5">
            <div
              className="hidden md:block absolute top-7 left-[16%] right-[16%] h-0.5 bg-gradient-to-r from-brand-green/40 via-brand-tan/50 to-brand-green/40"
              aria-hidden="true"
            />
            {c.process.steps.map((step, i) => (
              <motion.li
                key={step.name}
                {...reveal}
                transition={{ duration: 0.5, delay: i * 0.12 }}
                className="relative flex md:flex-col items-start md:items-center gap-4 md:text-center"
              >
                <div className="relative z-10 shrink-0 w-14 h-14 rounded-full bg-brand-green text-white font-fredoka font-black text-xl flex items-center justify-center shadow-[0_6px_16px_-4px_rgba(24,122,52,0.5)] ring-4 ring-darkbg">
                  {i + 1}
                </div>
                <div>
                  <h3 className="font-fredoka font-bold text-lg text-brand-dark">{step.name}</h3>
                  <p className="mt-1 font-satoshi text-sm text-gray-600 leading-relaxed">
                    {step.text}
                  </p>
                </div>
              </motion.li>
            ))}
          </ol>
        </section>

        {/* --- Para quién --- */}
        <section>
          <SectionTitle badge={c.who.badge} title={c.who.title} />
          <div className="grid sm:grid-cols-3 gap-4 max-w-4xl mx-auto w-full">
            {c.who.items.map((item, i) => (
              <motion.div
                key={item}
                {...reveal}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                className="rounded-2xl p-[2px] bg-gradient-to-b from-brand-green/40 to-brand-tan/20"
              >
                <div className="h-full bg-white rounded-2xl px-5 py-6 text-center font-fredoka font-semibold text-brand-dark flex items-center justify-center">
                  {item}
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* --- Cierre --- */}
        <motion.section
          {...reveal}
          className="relative overflow-hidden rounded-3xl p-[2px] bg-gradient-to-r from-brand-green to-brand-tan"
        >
          <div className="relative bg-white rounded-[calc(1.5rem-2px)] px-6 py-10 md:px-12 md:py-14 flex flex-col md:flex-row items-center gap-8 text-center md:text-left">
            <div className="w-24 h-24 md:w-28 md:h-28 shrink-0 rounded-full bg-brand-light border border-brand-green/15 p-2">
              <Image
                src={logoPerro}
                alt=""
                className="w-full h-full object-contain animate-float"
              />
            </div>
            <div className="flex-1">
              <h2 className="text-3xl md:text-4xl font-fredoka font-black text-brand-dark">
                {c.closing.title}
              </h2>
              <p className="mt-2 font-satoshi text-gray-600 md:text-lg">{c.closing.text}</p>
            </div>
            <a
              href={mailto}
              className="inline-flex items-center gap-2 py-3 px-6 rounded-full bg-brand-green text-white font-fredoka font-bold text-sm tracking-wider uppercase shadow-[0_8px_20px_-6px_rgba(24,122,52,0.5)] hover:bg-brand-green/90 hover:-translate-y-0.5 transition-all duration-300 shrink-0"
            >
              <Mail className="w-4 h-4" />
              {c.closing.contact}
            </a>
          </div>
        </motion.section>
      </main>

      <Footer />
    </div>
  );
}

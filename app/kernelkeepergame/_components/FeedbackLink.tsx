'use client';

import { ArrowUpRight } from 'lucide-react';
import { Window } from '@/app/kernelkeepergame/_components/Window';
import { useLanguage } from '@/lib/i18n/LanguageContext';

export const FEEDBACK_FORM_URL =
  'https://docs.google.com/forms/d/e/1FAIpQLSclTu1hL6_NB1RUXM3MtUCmppb5Cg9V8T77PPuKwFzASAeE8Q/viewform';

export default function FeedbackLink() {
  const { t } = useLanguage();
  const copy = t.kernelKeeper.feedback;

  return (
    <Window id="feedback" title={copy.window} className="max-w-2xl w-full mx-auto">
      <h2 className="text-5xl text-[#111] mb-2">{copy.title}</h2>
      <p className="text-[#222] mb-5">{copy.prompt}</p>
      <a
        href={FEEDBACK_FORM_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="kk-bevel-btn kk-display text-xl px-5 py-2 inline-flex items-center gap-2"
      >
        {copy.cta}
        <ArrowUpRight className="w-5 h-5" aria-hidden="true" />
      </a>
    </Window>
  );
}

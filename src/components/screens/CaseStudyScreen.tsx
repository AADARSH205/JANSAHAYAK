import React from 'react';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Palette,
  Printer,
  ShieldCheck,
  XCircle,
} from 'lucide-react';
import { Language } from '../../types/app';
import { DEMO_PERSONAS } from '../../data/personas';
import { SIMPLIFY_EXAMPLES } from '../../data/glossary';
import { MEDIA_ASSETS } from '../../data/media';
import { TRANSLATIONS } from '../../i18n';
import { CivicImage } from '../BrandEmblem';
import { ListenButton } from '../ui/ListenButton';

interface CaseStudyScreenProps {
  language: Language;
  onBackToApp: () => void;
}

const DESIGN_TOKENS = [
  { name: 'Primary Forest Green', hex: '#173B35', role: 'Primary actions & trust' },
  { name: 'Secondary Green', hex: '#21865D', role: 'Active icons & success' },
  { name: 'Main Background', hex: '#F5F7F2', role: 'Calm low-glare canvas' },
  { name: 'Card Surface', hex: '#FFFFFF', role: 'Readable content cards' },
  { name: 'Accent Saffron', hex: '#F2B544', role: 'Sparing focal highlights' },
];

export const CaseStudyScreen: React.FC<CaseStudyScreenProps> = ({
  language,
  onBackToApp,
}) => {
  const t = TRANSLATIONS[language];

  return (
    <article className="max-w-4xl mx-auto space-y-7 print-only-clean">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-xs sm:text-sm font-bold text-[#21865D]">
          {t.caseStudy.kicker}
        </p>

        <div className="no-print flex flex-wrap items-center gap-2">
          <ListenButton
            text={`${t.caseStudy.title}. ${t.caseStudy.subtitle}`}
            language={language}
            listenLabel={t.accessibility.listen}
            stopLabel={t.accessibility.stopListening}
          />
          <button
            type="button"
            onClick={() => window.print()}
            className="h-10 px-4 rounded-lg border border-[#E6EBE5] bg-white hover:bg-[#F5F7F2] text-sm font-medium text-[#26343B] inline-flex items-center gap-2 cursor-pointer"
          >
            <Printer className="w-4 h-4 text-[#68777B]" strokeWidth={1.5} aria-hidden="true" />
            <span>{t.caseStudy.printBtn}</span>
          </button>
          <button
            type="button"
            onClick={onBackToApp}
            className="h-10 px-4 rounded-lg bg-[#173B35] hover:bg-[#112C27] text-white text-sm font-medium inline-flex items-center gap-2 cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
            <span>{t.caseStudy.backToApp}</span>
          </button>
        </div>
      </div>

      {/* Hero Header */}
      <header className="bg-white rounded-2xl border border-[#E6EBE5] overflow-hidden print-only-clean">
        <div className="p-6 sm:p-8 space-y-3">
          <h1 className="text-2xl sm:text-[32px] font-medium tracking-[-0.015em] text-[#26343B] leading-tight">
            {t.caseStudy.title}
          </h1>
          <p className="text-sm sm:text-base text-[#68777B] leading-relaxed">
            {t.caseStudy.subtitle}
          </p>
        </div>
        <div className="h-44 sm:h-60 border-t border-[#E6EBE5]">
          <CivicImage
            src={MEDIA_ASSETS.schemeKisanFields}
            alt="Rural India fields representing inclusive public access"
            fallbackTitle="JanSahayak"
            className="w-full h-full object-cover"
          />
        </div>
      </header>

      {/* 3 Tested Citizen Personas */}
      <section className="bg-white rounded-2xl border border-[#E6EBE5] p-6 space-y-4 print-only-clean">
        <h2 className="text-lg font-bold text-[#26343B]">
          {t.caseStudy.personaTitle}
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {DEMO_PERSONAS.map((persona) => (
            <div
              key={persona.id}
              className="rounded-xl border border-[#E6EBE5] bg-[#F5F7F2] p-4 space-y-1.5"
            >
              <span className="inline-block px-2 py-0.5 rounded bg-[#173B35] text-white text-[10px] font-bold">
                {persona.badge[language]}
              </span>
              <p className="text-sm font-bold text-[#26343B] pt-1">
                {persona.citizen.name}
              </p>
              <p className="text-xs font-semibold text-[#21865D]">
                {persona.citizen.roleLabel[language]}
              </p>
              <p className="text-xs text-[#68777B]">
                {persona.citizen.villageOrArea} · {persona.citizen.state}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Before vs After Simplify Showcase */}
      <section className="bg-white rounded-2xl border border-[#E6EBE5] p-6 space-y-4 print-only-clean">
        <h2 className="text-lg font-bold text-[#26343B]">
          {t.caseStudy.beforeAfterTitle}
        </h2>
        <div className="space-y-3">
          {SIMPLIFY_EXAMPLES.map((pair) => (
            <div
              key={pair.id}
              className="grid grid-cols-1 md:grid-cols-11 gap-2.5 items-stretch"
            >
              <div className="md:col-span-5 rounded-xl bg-red-50/70 border border-red-200 p-3.5 flex items-start gap-2">
                <XCircle className="w-4 h-4 text-red-700 shrink-0 mt-0.5" aria-hidden="true" />
                <p className="text-xs sm:text-sm text-red-950">
                  {pair.complex[language]}
                </p>
              </div>
              <div className="hidden md:flex md:col-span-1 items-center justify-center text-[#21865D]">
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </div>
              <div className="md:col-span-5 rounded-xl bg-emerald-50/70 border border-emerald-200 p-3.5 flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#21865D] shrink-0 mt-0.5" aria-hidden="true" />
                <p className="text-xs sm:text-sm font-semibold text-[#173B35]">
                  {pair.simple[language]}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Design System Palette */}
      <section className="bg-white rounded-2xl border border-[#E6EBE5] p-6 space-y-4 print-only-clean">
        <div className="flex items-center gap-2">
          <Palette className="w-5 h-5 text-[#21865D]" aria-hidden="true" />
          <h2 className="text-lg font-bold text-[#26343B]">
            {t.caseStudy.designSystemTitle}
          </h2>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
          {DESIGN_TOKENS.map((tok) => (
            <div
              key={tok.hex}
              className="rounded-xl border border-[#E6EBE5] bg-[#F5F7F2] p-3 space-y-2"
            >
              <div
                className="h-9 rounded-lg border border-black/10"
                style={{ backgroundColor: tok.hex }}
                aria-hidden="true"
              />
              <div>
                <p className="text-xs font-bold text-[#26343B]">{tok.name}</p>
                <p className="text-[11px] font-mono-tabular text-[#21865D]">
                  {tok.hex}
                </p>
                <p className="text-[11px] text-[#68777B] mt-0.5">{tok.role}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Credits */}
      <section className="rounded-xl bg-white border border-[#E6EBE5] p-5 flex items-start gap-3">
        <ShieldCheck
          className="w-5 h-5 text-[#21865D] shrink-0 mt-0.5"
          aria-hidden="true"
        />
        <div className="space-y-1">
          <p className="text-xs font-bold text-[#26343B]">
            {t.caseStudy.creditsTitle}
          </p>
          <p className="text-xs text-[#68777B] leading-relaxed">
            {t.caseStudy.creditsNote}
          </p>
        </div>
      </section>
    </article>
  );
};

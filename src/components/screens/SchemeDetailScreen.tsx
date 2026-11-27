import React, { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Clock,
  ExternalLink,
  FileText,
  HelpCircle,
  Info,
  XCircle,
} from 'lucide-react';
import {
  EligibilityProfile,
  Language,
  Scheme,
} from '../../types/app';
import { formatSchemeTitle } from '../../data/schemes';
import { TRANSLATIONS } from '../../i18n';
import { evaluateSchemeForProfile } from '../../utils/eligibilityEngine';
import { CategoryIcon } from '../ui/SchemeVisual';
import { ListenButton } from '../ui/ListenButton';

interface SchemeDetailScreenProps {
  language: Language;
  simpleMode: boolean;
  scheme: Scheme;
  wizardCompleted: boolean;
  eligibilityProfile: EligibilityProfile;
  onBackToResults: () => void;
  onOpenEligibilityWizard: () => void;
  onStartApplication: (schemeId: string) => void;
}

export const SchemeDetailScreen: React.FC<SchemeDetailScreenProps> = ({
  language,
  simpleMode,
  scheme,
  wizardCompleted,
  eligibilityProfile,
  onBackToResults,
  onOpenEligibilityWizard,
  onStartApplication,
}) => {
  const t = TRANSLATIONS[language];
  const [openAccordion, setOpenAccordion] = useState<'apply' | 'process' | 'faqs' | null>('apply');

  const evaluation = evaluateSchemeForProfile(
    scheme,
    eligibilityProfile,
    wizardCompleted
  );

  const toggleSection = (key: 'apply' | 'process' | 'faqs') => {
    setOpenAccordion((prev) => (prev === key ? null : key));
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Top Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={onBackToResults}
          className="min-h-[44px] px-4 py-2 rounded-xl border border-[#E6EBE5] bg-white hover:bg-[#F5F7F2] text-sm font-semibold text-[#26343B] inline-flex items-center gap-2 cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          <span>{t.detail.backToResults}</span>
        </button>

        <ListenButton
          text={`${scheme.title[language]}. ${
            simpleMode
              ? scheme.simpleSummary[language]
              : scheme.overview[language]
          }. ${scheme.benefits[language].join('. ')}`}
          language={language}
          listenLabel={t.accessibility.listen}
          stopLabel={t.accessibility.stopListening}
        />
      </div>

      {/* Header Card */}
      <header className="bg-white rounded-2xl border border-[#E6EBE5] p-6 sm:p-8 space-y-4">
        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-[#F5F7F2] border border-[#E6EBE5] text-xs font-bold text-[#173B35]">
            <CategoryIcon
              category={scheme.category}
              className="w-4 h-4 text-[#21865D]"
            />
            <span>{t.categories[scheme.category].title}</span>
          </span>

          <span className="px-2.5 py-1 rounded-lg bg-[#F5F7F2] text-xs font-semibold text-[#68777B]">
            {scheme.level === 'central'
              ? t.common.central
              : `${t.common.state}${
                  scheme.stateName ? ` · ${scheme.stateName[language]}` : ''
                }`}
          </span>

          {simpleMode && (
            <span className="px-2.5 py-1 rounded-lg bg-[#21865D]/10 text-[#173B35] text-xs font-bold">
              {t.detail.simplifyModeBadge}
            </span>
          )}
        </div>

        <div className="space-y-2">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-[#26343B]">
            {formatSchemeTitle(scheme, language)}
          </h1>
          <p className="text-sm font-semibold text-[#21865D]">
            {scheme.department[language]}
          </p>
        </div>

        <div className="space-y-2 pt-2">
          <h2 className="text-xs font-bold uppercase tracking-wide text-[#68777B]">
            {t.detail.overviewTitle}
          </h2>
          <p className="text-sm sm:text-base text-[#26343B] leading-relaxed">
            {simpleMode
              ? scheme.simpleSummary[language]
              : scheme.overview[language]}
          </p>
        </div>
      </header>

      {/* Prominent Eligibility Match Summary */}
      <section
        className={`rounded-2xl border p-5 sm:p-6 space-y-4 ${
          evaluation.status === 'likely_eligible'
            ? 'bg-emerald-50/70 border-emerald-200'
            : evaluation.status === 'not_eligible'
            ? 'bg-red-50/70 border-red-200'
            : 'bg-amber-50/70 border-amber-200'
        }`}
      >
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="space-y-1">
            <p className="text-xs font-bold uppercase tracking-wide text-[#173B35]">
              {t.detail.eligibilitySummaryTitle}
            </p>
            <h2 className="text-base sm:text-lg font-extrabold text-[#26343B]">
              {t.results.statusBadges[evaluation.status]}
            </h2>
          </div>

          <button
            type="button"
            onClick={onOpenEligibilityWizard}
            className="min-h-[38px] px-3.5 py-1.5 rounded-lg bg-white border border-[#E6EBE5] text-xs font-bold text-[#173B35] hover:bg-[#F5F7F2] cursor-pointer"
          >
            {wizardCompleted
              ? t.results.editAnswersBtn
              : t.results.personalizeBannerBtn}
          </button>
        </div>

        <p className="text-sm text-[#26343B] leading-relaxed">
          {evaluation.summary[language]}
        </p>

        {evaluation.reasons.length > 0 && (
          <ul className="bg-white rounded-xl border border-[#E6EBE5] divide-y divide-[#E6EBE5] px-4">
            {evaluation.reasons.map((r, i) => (
              <li
                key={i}
                className="py-2.5 flex items-start gap-2.5 text-xs sm:text-sm text-[#26343B]"
              >
                {r.met === true ? (
                  <CheckCircle2
                    className="w-4 h-4 text-[#21865D] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                ) : r.met === false ? (
                  <XCircle
                    className="w-4 h-4 text-red-700 shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                ) : (
                  <HelpCircle
                    className="w-4 h-4 text-amber-700 shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                )}
                <span>{r.text[language]}</span>
              </li>
            ))}
          </ul>
        )}
      </section>

      {/* Who Can Apply & Main Benefits & Requirements */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <section className="bg-white rounded-2xl border border-[#E6EBE5] p-5 sm:p-6 space-y-3">
          <h2 className="text-base font-bold text-[#26343B]">
            {t.detail.benefitsTitle}
          </h2>
          <ul className="space-y-2.5">
            {scheme.benefits[language].map((b) => (
              <li
                key={b}
                className="flex items-start gap-2.5 text-sm text-[#26343B] leading-relaxed"
              >
                <CheckCircle2
                  className="w-4 h-4 text-[#21865D] shrink-0 mt-1"
                  aria-hidden="true"
                />
                <span>{b}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="bg-white rounded-2xl border border-[#E6EBE5] p-5 sm:p-6 space-y-3">
          <h2 className="text-base font-bold text-[#26343B]">
            {t.detail.requirementsTitle}
          </h2>
          <p className="text-xs text-[#68777B] leading-relaxed">
            {scheme.whoCanApply[language]}
          </p>
          <ul className="space-y-2 pt-1">
            {scheme.eligibilityConditions[language].map((req) => (
              <li
                key={req}
                className="flex items-start gap-2 text-sm text-[#26343B]"
              >
                <Info
                  className="w-4 h-4 text-[#173B35] shrink-0 mt-1"
                  aria-hidden="true"
                />
                <span>{req}</span>
              </li>
            ))}
          </ul>
        </section>
      </div>

      {/* Required Documents */}
      <section className="bg-white rounded-2xl border border-[#E6EBE5] p-5 sm:p-6 space-y-4">
        <h2 className="text-base font-bold text-[#26343B]">
          {t.detail.requiredDocsTitle}
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {scheme.requiredDocs.map((docId) => {
            const docMeta = t.documents.docs[docId];
            return (
              <div
                key={docId}
                className="rounded-xl border border-[#E6EBE5] bg-[#F5F7F2] p-3.5 flex items-start gap-3"
              >
                <FileText
                  className="w-4 h-4 text-[#21865D] shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <div className="space-y-0.5">
                  <p className="text-sm font-bold text-[#26343B]">
                    {docMeta.name}
                  </p>
                  <p className="text-xs text-[#68777B] leading-snug">
                    {docMeta.whyNeeded}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Expandable Accordions: How to Apply, Process, FAQs */}
      <section className="space-y-3">
        {/* How to Apply */}
        <div className="bg-white rounded-2xl border border-[#E6EBE5] overflow-hidden">
          <button
            type="button"
            onClick={() => toggleSection('apply')}
            aria-expanded={openAccordion === 'apply'}
            className="w-full px-5 py-4 text-left flex items-center justify-between gap-3 font-bold text-[#26343B] cursor-pointer"
          >
            <span>{t.detail.howToApplyTitle}</span>
            {openAccordion === 'apply' ? (
              <ChevronUp className="w-4 h-4 text-[#68777B]" />
            ) : (
              <ChevronDown className="w-4 h-4 text-[#68777B]" />
            )}
          </button>
          {openAccordion === 'apply' && (
            <ol className="px-5 pb-5 space-y-2.5 border-t border-[#E6EBE5] pt-4 text-sm text-[#26343B]">
              {scheme.howToApply[language].map((stepText, idx) => (
                <li key={stepText} className="flex items-start gap-3">
                  <span className="w-6 h-6 rounded-full bg-[#173B35] text-white text-xs font-bold flex items-center justify-center shrink-0 tabular-nums">
                    {idx + 1}
                  </span>
                  <span className="leading-relaxed">{stepText}</span>
                </li>
              ))}
            </ol>
          )}
        </div>

        {/* Application Process */}
        <div className="bg-white rounded-2xl border border-[#E6EBE5] overflow-hidden">
          <button
            type="button"
            onClick={() => toggleSection('process')}
            aria-expanded={openAccordion === 'process'}
            className="w-full px-5 py-4 text-left flex items-center justify-between gap-3 font-bold text-[#26343B] cursor-pointer"
          >
            <span>{t.detail.applicationProcessTitle}</span>
            {openAccordion === 'process' ? (
              <ChevronUp className="w-4 h-4 text-[#68777B]" />
            ) : (
              <ChevronDown className="w-4 h-4 text-[#68777B]" />
            )}
          </button>
          {openAccordion === 'process' && (
            <ol className="px-5 pb-5 space-y-2.5 border-t border-[#E6EBE5] pt-4 text-sm text-[#26343B]">
              {scheme.applicationProcess[language].map((stepText, idx) => (
                <li key={stepText} className="flex items-start gap-3">
                  <span className="w-6 h-6 rounded-full bg-[#21865D] text-white text-xs font-bold flex items-center justify-center shrink-0 tabular-nums">
                    {idx + 1}
                  </span>
                  <span className="leading-relaxed">{stepText}</span>
                </li>
              ))}
            </ol>
          )}
        </div>

        {/* Common Questions */}
        <div className="bg-white rounded-2xl border border-[#E6EBE5] overflow-hidden">
          <button
            type="button"
            onClick={() => toggleSection('faqs')}
            aria-expanded={openAccordion === 'faqs'}
            className="w-full px-5 py-4 text-left flex items-center justify-between gap-3 font-bold text-[#26343B] cursor-pointer"
          >
            <span>{t.detail.faqsTitle}</span>
            {openAccordion === 'faqs' ? (
              <ChevronUp className="w-4 h-4 text-[#68777B]" />
            ) : (
              <ChevronDown className="w-4 h-4 text-[#68777B]" />
            )}
          </button>
          {openAccordion === 'faqs' && (
            <div className="px-5 pb-5 space-y-3 border-t border-[#E6EBE5] pt-4">
              {scheme.faqs.map((faq) => (
                <div
                  key={faq.q.en}
                  className="rounded-xl bg-[#F5F7F2] border border-[#E6EBE5] p-3.5 space-y-1"
                >
                  <p className="text-sm font-bold text-[#26343B]">
                    {faq.q[language]}
                  </p>
                  <p className="text-xs sm:text-sm text-[#68777B] leading-relaxed">
                    {faq.a[language]}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Official Source & Metadata */}
      <section className="bg-white rounded-2xl border border-[#E6EBE5] p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1 text-xs sm:text-sm">
          <p className="font-bold text-[#26343B]">
            {t.detail.officialSourceTitle}
          </p>
          <div className="flex flex-wrap items-center gap-3 text-xs text-[#68777B]">
            <span>
              {t.detail.lastCheckedLabel}: {scheme.lastChecked}
            </span>
            <span aria-hidden="true">·</span>
            <span className="inline-flex items-center gap-1">
              <Clock className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{scheme.estimatedTimeline[language]}</span>
            </span>
          </div>
          {scheme.isIllustrativeDemo && (
            <p className="text-xs font-medium text-amber-800 pt-0.5">
              {t.common.illustrativeNote}
            </p>
          )}
        </div>

        <a
          href={scheme.officialSourceUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="min-h-[44px] px-4 py-2.5 rounded-xl border border-[#E6EBE5] bg-[#F5F7F2] hover:bg-[#E6EBE5] text-xs sm:text-sm font-bold text-[#173B35] inline-flex items-center justify-center gap-2 shrink-0"
        >
          <span>{t.detail.visitOfficialSite}</span>
          <ExternalLink className="w-4 h-4" aria-hidden="true" />
        </a>
      </section>

      {/* Bottom Sticky-Style Primary CTA */}
      <div className="bg-[#173B35] text-white rounded-2xl p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <p className="text-base font-bold">{formatSchemeTitle(scheme, language)}</p>
          <p className="text-xs text-white/80 mt-0.5">
            {t.meta.independentNotice}
          </p>
        </div>
        <button
          type="button"
          onClick={() => onStartApplication(scheme.id)}
          className="min-h-[50px] px-6 py-3 rounded-xl bg-[#F2B544] hover:bg-[#E5A736] text-[#173B35] font-extrabold text-sm sm:text-base inline-flex items-center justify-center gap-2 cursor-pointer shrink-0"
        >
          <span>{t.detail.startYourAppCta}</span>
          <ArrowRight className="w-4 h-4" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
};

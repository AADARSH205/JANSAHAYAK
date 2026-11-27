import React, { useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  ClipboardCheck,
  Clock,
  Compass,
  Lock,
  Search,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import {
  ApplicationEntry,
  Language,
  SchemeCategory,
  ScreenId,
} from '../../types/app';
import { SCHEMES } from '../../data/schemes';
import { MEDIA_ASSETS } from '../../data/media';
import { TRANSLATIONS } from '../../i18n';
import { CivicImage } from '../BrandEmblem';
import { CategoryIcon } from '../ui/SchemeVisual';
import { ListenButton } from '../ui/ListenButton';

interface HomeScreenProps {
  language: Language;
  wizardStep: number;
  wizardCompleted: boolean;
  hasOccupation: boolean;
  selectedSchemeId: string;
  docsReadyCount: number;
  requiredDocsCount: number;
  applications: ApplicationEntry[];
  onSearchSchemes: (query: string) => void;
  onSelectCategory: (cat: SchemeCategory) => void;
  onStartEligibility: () => void;
  onNavigate: (screen: ScreenId) => void;
}

const CATEGORY_LIST: SchemeCategory[] = [
  'education',
  'agriculture',
  'women_child',
  'health',
  'employment',
  'housing',
  'pension',
  'business',
];

export const HomeScreen: React.FC<HomeScreenProps> = ({
  language,
  wizardStep,
  wizardCompleted,
  hasOccupation,
  selectedSchemeId,
  docsReadyCount,
  requiredDocsCount,
  applications,
  onSearchSchemes,
  onSelectCategory,
  onStartEligibility,
  onNavigate,
}) => {
  const t = TRANSLATIONS[language];
  const [localSearch, setLocalSearch] = useState('');

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSearchSchemes(localSearch);
  };

  const selectedScheme =
    SCHEMES.find((s) => s.id === selectedSchemeId) || SCHEMES[0];

  const hasProgress = hasOccupation || docsReadyCount > 0 || wizardCompleted;
  const latestApp = applications[0] || null;
  const latestAppScheme = latestApp
    ? SCHEMES.find((s) => s.id === latestApp.schemeId) || SCHEMES[0]
    : null;

  return (
    <div className="space-y-8 md:space-y-10">
      {/* Hero Card */}
      <section className="bg-white rounded-2xl border border-[#E6EBE5] p-5 sm:p-8 lg:p-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-5">
            {/* Core Multilingual Message Pill + Listen Button */}
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[#F5F7F2] border border-[#E6EBE5]">
                <span
                  className="w-2 h-2 rounded-full bg-[#F2B544] shrink-0"
                  aria-hidden="true"
                />
                <span className="text-xs font-bold text-[#173B35]">
                  {t.home.coreMessage}
                </span>
              </div>

              <ListenButton
                text={`${t.home.heroHeading}. ${t.home.heroSupporting}`}
                language={language}
                listenLabel={t.accessibility.listen}
                stopLabel={t.accessibility.stopListening}
              />
            </div>

            <div className="space-y-3">
              <h1 className="text-2xl sm:text-4xl font-extrabold text-[#26343B] tracking-tight leading-[1.18]">
                {t.home.heroHeading}
              </h1>
              <p className="text-sm sm:text-base text-[#68777B] leading-relaxed max-w-2xl">
                {t.home.heroSupporting}
              </p>
              <p className="text-xs text-[#21865D] font-semibold">
                {t.home.bilingualRibbonHi} · {t.home.bilingualRibbonMr}
              </p>
            </div>

            {/* Clean Search Field */}
            <form
              onSubmit={handleSearchSubmit}
              className="flex flex-col sm:flex-row gap-2.5 pt-1"
            >
              <div className="relative flex-1">
                <Search
                  className="w-4 h-4 text-[#68777B] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                  aria-hidden="true"
                />
                <input
                  type="search"
                  value={localSearch}
                  onChange={(e) => setLocalSearch(e.target.value)}
                  placeholder={t.home.searchPlaceholder}
                  aria-label={t.home.searchPlaceholder}
                  className="w-full min-h-[48px] pl-10 pr-4 py-2.5 rounded-xl border border-[#E6EBE5] bg-[#F5F7F2] text-sm text-[#26343B] placeholder:text-[#68777B]"
                />
              </div>
              <button
                type="submit"
                className="min-h-[48px] px-5 py-2.5 rounded-xl bg-[#21865D] hover:bg-[#1A6E4C] text-white text-sm font-semibold transition-colors cursor-pointer shrink-0"
              >
                {t.home.searchButton}
              </button>
            </form>

            {/* Primary & Secondary CTAs */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-1">
              <button
                type="button"
                onClick={onStartEligibility}
                className="min-h-[50px] px-6 py-3 rounded-xl bg-[#173B35] hover:bg-[#112C27] text-white font-semibold text-sm sm:text-base inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
              >
                <span>{t.home.primaryCta}</span>
                <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={() => onSearchSchemes('')}
                className="min-h-[50px] px-6 py-3 rounded-xl border border-[#E6EBE5] bg-white hover:bg-[#F5F7F2] text-[#26343B] font-semibold text-sm sm:text-base inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
              >
                <Compass className="w-4 h-4 text-[#21865D] shrink-0" aria-hidden="true" />
                <span>{t.home.secondaryCta}</span>
              </button>
            </div>
          </div>

          {/* Right: Clean Citizen Illustration Card */}
          <div className="lg:col-span-5">
            <div className="rounded-2xl overflow-hidden border border-[#E6EBE5] bg-[#173B35]">
              <div className="aspect-[4/3] overflow-hidden">
                <CivicImage
                  src={MEDIA_ASSETS.citizenMobile}
                  alt="Indian citizens accessing schemes in their own language"
                  fallbackTitle="JanSahayak"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-4 bg-[#173B35] text-white flex items-center gap-3 border-t border-white/10">
                <img
                  src={MEDIA_ASSETS.heroFarmerDigital}
                  alt="Citizen smiling with smartphone"
                  className="w-10 h-10 rounded-lg object-cover object-top border border-white/20 shrink-0"
                />
                <div className="min-w-0">
                  <p className="text-xs font-bold text-[#F2B544] truncate">
                    {t.meta.tagline}
                  </p>
                  <p className="text-[11px] text-white/80 truncate">
                    English · हिंदी · मराठी
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Dashboard Trio: Quick Eligibility, Continue Application, Application Summary */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Quick Eligibility Access */}
        <div className="bg-white rounded-2xl border border-[#E6EBE5] p-5 flex flex-col justify-between gap-4">
          <div className="space-y-2">
            <div className="w-10 h-10 rounded-xl bg-[#F5F7F2] border border-[#E6EBE5] text-[#21865D] flex items-center justify-center">
              <Sparkles className="w-5 h-5" aria-hidden="true" />
            </div>
            <h2 className="text-base font-bold text-[#26343B]">
              {t.home.quickEligibilityTitle}
            </h2>
            <p className="text-xs sm:text-sm text-[#68777B] leading-relaxed">
              {t.home.quickEligibilityDesc}
            </p>
          </div>
          <button
            type="button"
            onClick={onStartEligibility}
            className="min-h-[44px] px-4 py-2 rounded-xl bg-[#F5F7F2] hover:bg-[#E6EBE5] text-[#173B35] text-xs sm:text-sm font-bold inline-flex items-center justify-between gap-2 transition-colors cursor-pointer"
          >
            <span>{t.home.quickEligibilityBtn}</span>
            <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
          </button>
        </div>

        {/* Continue Application */}
        <div className="bg-white rounded-2xl border border-[#E6EBE5] p-5 flex flex-col justify-between gap-4">
          <div className="space-y-2">
            <div className="w-10 h-10 rounded-xl bg-[#F5F7F2] border border-[#E6EBE5] text-[#173B35] flex items-center justify-center">
              <ClipboardCheck className="w-5 h-5" aria-hidden="true" />
            </div>
            <h2 className="text-base font-bold text-[#26343B]">
              {t.home.continueTitle}
            </h2>
            <p className="text-xs sm:text-sm text-[#68777B] leading-relaxed">
              {docsReadyCount > 0
                ? `${selectedScheme.title[language]} — ${t.home.continueDocsDesc
                    .replace('{count}', String(docsReadyCount))
                    .replace('{total}', String(requiredDocsCount))}`
                : hasOccupation && !wizardCompleted
                ? t.home.continueWizardDesc.replace(
                    '{step}',
                    String(Math.min(4, wizardStep + 1))
                  )
                : hasProgress
                ? `${selectedScheme.title[language]} — ${t.home.continueSchemeDesc}`
                : t.home.continueSchemeDesc}
            </p>
          </div>
          <button
            type="button"
            onClick={() =>
              onNavigate(
                docsReadyCount > 0
                  ? 'documents'
                  : wizardCompleted
                  ? 'schemes'
                  : hasOccupation
                  ? 'eligibility'
                  : 'documents'
              )
            }
            className="min-h-[44px] px-4 py-2 rounded-xl bg-[#F5F7F2] hover:bg-[#E6EBE5] text-[#173B35] text-xs sm:text-sm font-bold inline-flex items-center justify-between gap-2 transition-colors cursor-pointer"
          >
            <span>{t.home.resumeBtn}</span>
            <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
          </button>
        </div>

        {/* Application Status Summary */}
        <div className="bg-white rounded-2xl border border-[#E6EBE5] p-5 flex flex-col justify-between gap-4">
          <div className="space-y-2">
            <div className="flex items-center justify-between gap-2">
              <div className="w-10 h-10 rounded-xl bg-[#F5F7F2] border border-[#E6EBE5] text-[#21865D] flex items-center justify-center">
                <Clock className="w-5 h-5" aria-hidden="true" />
              </div>
              {latestApp && (
                <span className="px-2 py-0.5 rounded-md bg-[#F5F7F2] border border-[#E6EBE5] text-[11px] font-bold text-[#173B35]">
                  {t.applications.statuses[latestApp.status].label}
                </span>
              )}
            </div>
            <h2 className="text-base font-bold text-[#26343B]">
              {t.home.statusSummaryTitle}
            </h2>
            {latestApp && latestAppScheme ? (
              <div className="space-y-0.5">
                <p className="text-xs sm:text-sm font-semibold text-[#26343B]">
                  {latestAppScheme.title[language]}
                </p>
                <p className="text-xs font-mono-tabular text-[#68777B]">
                  {latestApp.referenceNumber}
                </p>
              </div>
            ) : (
              <p className="text-xs sm:text-sm text-[#68777B] leading-relaxed">
                {t.home.statusSummaryEmpty}
              </p>
            )}
          </div>
          <button
            type="button"
            onClick={() => onNavigate('applications')}
            className="min-h-[44px] px-4 py-2 rounded-xl bg-[#F5F7F2] hover:bg-[#E6EBE5] text-[#173B35] text-xs sm:text-sm font-bold inline-flex items-center justify-between gap-2 transition-colors cursor-pointer"
          >
            <span>{t.home.viewApplicationsBtn}</span>
            <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
          </button>
        </div>
      </section>

      {/* 8 Popular Scheme Categories */}
      <section className="space-y-4">
        <div>
          <h2 className="text-xl sm:text-2xl font-bold text-[#26343B]">
            {t.home.categoriesTitle}
          </h2>
          <p className="text-sm text-[#68777B] mt-0.5">
            {t.home.categoriesSubtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
          {CATEGORY_LIST.map((cat) => {
            const meta = t.categories[cat];
            return (
              <button
                key={cat}
                type="button"
                onClick={() => onSelectCategory(cat)}
                className="group bg-white rounded-xl border border-[#E6EBE5] hover:border-[#21865D] p-4 text-left flex items-start gap-3.5 transition-colors cursor-pointer min-h-[88px]"
              >
                <div className="w-10 h-10 rounded-lg bg-[#F5F7F2] group-hover:bg-[#173B35] text-[#21865D] group-hover:text-[#F2B544] flex items-center justify-center shrink-0 transition-colors">
                  <CategoryIcon category={cat} className="w-5 h-5" />
                </div>
                <div className="min-w-0 space-y-1">
                  <p className="text-sm font-bold text-[#26343B] leading-snug">
                    {meta.title}
                  </p>
                  <p className="text-xs text-[#68777B] leading-snug">
                    {meta.subtitle}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Trust & Privacy Strip */}
      <section className="bg-white rounded-2xl border border-[#E6EBE5] p-5 sm:p-6 space-y-4">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-lg bg-[#F5F7F2] text-[#173B35] flex items-center justify-center shrink-0">
            <Lock className="w-4 h-4 text-[#21865D]" aria-hidden="true" />
          </div>
          <h2 className="text-base font-bold text-[#26343B]">
            {t.home.trustTitle}
          </h2>
        </div>

        <ul className="grid grid-cols-1 md:grid-cols-3 gap-3">
          {t.home.trustPoints.map((pt) => (
            <li
              key={pt}
              className="rounded-xl bg-[#F5F7F2] border border-[#E6EBE5] p-3.5 flex items-start gap-2.5 text-xs sm:text-sm text-[#26343B] leading-relaxed"
            >
              <CheckCircle2
                className="w-4 h-4 text-[#21865D] shrink-0 mt-0.5"
                aria-hidden="true"
              />
              <span>{pt}</span>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2 text-xs font-semibold text-[#173B35]">
          <ShieldCheck className="w-4 h-4 text-[#21865D] shrink-0" aria-hidden="true" />
          <span>{t.meta.independentNotice}</span>
        </div>
      </section>
    </div>
  );
};

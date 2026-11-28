import React, { useState, useRef } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  BadgeCheck,
  Info,
  Search,
} from 'lucide-react';
import { motion } from 'motion/react';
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
  const howItWorksRef = useRef<HTMLDivElement>(null);

  const handleSearch = (e: React.FormEvent) => {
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

  const progressSummaryText =
    docsReadyCount > 0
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
      : t.home.continueSchemeDesc;

  const progressTarget: ScreenId =
    docsReadyCount > 0
      ? 'documents'
      : wizardCompleted
      ? 'schemes'
      : hasOccupation
      ? 'eligibility'
      : 'documents';

  return (
    <div className="space-y-8 md:space-y-10">
      {/* NEW: Hero Section - Personal Benefit Concierge */}
      <section className="bg-white rounded-2xl border border-[#E6EBE5] card-with-shadow p-6 sm:p-8 lg:p-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          <div className="lg:col-span-7 space-y-6">
            {/* Trust Badges */}
            <div className="flex items-center justify-between gap-2">
              <p className="text-xs font-medium text-[#68777B]">
                {t.home.bilingualRibbonHi} · {t.home.bilingualRibbonMr}
              </p>
              <div className="hidden sm:flex items-center gap-3 px-2.5 py-1 rounded-full bg-[#EEF2EC] border border-[#E6EBE5]">
                <BadgeCheck className="w-3 h-3 text-[#21865D]" strokeWidth={1.5} />
                <span className="text-xs font-medium text-[#68777B]">
                  {t.home.trustBadges}
                </span>
              </div>
            </div>

            <div className="space-y-3">
              <h1 className="text-[28px] sm:text-[36px] lg:text-[42px] font-semibold text-[#0F172A] tracking-[-0.02em] leading-[1.14]">
                {t.home.heroHeading}
              </h1>
              <p className="text-sm sm:text-base text-[#64748B] leading-relaxed max-w-xl">
                {t.home.heroSupporting}
              </p>
            </div>

            {/* Primary & Secondary CTAs */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
              <button
                type="button"
                onClick={onStartEligibility}
                className="h-12 px-6 rounded-lg btn-with-seal bg-[#173B35] hover:bg-[#112C27] active:scale-[0.98] text-white font-semibold text-sm sm:text-base inline-flex items-center justify-center gap-2 transition-[background-color,transform] duration-150 cursor-pointer"
              >
                <span>{t.home.primaryCta}</span>
                <ArrowRight className="w-4 h-4 shrink-0" strokeWidth={1.5} aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={() => howItWorksRef.current?.scrollIntoView({ behavior: 'smooth' })}
                className="h-12 px-6 rounded-lg border border-[#E6EBE5] bg-white hover:bg-[#F5F7F2] active:scale-[0.98] text-[#26343B] font-medium text-sm sm:text-base inline-flex items-center justify-center gap-2 transition-[background-color,transform] duration-150 cursor-pointer"
              >
                <Info className="w-4 h-4 text-[#68777B] shrink-0" strokeWidth={1.5} aria-hidden="true" />
                <span>{t.home.secondaryCta}</span>
              </button>
            </div>

            {/* Search Form */}
            <form onSubmit={handleSearch} className="pt-4 border-t border-[#E6EBE5] flex flex-col sm:flex-row gap-2.5">
              <div className="relative flex-1">
                <Search
                  className="w-4 h-4 text-[#68777B] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
                <input
                  type="search"
                  value={localSearch}
                  onChange={(e) => setLocalSearch(e.target.value)}
                  placeholder={t.home.searchPlaceholder}
                  aria-label={t.home.searchPlaceholder}
                  className="w-full h-11 pl-10 pr-4 rounded-lg border border-[#E6EBE5] bg-[#F5F7F2] text-sm text-[#26343B] placeholder:text-[#68777B]"
                />
              </div>
              <button
                type="submit"
                className="h-11 px-4 rounded-lg border border-[#E6EBE5] bg-[#F5F7F2] hover:bg-[#EEF2EC] text-[#173B35] text-sm font-medium transition-colors cursor-pointer"
              >
                {t.home.searchButton}
              </button>
            </form>
          </div>

          {/* Right: Citizen Scene */}
          <div className="lg:col-span-5 space-y-3">
            <div className="rounded-xl overflow-hidden border border-[#E6EBE5] bg-[#EEF2EC]">
              <div className="aspect-[4/3] overflow-hidden">
                <CivicImage
                  src={MEDIA_ASSETS.citizenMobile}
                  alt="Indian citizens accessing schemes in their own language"
                  fallbackTitle="JanSahayak"
                  loading="eager"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            <div className="flex items-center justify-between gap-2 px-1 text-xs text-[#68777B]">
              <span className="truncate">{t.home.coreMessage}</span>
              <span className="font-mono-tabular shrink-0">EN · हिं · म</span>
            </div>
          </div>
        </div>
      </section>

      {/* NEW: How It Works - 3-Step Animated Section */}
      <section
        ref={howItWorksRef}
        className="bg-white rounded-2xl border border-[#E6EBE5] card-with-shadow p-5 sm:p-6 lg:p-8"
        aria-labelledby="how-it-works-heading"
      >
        <div className="space-y-6">
          <div>
            <p className="text-xs font-medium text-[#68777B] mb-2">
              {t.home.howItWorksKicker}
            </p>
            <h2 id="how-it-works-heading" className="text-xl sm:text-2xl font-semibold text-[#0F172A]">
              {t.home.howItWorksTitle}
            </h2>
            <p className="text-sm text-[#64748B] mt-2">
              {t.home.howItWorksSubtitle}
            </p>
          </div>

          <ul className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {t.home.howItWorksSteps.map((step, idx) => (
              <motion.li
                key={step.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1, duration: 0.4 }}
                className="flex items-start gap-3 p-4 bg-[#FAFBF8] rounded-xl border border-[#E2E8F0] hover:border-[#21865D]/30 transition-colors"
              >
                <div
                  className="flex-shrink-0 w-8 h-8 rounded-full bg-[#173B35] text-white flex items-center justify-center font-semibold text-sm"
                  aria-label={`${idx + 1}`}
                >
                  {idx + 1}
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-[#0F172A] mb-1">
                    {step.title}
                  </h3>
                  <p className="text-xs text-[#64748B] leading-relaxed">
                    {step.desc}
                  </p>
                </div>
              </motion.li>
            ))}
          </ul>
        </div>
      </section>

      {/* NEW: Asymmetric Dashboard - Quick Eligibility + Application Tracker + Verification */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch">
        {/* Quick Eligibility Checker - Enhanced */}
        <div className="lg:col-span-4 bg-white rounded-xl border border-[#E6EBE5] card-with-shadow p-5 sm:p-6 flex flex-col justify-between gap-5">
          <div className="space-y-3">
            <div className="flex items-center gap-2 text-xs font-medium text-[#68777B]">
              <span className="w-2 h-2 rounded-full bg-[#F2B544]" aria-hidden="true" />
              <span>01 · 02 · 03 · 04</span>
            </div>
            <h2 className="text-base font-semibold text-[#0F172A]">
              {t.home.quickEligibilityTitle}
            </h2>
            <p className="text-sm text-[#64748B] leading-relaxed">
              {t.home.quickEligibilityDesc}
            </p>
          </div>

          <button
            type="button"
            onClick={onStartEligibility}
            className="h-11 px-4 rounded-lg bg-[#173B35] hover:bg-[#112C27] text-white font-semibold text-sm inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
          >
            <span>{t.home.quickEligibilityBtn}</span>
            <ArrowRight className="w-4 h-4 shrink-0" strokeWidth={1.5} aria-hidden="true" />
          </button>
        </div>

        {/* Citizen Journey & Application Status - Enhanced */}
        <div className="lg:col-span-8 bg-white rounded-xl border border-[#E6EBE5] card-with-shadow p-5 sm:p-6 grid grid-cols-1 sm:grid-cols-2 gap-6">
          {/* Continue Application */}
          <div className="flex flex-col justify-between gap-4 sm:pr-6 sm:border-r border-[#E6EBE5]">
            <div className="space-y-2">
              <div className="flex items-center justify-between gap-2">
                <h2 className="text-base font-semibold text-[#0F172A]">
                  {t.home.continueTitle}
                </h2>
                <span className="text-xs font-mono-tabular text-[#68777B] shrink-0">
                  {docsReadyCount}/{requiredDocsCount}
                </span>
              </div>
              <p className="text-sm text-[#64748B] leading-relaxed">
                {progressSummaryText}
              </p>
            </div>

            <button
              type="button"
              onClick={() => onNavigate(progressTarget)}
              className="h-11 px-4 rounded-lg border border-[#E6EBE5] bg-white hover:bg-[#F5F7F2] text-[#173B35] text-sm font-medium inline-flex items-center justify-between gap-2 transition-colors cursor-pointer"
            >
              <span>{t.home.resumeBtn}</span>
              <ArrowRight className="w-4 h-4 shrink-0" strokeWidth={1.5} aria-hidden="true" />
            </button>
          </div>

          {/* Latest Application Summary */}
          <div className="flex flex-col justify-between gap-4 pt-5 border-t border-[#E6EBE5] sm:pt-0 sm:border-t-0">
            <div className="space-y-2">
              <div className="flex items-center justify-between gap-2">
                <h2 className="text-base font-semibold text-[#0F172A]">
                  {t.home.statusSummaryTitle}
                </h2>
              </div>

              {latestApp && latestAppScheme ? (
                <div className="space-y-1.5">
                  <p className="text-sm font-semibold text-[#0F172A]">
                    {latestAppScheme.title[language]}
                  </p>
                  <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs">
                    <span className="font-mono-tabular text-[#68777B]">
                      {latestAppScheme.code} · {latestApp.referenceNumber}
                    </span>
                    <span className="inline-flex items-center gap-1.5 font-medium text-[#21865D]">
                      <span
                        className={`w-2 h-2 rounded-full ${
                          latestApp.status === 'rejected'
                            ? 'bg-red-600'
                            : latestApp.status === 'action_required'
                            ? 'bg-[#F2B544]'
                            : 'bg-[#21865D]'
                        }`}
                        aria-hidden="true"
                      />
                      <span>{t.applications.statuses[latestApp.status].label}</span>
                    </span>
                  </div>
                </div>
              ) : (
                <p className="text-sm text-[#64748B] leading-relaxed">
                  {t.home.statusSummaryEmpty}
                </p>
              )}
            </div>

            <button
              type="button"
              onClick={() => onNavigate('applications')}
              className="h-11 px-4 rounded-lg border border-[#E6EBE5] bg-white hover:bg-[#F5F7F2] text-[#173B35] text-sm font-medium inline-flex items-center justify-between gap-2 transition-colors cursor-pointer"
            >
              <span>{t.home.viewApplicationsBtn}</span>
              <ArrowRight className="w-4 h-4 shrink-0" strokeWidth={1.5} aria-hidden="true" />
            </button>
          </div>
        </div>
      </section>

      {/* Scheme Categories - Enhanced with Government Context */}
      <section className="space-y-4">
        <div className="space-y-1">
          <h2 className="text-xl font-semibold text-[#0F172A]">
            {t.home.categoriesTitle}
          </h2>
          <p className="text-sm text-[#64748B]">{t.home.categoriesSubtitle}</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {CATEGORY_LIST.map((cat) => {
            const meta = t.categories[cat];
            const schemeCount = SCHEMES.filter((s) => s.category.includes(cat)).length;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => onSelectCategory(cat)}
                className="group h-full bg-white rounded-xl border border-[#E2E8F0] hover:border-[#21865D] hover:bg-[#FAFBF8] p-4 text-left flex flex-col justify-start gap-2 transition-colors cursor-pointer"
              >
                <span className="w-5 pt-0.5 shrink-0 flex items-center justify-center">
                  <CategoryIcon
                    category={cat}
                    className="w-[18px] h-[18px] text-[#68777B] group-hover:text-[#173B35] transition-colors"
                  />
                </span>
                <div className="min-w-0 space-y-1">
                  <p className="text-sm font-semibold text-[#1E293B] leading-snug">
                    {meta.title}
                  </p>
                  <p className="text-xs text-[#64748B] leading-relaxed">
                    {schemeCount} schemes • {meta.subtitle}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Trust & Privacy Ledger - Enhanced */}
      <section className="bg-white rounded-xl border border-[#E6EBE5] card-with-shadow p-5 sm:p-6 space-y-4">
        <div className="flex items-center gap-2">
          <BadgeCheck
            className="w-4 h-4 text-[#68777B] shrink-0"
            strokeWidth={1.5}
            aria-hidden="true"
          />
          <h2 className="text-base font-semibold text-[#0F172A]">
            {t.home.trustTitle}
          </h2>
        </div>

        <ul className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {t.home.trustPoints.map((pt) => (
            <li
              key={pt}
              className="flex items-start gap-2.5 text-xs sm:text-sm text-[#64748B] leading-relaxed"
            >
              <CheckCircle2
                className="w-4 h-4 text-[#21865D] shrink-0 mt-0.5"
                strokeWidth={1.5}
                aria-hidden="true"
              />
              <span>{pt}</span>
            </li>
          ))}
        </ul>

        {/* Concept Demo & Quick Judge Shortcut */}
        <div className="pt-4 border-t border-[#E6EBE5] flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2 text-xs text-[#68777B]">
            <BadgeCheck className="w-3.5 h-3.5 text-[#21865D]" strokeWidth={1.5} aria-hidden="true" />
            <span>Concept demo · sample data</span>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('applications')}
            className="text-xs font-semibold text-[#173B35] hover:text-[#21865D] underline underline-offset-4 cursor-pointer"
          >
            Demo: jump to status →
          </button>
        </div>
      </section>
    </div>
  );
};
import React, { useEffect, useMemo, useState } from 'react';
import {
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  ExternalLink,
  FileText,
  Filter,
  HelpCircle,
  Search,
  SlidersHorizontal,
  XCircle,
} from 'lucide-react';
import {
  EligibilityProfile,
  EligibilityStatus,
  Language,
  Scheme,
  SchemeCategory,
  SchemeLevel,
} from '../../types/app';
import { formatSchemeTitle, SCHEMES } from '../../data/schemes';
import { TRANSLATIONS } from '../../i18n';
import { evaluateSchemeForProfile } from '../../utils/eligibilityEngine';
import { CategoryIcon } from '../ui/SchemeVisual';

interface SchemesResultsScreenProps {
  language: Language;
  simpleMode: boolean;
  wizardCompleted: boolean;
  eligibilityProfile: EligibilityProfile;
  searchQuery: string;
  selectedCategory: SchemeCategory | 'all';
  onChangeSearch: (q: string) => void;
  onChangeCategory: (cat: SchemeCategory | 'all') => void;
  onOpenEligibilityWizard: () => void;
  onViewSchemeDetails: (schemeId: string) => void;
  onStartApplication: (schemeId: string) => void;
}

const ALL_CATEGORIES: (SchemeCategory | 'all')[] = [
  'all',
  'education',
  'agriculture',
  'women_child',
  'health',
  'employment',
  'housing',
  'pension',
  'business',
];

export const SchemesResultsScreen: React.FC<SchemesResultsScreenProps> = ({
  language,
  simpleMode,
  wizardCompleted,
  eligibilityProfile,
  searchQuery,
  selectedCategory,
  onChangeSearch,
  onChangeCategory,
  onOpenEligibilityWizard,
  onViewSchemeDetails,
  onStartApplication,
}) => {
  const t = TRANSLATIONS[language];
  const [levelFilter, setLevelFilter] = useState<'all' | SchemeLevel>('all');
  const [statusFilter, setStatusFilter] = useState<'all' | EligibilityStatus>('all');
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [isCalculating, setIsCalculating] = useState(false);

  useEffect(() => {
    if (!wizardCompleted) return;
    setIsCalculating(true);
    const id = window.setTimeout(() => setIsCalculating(false), 220);
    return () => window.clearTimeout(id);
  }, [wizardCompleted]);

  const evaluated = useMemo(() => {
    return SCHEMES.map((scheme) => ({
      scheme,
      evaluation: evaluateSchemeForProfile(
        scheme,
        eligibilityProfile,
        wizardCompleted
      ),
    })).sort((a, b) => b.evaluation.relevanceScore - a.evaluation.relevanceScore);
  }, [eligibilityProfile, wizardCompleted]);

  const filtered = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return evaluated.filter(({ scheme, evaluation }) => {
      if (selectedCategory !== 'all' && scheme.category !== selectedCategory) {
        return false;
      }
      if (levelFilter !== 'all' && scheme.level !== levelFilter) {
        return false;
      }
      if (statusFilter !== 'all' && evaluation.status !== statusFilter) {
        return false;
      }
      if (!q) return true;
      return (
        scheme.title[language].toLowerCase().includes(q) ||
        scheme.title.en.toLowerCase().includes(q) ||
        scheme.code.toLowerCase().includes(q) ||
        scheme.shortDescription[language].toLowerCase().includes(q) ||
        scheme.department[language].toLowerCase().includes(q) ||
        t.categories[scheme.category].title.toLowerCase().includes(q)
      );
    });
  }, [
    evaluated,
    searchQuery,
    selectedCategory,
    levelFilter,
    statusFilter,
    language,
    t,
  ]);

  const renderStatusPill = (status: EligibilityStatus) => {
    if (status === 'likely_eligible') {
      return (
        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-emerald-50 border border-emerald-200 text-[#173B35] text-xs font-bold">
          <CheckCircle2 className="w-3.5 h-3.5 text-[#21865D] shrink-0" aria-hidden="true" />
          <span>{t.results.statusBadges[status]}</span>
        </span>
      );
    }
    if (status === 'more_info_needed') {
      return (
        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-amber-50 border border-amber-200 text-amber-950 text-xs font-bold">
          <HelpCircle className="w-3.5 h-3.5 text-amber-700 shrink-0" aria-hidden="true" />
          <span>{t.results.statusBadges[status]}</span>
        </span>
      );
    }
    return (
      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-red-50 border border-red-200 text-red-900 text-xs font-bold">
        <XCircle className="w-3.5 h-3.5 text-red-700 shrink-0" aria-hidden="true" />
        <span>{t.results.statusBadges[status]}</span>
      </span>
    );
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div className="space-y-1.5">
          <h1 className="text-2xl sm:text-[32px] font-medium tracking-[-0.015em] leading-[1.18] text-[#26343B]">
            {wizardCompleted
              ? t.results.personalizedHeading
              : t.results.allHeading}
          </h1>
          <p className="text-sm text-[#68777B] max-w-2xl">
            {wizardCompleted
              ? t.results.personalizedSubtitle
              : t.results.allSubtitle}
          </p>
        </div>

        <button
          type="button"
          onClick={onOpenEligibilityWizard}
          className="self-start sm:self-auto h-11 px-4 rounded-lg border border-[#E6EBE5] bg-white hover:bg-[#F5F7F2] text-[#173B35] text-xs sm:text-sm font-medium inline-flex items-center gap-2 transition-colors cursor-pointer shrink-0"
        >
          <SlidersHorizontal className="w-4 h-4 text-[#68777B]" strokeWidth={1.5} aria-hidden="true" />
          <span>
            {wizardCompleted
              ? t.results.editAnswersBtn
              : t.results.personalizeBannerBtn}
          </span>
        </button>
      </div>

      {/* Prompt to personalize if not completed */}
      {!wizardCompleted && (
        <div className="bg-white rounded-2xl border border-[#21865D]/30 p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <p className="text-sm font-bold text-[#173B35]">
              {t.results.personalizeBannerTitle}
            </p>
            <p className="text-xs sm:text-sm text-[#68777B]">
              {t.results.personalizeBannerDesc}
            </p>
          </div>
          <button
            type="button"
            onClick={onOpenEligibilityWizard}
            className="min-h-[44px] px-5 py-2.5 rounded-xl bg-[#173B35] hover:bg-[#112C27] text-white text-xs sm:text-sm font-semibold inline-flex items-center justify-center gap-2 cursor-pointer shrink-0"
          >
            <span>{t.results.personalizeBannerBtn}</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      )}

      {/* Search + Filters Card */}
      <div className="bg-white rounded-2xl border border-[#E6EBE5] p-4 space-y-3.5">
        <div className="relative">
          <Search
            className="w-4 h-4 text-[#68777B] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
            aria-hidden="true"
          />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => onChangeSearch(e.target.value)}
            placeholder={t.results.searchPlaceholder}
            aria-label={t.results.searchPlaceholder}
            className="w-full h-11 pl-10 pr-4 py-2 rounded-lg border border-[#E6EBE5] bg-[#F5F7F2] text-sm text-[#26343B] placeholder:text-[#68777B]"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <label className="block space-y-1">
            <span className="text-xs font-medium text-[#68777B] flex items-center gap-1">
              <Filter className="w-3.5 h-3.5" strokeWidth={1.5} aria-hidden="true" />
              <span>{t.results.filterCategory}</span>
            </span>
            <select
              value={selectedCategory}
              onChange={(e) =>
                onChangeCategory(e.target.value as SchemeCategory | 'all')
              }
              className="w-full h-10 px-3 py-1.5 rounded-lg border border-[#E6EBE5] bg-[#F5F7F2] text-xs sm:text-sm text-[#26343B]"
            >
              {ALL_CATEGORIES.map((cat) => (
                <option key={cat} value={cat}>
                  {cat === 'all' ? t.common.all : t.categories[cat].title}
                </option>
              ))}
            </select>
          </label>

          <label className="block space-y-1">
            <span className="text-xs font-medium text-[#68777B]">
              {t.results.filterLevel}
            </span>
            <select
              value={levelFilter}
              onChange={(e) =>
                setLevelFilter(e.target.value as 'all' | SchemeLevel)
              }
              className="w-full h-10 px-3 py-1.5 rounded-lg border border-[#E6EBE5] bg-[#F5F7F2] text-xs sm:text-sm text-[#26343B]"
            >
              <option value="all">{t.common.all}</option>
              <option value="central">{t.common.central}</option>
              <option value="state">{t.common.state}</option>
            </select>
          </label>

          <label className="block space-y-1">
            <span className="text-xs font-medium text-[#68777B]">
              {t.results.filterEligibility}
            </span>
            <select
              value={statusFilter}
              onChange={(e) =>
                setStatusFilter(e.target.value as 'all' | EligibilityStatus)
              }
              className="w-full h-10 px-3 py-1.5 rounded-lg border border-[#E6EBE5] bg-[#F5F7F2] text-xs sm:text-sm text-[#26343B]"
            >
              <option value="all">{t.common.all}</option>
              <option value="likely_eligible">
                {t.results.statusBadges.likely_eligible}
              </option>
              <option value="more_info_needed">
                {t.results.statusBadges.more_info_needed}
              </option>
              <option value="not_eligible">
                {t.results.statusBadges.not_eligible}
              </option>
            </select>
          </label>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#68777B] pt-1">
          <span className="font-semibold tabular-nums">
            {t.results.showingCount
              .replace('{count}', String(filtered.length))
              .replace('{total}', String(SCHEMES.length))}
          </span>
          <span>{t.results.sortedByRelevance}</span>
        </div>
      </div>

      {/* Skeleton Loading Shimmer */}
      {isCalculating ? (
        <div className="space-y-4" aria-label={t.common.loadingResults}>
          {[0, 1, 2].map((n) => (
            <div
              key={n}
              className="bg-white rounded-xl border border-[#E6EBE5] p-6 space-y-3"
            >
              <div className="h-4 w-36 bg-[#E6EBE5] rounded" />
              <div className="h-6 w-2/3 bg-[#E6EBE5] rounded" />
              <div className="h-4 w-full bg-[#F5F7F2] rounded" />
            </div>
          ))}
        </div>
      ) : filtered.length === 0 ? (
        /* Empty State */
        <div className="bg-white rounded-2xl border border-[#E6EBE5] p-10 text-center space-y-3">
          <AlertCircle
            className="w-8 h-8 text-[#68777B] mx-auto"
            aria-hidden="true"
          />
          <h2 className="text-lg font-bold text-[#26343B]">
            {t.results.emptyTitle}
          </h2>
          <p className="text-sm text-[#68777B]">{t.results.emptySubtitle}</p>
          <button
            type="button"
            onClick={() => {
              onChangeSearch('');
              onChangeCategory('all');
              setLevelFilter('all');
              setStatusFilter('all');
            }}
            className="min-h-[44px] px-5 py-2.5 rounded-xl bg-[#173B35] text-white text-sm font-semibold cursor-pointer"
          >
            {t.common.resetFilters}
          </button>
        </div>
      ) : (
        /* Scheme Cards List */
        <div className="space-y-4">
          {filtered.map(({ scheme, evaluation }) => {
            const catMeta = t.categories[scheme.category];
            return (
              <article
                key={scheme.id}
                className="bg-white rounded-2xl border border-[#E6EBE5] p-5 sm:p-6 transition-colors duration-150 hover:border-[#21865D] hover:bg-[#FAFBF8] space-y-4"
              >
                {/* Top Row: Category + Level + Status */}
                <div className="flex flex-wrap items-center justify-between gap-2.5">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[#F5F7F2] border border-[#E6EBE5] text-xs font-semibold text-[#26343B]">
                      <CategoryIcon
                        category={scheme.category}
                        className="w-3.5 h-3.5 text-[#21865D]"
                      />
                      <span>{catMeta.title}</span>
                    </span>
                    <span className="px-2.5 py-1 rounded-lg bg-[#F5F7F2] text-xs font-semibold text-[#68777B]">
                      {scheme.level === 'central'
                        ? t.common.central
                        : `${t.common.state}${
                            scheme.stateName
                              ? ` · ${scheme.stateName[language]}`
                              : ''
                          }`}
                    </span>
                    {scheme.isIllustrativeDemo && (
                      <span className="px-2 py-0.5 rounded bg-[#F2B544]/20 text-[#26343B] text-[11px] font-bold">
                        {t.meta.illustrativeTag}
                      </span>
                    )}
                  </div>

                  {renderStatusPill(evaluation.status)}
                </div>

                {/* Title, Department & Description */}
                <div className="space-y-1.5">
                  <h2 className="text-lg sm:text-xl font-bold text-[#26343B]">
                    {formatSchemeTitle(scheme, language)}
                  </h2>
                  <p className="text-xs font-semibold text-[#21865D]">
                    {scheme.department[language]}
                  </p>
                  <p className="text-sm text-[#68777B] leading-relaxed">
                    {simpleMode
                      ? scheme.simpleSummary[language]
                      : scheme.shortDescription[language]}
                  </p>
                </div>

                {/* Plain-language match summary + Expandable eligibility breakdown */}
                <div className="rounded-xl bg-[#F5F7F2] border border-[#E6EBE5] px-3.5 py-2.5 space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <p className="text-xs font-medium text-[#173B35]">
                      {evaluation.summary[language]}
                    </p>
                    {evaluation.reasons.length > 0 && (
                      <button
                        type="button"
                        aria-expanded={expandedId === scheme.id}
                        onClick={() =>
                          setExpandedId((prev) => (prev === scheme.id ? null : scheme.id))
                        }
                        className="inline-flex items-center gap-1 text-xs font-semibold text-[#173B35] hover:text-[#21865D] cursor-pointer shrink-0 min-h-[32px] px-2 rounded-md"
                      >
                        <span>
                          {language === 'hi'
                            ? expandedId === scheme.id
                              ? 'कम देखें'
                              : 'कारण देखें'
                            : language === 'mr'
                            ? expandedId === scheme.id
                              ? 'कमी पहा'
                              : 'कारणे पहा'
                            : expandedId === scheme.id
                            ? 'Hide details'
                            : 'Why this match'}
                        </span>
                        <ChevronDown
                          className={`w-3.5 h-3.5 transition-transform duration-150 ${
                            expandedId === scheme.id ? 'rotate-180' : ''
                          }`}
                          aria-hidden="true"
                        />
                      </button>
                    )}
                  </div>

                  {expandedId === scheme.id && evaluation.reasons.length > 0 && (
                    <div className="pt-2 border-t border-[#E6EBE5] space-y-2">
                      <ul className="space-y-1.5">
                        {evaluation.reasons.map((r, rIdx) => (
                          <li
                            key={rIdx}
                            className="flex items-start gap-2 text-xs text-[#26343B]"
                          >
                            {r.met === true ? (
                              <CheckCircle2
                                className="w-3.5 h-3.5 text-[#21865D] shrink-0 mt-0.5"
                                aria-hidden="true"
                              />
                            ) : r.met === false ? (
                              <XCircle
                                className="w-3.5 h-3.5 text-red-700 shrink-0 mt-0.5"
                                aria-hidden="true"
                              />
                            ) : (
                              <HelpCircle
                                className="w-3.5 h-3.5 text-amber-700 shrink-0 mt-0.5"
                                aria-hidden="true"
                              />
                            )}
                            <span>{r.text[language]}</span>
                          </li>
                        ))}
                      </ul>
                      <p className="text-[11px] text-[#68777B]">
                        {t.common.illustrativeNote}
                      </p>
                    </div>
                  )}
                </div>

                {/* Summary grid: Benefits, Conditions, Required Docs */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2 border-t border-[#E6EBE5]">
                  <div className="space-y-1.5">
                    <p className="text-xs font-bold text-[#26343B]">
                      {t.results.benefitsLabel}
                    </p>
                    <ul className="space-y-1 text-xs text-[#68777B]">
                      {scheme.benefits[language].slice(0, 2).map((b) => (
                        <li key={b} className="flex items-start gap-1.5">
                          <CheckCircle2
                            className="w-3.5 h-3.5 text-[#21865D] shrink-0 mt-0.5"
                            aria-hidden="true"
                          />
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="space-y-1.5">
                    <p className="text-xs font-bold text-[#26343B]">
                      {t.results.conditionsLabel}
                    </p>
                    <ul className="space-y-1 text-xs text-[#68777B]">
                      {scheme.eligibilityConditions[language].slice(0, 2).map((c) => (
                        <li key={c} className="flex items-start gap-1.5">
                          <span className="text-[#173B35] font-bold">•</span>
                          <span>{c}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="space-y-1.5">
                    <p className="text-xs font-bold text-[#26343B]">
                      {t.results.docsLabel}
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {scheme.requiredDocs.map((docId) => (
                        <span
                          key={docId}
                          className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-[#F5F7F2] border border-[#E6EBE5] text-[11px] font-medium text-[#26343B]"
                        >
                          <FileText className="w-3 h-3 text-[#21865D]" aria-hidden="true" />
                          <span>{t.documents.docs[docId].name}</span>
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Footer: Official Source Date + Actions */}
                <div className="pt-3 border-t border-[#E6EBE5] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="flex flex-wrap items-center gap-3 text-xs text-[#68777B]">
                    <a
                      href={scheme.officialSourceUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-semibold text-[#173B35] hover:underline"
                    >
                      <span>{scheme.officialSourceLabel}</span>
                      <ExternalLink className="w-3 h-3" aria-hidden="true" />
                    </a>
                    <span aria-hidden="true">·</span>
                    <span>
                      {t.common.lastChecked}: {scheme.lastChecked}
                    </span>
                  </div>

                  <div className="flex flex-col sm:flex-row gap-2.5 shrink-0">
                    <button
                      type="button"
                      onClick={() => onViewSchemeDetails(scheme.id)}
                      className="min-h-[44px] px-4 py-2 rounded-xl border border-[#E6EBE5] bg-white hover:bg-[#F5F7F2] text-sm font-semibold text-[#26343B] cursor-pointer transition-colors"
                    >
                      {t.results.viewDetails}
                    </button>
                    <button
                      type="button"
                      onClick={() => onStartApplication(scheme.id)}
                      className="min-h-[44px] px-5 py-2 rounded-xl bg-[#173B35] hover:bg-[#112C27] text-white text-sm font-semibold inline-flex items-center justify-center gap-1.5 cursor-pointer transition-colors"
                    >
                      <span>{t.results.startApplication}</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
};

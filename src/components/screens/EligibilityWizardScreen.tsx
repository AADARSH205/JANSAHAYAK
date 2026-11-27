import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  Briefcase,
  Check,
  GraduationCap,
  HelpCircle,
  Home,
  Info,
  RotateCcw,
  ShieldCheck,
  Sprout,
  User,
  Users,
} from 'lucide-react';
import {
  AgeGroup,
  EligibilityProfile,
  IncomeRange,
  Language,
  OccupationRole,
} from '../../types/app';
import { TRANSLATIONS } from '../../i18n';
import { DEMO_PERSONAS, INDIAN_STATES } from '../../data/personas';
import { ListenButton } from '../ui/ListenButton';

interface EligibilityWizardScreenProps {
  language: Language;
  simpleMode: boolean;
  step: number;
  profile: EligibilityProfile;
  onChangeStep: (step: number) => void;
  onUpdateProfile: (patch: Partial<EligibilityProfile>) => void;
  onApplyPersonaPreset: (personaId: string) => void;
  onCompleteWizard: () => void;
  onResetWizard: () => void;
}

const OCCUPATION_LIST: {
  id: OccupationRole;
  icon: React.FC<{ className?: string }>;
}[] = [
  { id: 'student', icon: GraduationCap },
  { id: 'farmer', icon: Sprout },
  { id: 'working_professional', icon: Briefcase },
  { id: 'self_employed', icon: Users },
  { id: 'homemaker', icon: Home },
  { id: 'senior_citizen', icon: ShieldCheck },
  { id: 'other', icon: User },
];

const AGE_GROUPS: AgeGroup[] = [
  'under_18',
  '18_25',
  '26_40',
  '41_59',
  '60_plus',
];

const INCOME_RANGES: IncomeRange[] = [
  'below_1l',
  '1l_2_5l',
  '2_5l_5l',
  'above_5l',
  'prefer_not',
];

type ConditionalKey =
  | 'ownsFarmland'
  | 'isEnrolledStudent'
  | 'hasRationCard'
  | 'livesInKutchaHouse'
  | 'isWomanApplicant'
  | 'seeksSkillOrLoan'
  | 'isTaxPayerOrHighPension';

export const EligibilityWizardScreen: React.FC<
  EligibilityWizardScreenProps
> = ({
  language,
  simpleMode,
  step,
  profile,
  onChangeStep,
  onUpdateProfile,
  onApplyPersonaPreset,
  onCompleteWizard,
  onResetWizard,
}) => {
  const t = TRANSLATIONS[language];
  const [stepError, setStepError] = useState(false);

  const totalSteps = 4;
  const safeStep = Math.max(0, Math.min(totalSteps - 1, step));

  // Build relevant conditional questions for Step 4 based on previous answers
  const getConditionalKeys = (): ConditionalKey[] => {
    const keys: ConditionalKey[] = [];
    if (profile.occupation === 'farmer') {
      keys.push('ownsFarmland', 'isTaxPayerOrHighPension');
    }
    if (
      profile.occupation === 'student' ||
      profile.ageGroup === 'under_18' ||
      profile.ageGroup === '18_25'
    ) {
      keys.push('isEnrolledStudent');
    }
    keys.push('hasRationCard');
    if (profile.areaType !== 'urban') {
      keys.push('livesInKutchaHouse');
    }
    if (profile.occupation === 'homemaker') {
      keys.push('isWomanApplicant');
    }
    if (
      profile.occupation === 'self_employed' ||
      profile.occupation === 'other' ||
      profile.occupation === 'working_professional' ||
      profile.ageGroup === '18_25'
    ) {
      keys.push('seeksSkillOrLoan');
    }
    return Array.from(new Set(keys)).slice(0, 4);
  };

  const conditionalKeys = getConditionalKeys();

  const handleNext = () => {
    if (safeStep === 0 && !profile.occupation) {
      setStepError(true);
      return;
    }
    if (safeStep === 1 && (!profile.ageGroup || !profile.areaType)) {
      setStepError(true);
      return;
    }
    if (safeStep === 2 && !profile.incomeRange) {
      setStepError(true);
      return;
    }
    setStepError(false);
    if (safeStep < totalSteps - 1) {
      onChangeStep(safeStep + 1);
    } else {
      onCompleteWizard();
    }
  };

  const handlePrev = () => {
    setStepError(false);
    if (safeStep > 0) {
      onChangeStep(safeStep - 1);
    }
  };

  const getSpeakText = () => {
    if (safeStep === 0) {
      return `${t.wizard.occupationPrompt}. ${
        simpleMode ? t.wizard.occupationSimple : t.wizard.occupationWhy
      }`;
    }
    if (safeStep === 1) {
      return `${t.wizard.agePrompt}. ${t.wizard.areaPrompt}. ${t.wizard.locationWhy}`;
    }
    if (safeStep === 2) {
      return `${t.wizard.incomePrompt}. ${
        simpleMode ? t.wizard.incomeSimple : t.wizard.incomeWhy
      }`;
    }
    return `${t.wizard.conditionalStepTitle}. ${t.wizard.sensitiveNotice}`;
  };

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div className="space-y-1.5">
          <h1 className="text-2xl sm:text-[32px] font-medium tracking-[-0.015em] leading-[1.18] text-[#26343B]">
            {t.wizard.title}
          </h1>
          <p className="text-sm text-[#68777B] leading-relaxed">
            {t.wizard.subtitle}
          </p>
        </div>

        <button
          type="button"
          onClick={() => {
            setStepError(false);
            onResetWizard();
          }}
          className="self-start sm:self-auto min-h-[40px] px-3.5 py-2 rounded-lg border border-[#E6EBE5] bg-white hover:bg-[#F5F7F2] text-xs font-semibold text-[#68777B] inline-flex items-center gap-1.5 cursor-pointer shrink-0"
        >
          <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
          <span>{t.wizard.restartBtn}</span>
        </button>
      </div>

      {/* Quick Demo Personas Bar */}
      <div className="bg-white rounded-xl border border-[#E6EBE5] p-3.5 flex flex-wrap items-center gap-2">
        <span className="text-xs font-bold text-[#68777B] mr-1">
          {t.wizard.quickDemoLabel}:
        </span>
        {DEMO_PERSONAS.map((persona) => (
            <button
            key={persona.id}
            type="button"
            onClick={() => {
              setStepError(false);
              onApplyPersonaPreset(persona.id);
            }}
            className="min-h-[36px] px-3 py-1 rounded-lg border border-[#E6EBE5] bg-[#F5F7F2] hover:border-[#21865D] text-xs font-medium text-[#173B35] cursor-pointer transition-colors"
          >
            {persona.citizen.name} · {persona.badge[language]}
          </button>
        ))}
      </div>

      {/* Main Wizard Card */}
      <div className="bg-white rounded-2xl border border-[#E6EBE5] p-5 sm:p-8 space-y-6">
        {/* Progress Indicator */}
        <div className="space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-xs font-bold text-[#173B35] tabular-nums">
              {t.wizard.stepOf
                .replace('{current}', String(safeStep + 1))
                .replace('{total}', String(totalSteps))}
            </span>

            <div className="flex items-center gap-2">
              <ListenButton
                text={getSpeakText()}
                language={language}
                listenLabel={t.accessibility.listen}
                stopLabel={t.accessibility.stopListening}
              />
            </div>
          </div>

          <div
            className="grid grid-cols-4 gap-2"
            role="tablist"
            aria-label={t.wizard.progressLabel}
          >
            {[0, 1, 2, 3].map((idx) => {
              const isCurrent = idx === safeStep;
              const isDone = idx < safeStep;
              return (
                <button
                  key={idx}
                  type="button"
                  role="tab"
                  aria-selected={isCurrent}
                  onClick={() => {
                    if (idx <= safeStep) {
                      setStepError(false);
                      onChangeStep(idx);
                    }
                  }}
                  disabled={idx > safeStep}
                  className={`h-2.5 rounded-full transition-colors ${
                    isCurrent
                      ? 'bg-[#173B35] cursor-pointer'
                      : isDone
                      ? 'bg-[#21865D] cursor-pointer'
                      : 'bg-[#E6EBE5] cursor-not-allowed'
                  }`}
                />
              );
            })}
          </div>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={safeStep}
            initial={{ opacity: 0, x: 10 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -10 }}
            transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
            className="space-y-6"
          >
            {/* STEP 1: Occupation */}
            {safeStep === 0 && (
              <div className="space-y-5">
                <div className="space-y-2">
                  <h2 className="text-xl sm:text-2xl font-bold text-[#26343B]">
                    {t.wizard.occupationPrompt}
                  </h2>
                  <div className="rounded-xl bg-[#F5F7F2] border border-[#E6EBE5] p-3.5 flex items-start gap-2.5 text-xs sm:text-sm text-[#26343B]">
                    <HelpCircle
                      className="w-4 h-4 text-[#21865D] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <div>
                      <span className="font-bold text-[#173B35]">
                        {simpleMode
                          ? t.wizard.simpleExplainerLabel
                          : t.wizard.whyWeAskLabel}
                        :{' '}
                      </span>
                      <span className="text-[#68777B]">
                        {simpleMode
                          ? t.wizard.occupationSimple
                          : t.wizard.occupationWhy}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {OCCUPATION_LIST.map((occ) => {
                    const Icon = occ.icon;
                    const selected = profile.occupation === occ.id;
                    const meta = t.wizard.occupations[occ.id];
                    return (
                      <button
                        key={occ.id}
                        type="button"
                        onClick={() => {
                          setStepError(false);
                          onUpdateProfile({ occupation: occ.id });
                        }}
                        aria-pressed={selected}
                        className={`min-h-[68px] p-4 rounded-xl border text-left flex items-start justify-between gap-3 transition-colors cursor-pointer ${
                          selected
                            ? 'bg-[#173B35] border-[#173B35] text-white'
                            : 'bg-white border-[#E6EBE5] text-[#26343B] hover:border-[#21865D] hover:bg-[#F5F7F2]'
                        }`}
                      >
                        <div className="flex items-start gap-3 min-w-0">
                          <div
                            className={`w-9 h-9 rounded-lg flex items-center justify-center shrink-0 ${
                              selected
                                ? 'bg-[#21865D] text-white'
                                : 'bg-[#F5F7F2] text-[#21865D]'
                            }`}
                          >
                            <Icon className="w-5 h-5" aria-hidden="true" />
                          </div>
                          <div className="min-w-0">
                            <p className="text-sm font-bold">{meta.label}</p>
                            <p
                              className={`text-xs mt-0.5 leading-snug ${
                                selected ? 'text-white/80' : 'text-[#68777B]'
                              }`}
                            >
                              {meta.desc}
                            </p>
                          </div>
                        </div>
                        {selected && (
                          <Check
                            className="w-4 h-4 text-[#F2B544] shrink-0 mt-1"
                            aria-hidden="true"
                          />
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* STEP 2: Age Group & Location */}
            {safeStep === 1 && (
              <div className="space-y-6">
                <div className="space-y-3">
                  <h2 className="text-xl sm:text-2xl font-bold text-[#26343B]">
                    {t.wizard.agePrompt}
                  </h2>
                  <p className="text-xs text-[#68777B]">{t.wizard.ageWhy}</p>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                    {AGE_GROUPS.map((ag) => {
                      const active = profile.ageGroup === ag;
                      return (
                        <button
                          key={ag}
                          type="button"
                          onClick={() => {
                            setStepError(false);
                            onUpdateProfile({ ageGroup: ag });
                          }}
                          aria-pressed={active}
                          className={`min-h-[48px] px-4 py-2.5 rounded-xl border text-sm font-semibold transition-colors cursor-pointer ${
                            active
                              ? 'bg-[#173B35] border-[#173B35] text-white'
                              : 'bg-white border-[#E6EBE5] text-[#26343B] hover:border-[#21865D]'
                          }`}
                        >
                          {t.wizard.ageGroups[ag]}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="pt-4 border-t border-[#E6EBE5] space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <label className="block space-y-1.5">
                      <span className="text-xs font-bold text-[#26343B]">
                        {t.wizard.stateLabel}
                      </span>
                      <select
                        value={profile.state}
                        onChange={(e) =>
                          onUpdateProfile({ state: e.target.value })
                        }
                        className="w-full h-11 px-3.5 py-2 rounded-lg border border-[#E6EBE5] bg-[#F5F7F2] text-sm text-[#26343B]"
                      >
                        {INDIAN_STATES.map((st) => (
                          <option key={st} value={st}>
                            {st}
                          </option>
                        ))}
                      </select>
                    </label>

                    <label className="block space-y-1.5">
                      <span className="text-xs font-bold text-[#26343B]">
                        {t.wizard.districtLabel}
                      </span>
                      <input
                        type="text"
                        value={profile.district}
                        onChange={(e) =>
                          onUpdateProfile({ district: e.target.value })
                        }
                        placeholder={t.wizard.districtPlaceholder}
                        className="w-full h-11 px-3.5 py-2 rounded-lg border border-[#E6EBE5] bg-[#F5F7F2] text-sm text-[#26343B]"
                      />
                    </label>
                  </div>

                  <div className="space-y-2">
                    <p className="text-xs font-bold text-[#26343B]">
                      {t.wizard.areaPrompt}
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {(
                        [
                          { id: 'rural', label: t.wizard.rural },
                          { id: 'urban', label: t.wizard.urban },
                        ] as const
                      ).map((area) => {
                        const active = profile.areaType === area.id;
                        return (
                          <button
                            key={area.id}
                            type="button"
                            onClick={() => {
                              setStepError(false);
                              onUpdateProfile({ areaType: area.id });
                            }}
                            aria-pressed={active}
                            className={`min-h-[48px] px-4 py-2.5 rounded-xl border text-sm font-semibold flex items-center justify-between cursor-pointer ${
                              active
                                ? 'bg-[#173B35] border-[#173B35] text-white'
                                : 'bg-white border-[#E6EBE5] text-[#26343B] hover:border-[#21865D]'
                            }`}
                          >
                            <span>{area.label}</span>
                            {active && (
                              <Check
                                className="w-4 h-4 text-[#F2B544]"
                                aria-hidden="true"
                              />
                            )}
                          </button>
                        );
                      })}
                    </div>
                    <p className="text-xs text-[#68777B]">{t.wizard.locationWhy}</p>
                  </div>
                </div>
              </div>
            )}

            {/* STEP 3: Annual Family Income */}
            {safeStep === 2 && (
              <div className="space-y-5">
                <div className="space-y-2">
                  <h2 className="text-xl sm:text-2xl font-bold text-[#26343B]">
                    {t.wizard.incomePrompt}
                  </h2>
                  <div className="rounded-xl bg-[#F5F7F2] border border-[#E6EBE5] p-3.5 flex items-start gap-2.5 text-xs sm:text-sm">
                    <Info
                      className="w-4 h-4 text-[#21865D] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <div>
                      <span className="font-bold text-[#173B35]">
                        {simpleMode
                          ? t.wizard.simpleExplainerLabel
                          : t.wizard.whyWeAskLabel}
                        :{' '}
                      </span>
                      <span className="text-[#68777B]">
                        {simpleMode ? t.wizard.incomeSimple : t.wizard.incomeWhy}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="space-y-2.5">
                  {INCOME_RANGES.map((inc) => {
                    const active = profile.incomeRange === inc;
                    return (
                      <button
                        key={inc}
                        type="button"
                        onClick={() => {
                          setStepError(false);
                          onUpdateProfile({ incomeRange: inc });
                        }}
                        aria-pressed={active}
                        className={`w-full min-h-[52px] px-4 py-3 rounded-xl border text-left text-sm font-semibold flex items-center justify-between gap-3 cursor-pointer transition-colors ${
                          active
                            ? 'bg-[#173B35] border-[#173B35] text-white'
                            : 'bg-white border-[#E6EBE5] text-[#26343B] hover:border-[#21865D] hover:bg-[#F5F7F2]'
                        }`}
                      >
                        <span>{t.wizard.incomeOptions[inc]}</span>
                        {active && (
                          <Check
                            className="w-4 h-4 text-[#F2B544] shrink-0"
                            aria-hidden="true"
                          />
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* STEP 4: Scheme-Specific Household Questions */}
            {safeStep === 3 && (
              <div className="space-y-5">
                <div className="space-y-2">
                  <h2 className="text-xl sm:text-2xl font-bold text-[#26343B]">
                    {t.wizard.conditionalStepTitle}
                  </h2>
                  <p className="text-xs sm:text-sm text-[#68777B]">
                    {t.wizard.sensitiveNotice}
                  </p>
                </div>

                <div className="space-y-4">
                  {conditionalKeys.map((qKey) => {
                    const qMeta = t.wizard.questions[qKey];
                    const currentVal = profile[qKey];
                    return (
                      <div
                        key={qKey}
                        className="rounded-xl border border-[#E6EBE5] bg-[#F5F7F2] p-4 space-y-3"
                      >
                        <div className="space-y-1">
                          <p className="text-sm font-bold text-[#26343B] leading-snug">
                            {simpleMode ? qMeta.simple : qMeta.label}
                          </p>
                          <p className="text-xs text-[#68777B]">
                            <span className="font-semibold text-[#173B35]">
                              {t.wizard.whyWeAskLabel}:
                            </span>{' '}
                            {qMeta.why}
                          </p>
                        </div>

                        <div className="grid grid-cols-3 gap-2">
                          <button
                            type="button"
                            onClick={() => onUpdateProfile({ [qKey]: true })}
                            aria-pressed={currentVal === true}
                            className={`min-h-[44px] px-3 py-2 rounded-lg border text-xs sm:text-sm font-semibold cursor-pointer ${
                              currentVal === true
                                ? 'bg-[#173B35] border-[#173B35] text-white'
                                : 'bg-white border-[#E6EBE5] text-[#26343B] hover:border-[#21865D]'
                            }`}
                          >
                            {t.common.yes}
                          </button>

                          <button
                            type="button"
                            onClick={() => onUpdateProfile({ [qKey]: false })}
                            aria-pressed={currentVal === false}
                            className={`min-h-[44px] px-3 py-2 rounded-lg border text-xs sm:text-sm font-semibold cursor-pointer ${
                              currentVal === false
                                ? 'bg-[#173B35] border-[#173B35] text-white'
                                : 'bg-white border-[#E6EBE5] text-[#26343B] hover:border-[#21865D]'
                            }`}
                          >
                            {t.common.no}
                          </button>

                          <button
                            type="button"
                            onClick={() => onUpdateProfile({ [qKey]: null })}
                            aria-pressed={currentVal === null}
                            className={`min-h-[44px] px-3 py-2 rounded-lg border text-xs sm:text-sm font-semibold cursor-pointer ${
                              currentVal === null
                                ? 'bg-[#21865D]/15 border-[#21865D] text-[#173B35]'
                                : 'bg-white border-[#E6EBE5] text-[#68777B] hover:border-[#21865D]'
                            }`}
                          >
                            {t.common.notSure}
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
          </motion.div>
        </AnimatePresence>

        {stepError && (
          <div
            role="alert"
            className="rounded-xl bg-red-50 border border-red-200 px-4 py-3 flex items-center gap-2.5 text-sm text-red-900"
          >
            <AlertCircle
              className="w-4 h-4 text-red-700 shrink-0"
              aria-hidden="true"
            />
            <span>{t.wizard.validationSelect}</span>
          </div>
        )}

        {/* Footer Controls */}
        <div className="pt-4 border-t border-[#E6EBE5] flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={handlePrev}
            disabled={safeStep === 0}
            className={`min-h-[48px] px-5 py-2.5 rounded-xl border border-[#E6EBE5] bg-white text-sm font-semibold inline-flex items-center gap-2 ${
              safeStep === 0
                ? 'opacity-40 cursor-not-allowed text-[#68777B]'
                : 'hover:bg-[#F5F7F2] text-[#26343B] cursor-pointer'
            }`}
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>{t.common.previous}</span>
          </button>

          <button
            type="button"
            onClick={handleNext}
            className="min-h-[48px] px-6 py-2.5 rounded-xl bg-[#173B35] hover:bg-[#112C27] text-white text-sm sm:text-base font-semibold inline-flex items-center gap-2 cursor-pointer transition-colors"
          >
            <span>
              {safeStep < totalSteps - 1
                ? t.common.continue
                : t.wizard.seeResultsBtn}
            </span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        <p className="text-xs text-[#68777B]">{t.wizard.saveResumeNote}</p>
      </div>
    </div>
  );
};

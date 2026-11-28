import React, { useEffect, useRef, useState } from 'react';
import {
  BookOpen,
  Check,
  ChevronDown,
  ClipboardCheck,
  Compass,
  ExternalLink,
  FileText,
  FolderCheck,
  HelpCircle,
  Home,
  Menu,
  RotateCcw,
  ShieldCheck,
  SlidersHorizontal,
  UserCheck,
  X,
} from 'lucide-react';
import {
  AccessibilitySettings,
  CitizenProfile,
  Language,
  ScreenId,
  TextSizeSetting,
} from '../../types/app';
import { TRANSLATIONS } from '../../i18n';
import { DEMO_PERSONAS, INDIAN_STATES } from '../../data/personas';
import { BrandEmblem } from '../BrandEmblem';

interface AppShellProps {
  language: Language;
  accessibility: AccessibilitySettings;
  activeScreen: ScreenId;
  citizen: CitizenProfile;
  applicationsCount: number;
  docsReadyCount: number;
  requiredDocsCount: number;
  onNavigate: (screen: ScreenId) => void;
  onSelectLanguage: (lang: Language) => void;
  onUpdateAccessibility: (patch: Partial<AccessibilitySettings>) => void;
  onSwitchPersona: (personaId: string) => void;
  onSaveCitizenProfile: (updated: CitizenProfile) => void;
  onRequestResetDemo: () => void;
  children: React.ReactNode;
}

const LANGUAGES: { code: Language; label: string }[] = [
  { code: 'en', label: 'English' },
  { code: 'hi', label: 'हिंदी' },
  { code: 'mr', label: 'मराठी' },
];

export const AppShell: React.FC<AppShellProps> = ({
  language,
  accessibility,
  activeScreen,
  citizen,
  applicationsCount,
  docsReadyCount,
  requiredDocsCount,
  onNavigate,
  onSelectLanguage,
  onUpdateAccessibility,
  onSwitchPersona,
  onSaveCitizenProfile,
  onRequestResetDemo,
  children,
}) => {
  const t = TRANSLATIONS[language];
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [a11yOpen, setA11yOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [editingProfile, setEditingProfile] = useState(false);
  const [draftProfile, setDraftProfile] = useState<CitizenProfile>(citizen);
  const [profileError, setProfileError] = useState(false);

  const a11yRef = useRef<HTMLDivElement | null>(null);
  const profileRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    setDraftProfile(citizen);
  }, [citizen]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setA11yOpen(false);
        setProfileOpen(false);
        setMobileMenuOpen(false);
      }
    };
    const onMouseDown = (e: MouseEvent) => {
      if (a11yRef.current && !a11yRef.current.contains(e.target as Node)) {
        setA11yOpen(false);
      }
      if (profileRef.current && !profileRef.current.contains(e.target as Node)) {
        setProfileOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('mousedown', onMouseDown);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('mousedown', onMouseDown);
    };
  }, []);

  const sidebarItems: {
    id: ScreenId;
    label: string;
    icon: React.FC<{ className?: string; strokeWidth?: number }>;
    badge?: string;
  }[] = [
    { id: 'welcome', label: t.nav.home, icon: Home },
    { id: 'schemes', label: t.nav.discoverSchemes, icon: Compass },
    { id: 'eligibility', label: t.nav.checkEligibility, icon: ClipboardCheck },
    {
      id: 'applications',
      label: t.nav.myApplications,
      icon: FolderCheck,
      badge: applicationsCount > 0 ? String(applicationsCount) : undefined,
    },
    {
      id: 'documents',
      label: t.nav.myDocuments,
      icon: FileText,
      badge:
        requiredDocsCount > 0 ? `${docsReadyCount}/${requiredDocsCount}` : undefined,
    },
    { id: 'help', label: t.nav.helpSupport, icon: HelpCircle },
  ];

  const isNavItemActive = (id: ScreenId) => {
    if (id === 'schemes' && activeScreen === 'scheme-detail') return true;
    return activeScreen === id;
  };

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    if (
      !draftProfile.name.trim() ||
      !draftProfile.state.trim() ||
      !draftProfile.district.trim()
    ) {
      setProfileError(true);
      return;
    }
    setProfileError(false);
    onSaveCitizenProfile({
      ...draftProfile,
      name: draftProfile.name.trim(),
      district: draftProfile.district.trim(),
      villageOrArea:
        draftProfile.villageOrArea.trim() || draftProfile.district.trim(),
      phone: draftProfile.phone.trim() || '98XXX-XX000',
    });
    setEditingProfile(false);
  };

  const a11yActive =
    accessibility.highContrast ||
    accessibility.simpleMode ||
    accessibility.textSize !== 'normal';

  return (
    <div className="min-h-screen flex flex-col bg-[#F5F7F2] text-[#26343B] overflow-x-clip">
      {/* Top Bar */}
      <header className="sticky top-0 z-40 h-16 bg-white border-b border-[#E6EBE5]">
        <div className="max-w-[1440px] mx-auto h-full px-2.5 min-[360px]:px-3 sm:px-6 flex items-center justify-between gap-1.5 sm:gap-4">
          {/* Left: Mobile Drawer Trigger + Brand */}
          <div className="flex items-center gap-1.5 sm:gap-2.5 min-w-0">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-label={t.nav.menu}
              className="lg:hidden w-9 h-9 min-[360px]:w-10 min-[360px]:h-10 rounded-lg border border-[#E6EBE5] bg-white hover:bg-[#F5F7F2] flex items-center justify-center text-[#26343B] transition-colors cursor-pointer shrink-0"
            >
              <Menu className="w-5 h-5" strokeWidth={1.5} aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={() => onNavigate('welcome')}
              className="flex items-center gap-1.5 min-[360px]:gap-2 sm:gap-2.5 text-left rounded-lg py-1 cursor-pointer shrink-0"
            >
              <BrandEmblem className="w-6 h-6 min-[360px]:w-7 min-[360px]:h-7 sm:w-8 sm:h-8 shrink-0" />
              <span className="text-[13px] min-[360px]:text-[15px] sm:text-[18px] font-semibold tracking-[-0.01em] text-[#173B35] whitespace-nowrap">
                JanSahayak
              </span>
            </button>
          </div>

          {/* Right Utility Controls */}
          <div className="flex items-center gap-1 min-[360px]:gap-1.5 sm:gap-2 shrink-0">
            {/* Language Switcher */}
            <div
              role="group"
              aria-label={t.nav.languageLabel}
              className="flex items-center gap-0.5 sm:gap-1 p-0.5 min-[360px]:p-1 bg-[#F5F7F2] rounded-lg border border-[#E6EBE5]"
            >
              {LANGUAGES.map((lang) => {
                const active = language === lang.code;
                return (
                  <button
                    key={lang.code}
                    type="button"
                    onClick={() => onSelectLanguage(lang.code)}
                    aria-pressed={active}
                    aria-label={lang.label}
                    className={`h-7 px-1 min-[360px]:px-1.5 sm:px-2.5 rounded-md text-[11px] min-[360px]:text-xs font-medium transition-colors whitespace-nowrap cursor-pointer ${
                      active
                        ? 'bg-[#173B35] text-white'
                        : 'text-[#68777B] hover:text-[#26343B] hover:bg-white'
                    }`}
                  >
                    {lang.code === 'en' ? (
                      <>
                        <span className="sm:hidden">EN</span>
                        <span className="hidden sm:inline">English</span>
                      </>
                    ) : (
                      lang.label
                    )}
                  </button>
                );
              })}
            </div>

            {/* Accessibility Popover */}
            <div ref={a11yRef} className="relative">
              <button
                type="button"
                onClick={() => {
                  setProfileOpen(false);
                  setA11yOpen((prev) => !prev);
                }}
                aria-expanded={a11yOpen}
                aria-label={t.nav.accessibilityLabel}
                className={`h-9 min-[360px]:h-10 sm:h-9 px-2 min-[360px]:px-2.5 sm:px-3 rounded-lg border text-xs font-medium inline-flex items-center justify-center gap-2 cursor-pointer transition-colors ${
                  a11yActive
                    ? 'bg-[#173B35] border-[#173B35] text-white'
                    : 'bg-white border-[#E6EBE5] text-[#26343B] hover:bg-[#F5F7F2]'
                }`}
              >
                <SlidersHorizontal
                  className={`w-4 h-4 shrink-0 ${
                    a11yActive ? 'text-white' : 'text-[#68777B]'
                  }`}
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
                <span className="hidden md:inline">{t.nav.accessibilityLabel}</span>
              </button>

              {a11yOpen && (
                <div className="fixed inset-x-4 top-20 sm:absolute sm:inset-x-auto sm:right-0 sm:top-full sm:mt-2 sm:w-80 bg-white rounded-xl border border-[#E6EBE5] shadow-[0_8px_24px_rgba(23,59,53,0.08)] p-4 space-y-4 z-50 max-h-[80vh] overflow-y-auto">
                  <div className="flex items-center justify-between border-b border-[#E6EBE5] pb-3">
                    <p className="text-sm font-semibold text-[#26343B]">
                      {t.accessibility.title}
                    </p>
                    <button
                      type="button"
                      onClick={() => setA11yOpen(false)}
                      aria-label={t.common.close}
                      className="w-8 h-8 rounded-lg hover:bg-[#F5F7F2] flex items-center justify-center text-[#68777B] cursor-pointer"
                    >
                      <X className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
                    </button>
                  </div>

                  {/* Text Size */}
                  <div className="space-y-2">
                    <p className="text-xs font-medium text-[#68777B]">
                      {t.accessibility.textSize}
                    </p>
                    <div className="grid grid-cols-3 gap-2">
                      {(
                        [
                          { id: 'normal', label: t.accessibility.normal },
                          { id: 'large', label: t.accessibility.large },
                          { id: 'xlarge', label: t.accessibility.xlarge },
                        ] as { id: TextSizeSetting; label: string }[]
                      ).map((opt) => {
                        const active = accessibility.textSize === opt.id;
                        return (
                          <button
                            key={opt.id}
                            type="button"
                            onClick={() =>
                              onUpdateAccessibility({ textSize: opt.id })
                            }
                            aria-pressed={active}
                            className={`h-9 px-2 rounded-lg border text-xs font-medium transition-colors cursor-pointer ${
                              active
                                ? 'bg-[#173B35] border-[#173B35] text-white'
                                : 'bg-[#F5F7F2] border-[#E6EBE5] text-[#26343B] hover:border-[#21865D]'
                            }`}
                          >
                            {opt.label}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Simple Reading Mode */}
                  <button
                    type="button"
                    onClick={() =>
                      onUpdateAccessibility({
                        simpleMode: !accessibility.simpleMode,
                      })
                    }
                    aria-pressed={accessibility.simpleMode}
                    className="w-full p-3 rounded-lg border border-[#E6EBE5] bg-[#F5F7F2] hover:border-[#21865D] flex items-start justify-between gap-3 text-left transition-colors cursor-pointer"
                  >
                    <div>
                      <p className="text-xs font-semibold text-[#26343B]">
                        {t.accessibility.simpleMode}
                      </p>
                      <p className="text-xs text-[#68777B] mt-0.5">
                        {t.accessibility.simpleModeDesc}
                      </p>
                    </div>
                    <span
                      className={`px-2 py-0.5 rounded text-xs font-medium shrink-0 ${
                        accessibility.simpleMode
                          ? 'bg-[#21865D] text-white'
                          : 'bg-white border border-[#E6EBE5] text-[#68777B]'
                      }`}
                    >
                      {accessibility.simpleMode
                        ? t.accessibility.on
                        : t.accessibility.off}
                    </span>
                  </button>

                  {/* High Contrast Mode */}
                  <button
                    type="button"
                    onClick={() =>
                      onUpdateAccessibility({
                        highContrast: !accessibility.highContrast,
                      })
                    }
                    aria-pressed={accessibility.highContrast}
                    className="w-full p-3 rounded-lg border border-[#E6EBE5] bg-[#F5F7F2] hover:border-[#173B35] flex items-start justify-between gap-3 text-left transition-colors cursor-pointer"
                  >
                    <div>
                      <p className="text-xs font-semibold text-[#26343B]">
                        {t.accessibility.highContrast}
                      </p>
                      <p className="text-xs text-[#68777B] mt-0.5">
                        {t.accessibility.highContrastDesc}
                      </p>
                    </div>
                    <span
                      className={`px-2 py-0.5 rounded text-xs font-medium shrink-0 ${
                        accessibility.highContrast
                          ? 'bg-[#173B35] text-white'
                          : 'bg-white border border-[#E6EBE5] text-[#68777B]'
                      }`}
                    >
                      {accessibility.highContrast
                        ? t.accessibility.on
                        : t.accessibility.off}
                    </span>
                  </button>

                  {/* Reset Demo */}
                  <button
                    type="button"
                    onClick={() => {
                      setA11yOpen(false);
                      onRequestResetDemo();
                    }}
                    className="w-full h-9 px-3 rounded-lg border border-[#E6EBE5] hover:bg-red-50 hover:border-red-200 text-xs font-medium text-red-700 inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
                  >
                    <RotateCcw className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
                    <span>{t.accessibility.resetDemo}</span>
                  </button>
                </div>
              )}
            </div>

            {/* Help Button */}
            <button
              type="button"
              onClick={() => onNavigate('help')}
              aria-label={t.nav.helpLabel}
              className={`hidden sm:inline-flex h-9 px-3 rounded-lg border text-xs font-medium items-center gap-2 cursor-pointer transition-colors ${
                activeScreen === 'help'
                  ? 'bg-[#EEF2EC] border-[#173B35]/20 text-[#173B35]'
                  : 'bg-white border-[#E6EBE5] text-[#26343B] hover:bg-[#F5F7F2]'
              }`}
            >
              <HelpCircle
                className="w-4 h-4 shrink-0 text-[#68777B]"
                strokeWidth={1.5}
                aria-hidden="true"
              />
              <span>{t.nav.helpLabel}</span>
            </button>

            {/* Profile Menu */}
            <div ref={profileRef} className="relative">
              <button
                type="button"
                onClick={() => {
                  setA11yOpen(false);
                  setProfileOpen((prev) => !prev);
                }}
                aria-expanded={profileOpen}
                aria-label={t.nav.profileLabel}
                className="hidden sm:inline-flex h-9 pl-2 pr-2.5 rounded-lg border border-[#E6EBE5] bg-white hover:bg-[#F5F7F2] items-center gap-2 transition-colors cursor-pointer"
              >
                <span className="w-6 h-6 rounded-md bg-[#173B35] text-white text-xs font-medium flex items-center justify-center shrink-0">
                  {citizen.name.charAt(0).toUpperCase()}
                </span>
                <span className="hidden md:inline text-xs font-medium text-[#26343B] max-w-[100px] truncate">
                  {citizen.name}
                </span>
                <ChevronDown
                  className="hidden sm:block w-4 h-4 text-[#68777B]"
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
              </button>

              {profileOpen && (
                <div className="fixed inset-x-4 top-20 sm:absolute sm:inset-x-auto sm:right-0 sm:top-full sm:mt-2 sm:w-96 bg-white rounded-xl border border-[#E6EBE5] shadow-[0_8px_24px_rgba(23,59,53,0.08)] p-4 space-y-4 z-50 max-h-[80vh] overflow-y-auto">
                  <div className="flex items-start justify-between gap-2 border-b border-[#E6EBE5] pb-3">
                    <div>
                      <p className="text-sm font-semibold text-[#26343B]">
                        {t.profileMenu.title}
                      </p>
                      <p className="text-xs text-[#68777B]">
                        {t.profileMenu.subtitle}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setProfileOpen(false)}
                      aria-label={t.common.close}
                      className="w-8 h-8 rounded-lg hover:bg-[#F5F7F2] flex items-center justify-center text-[#68777B] cursor-pointer"
                    >
                      <X className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
                    </button>
                  </div>

                  {/* Quick Demo Persona Switcher */}
                  <div className="space-y-2">
                    <p className="text-xs font-medium text-[#68777B]">
                      {t.profileMenu.switchPersona}
                    </p>
                    <div className="space-y-2">
                      {DEMO_PERSONAS.map((persona) => {
                        const active = citizen.id === persona.id;
                        return (
                          <button
                            key={persona.id}
                            type="button"
                            onClick={() => {
                              setEditingProfile(false);
                              onSwitchPersona(persona.id);
                              setProfileOpen(false);
                            }}
                            className={`w-full px-3 py-2.5 rounded-lg border text-left flex items-center justify-between gap-2 cursor-pointer transition-colors ${
                              active
                                ? 'bg-[#173B35] border-[#173B35] text-white'
                                : 'bg-[#F5F7F2] border-[#E6EBE5] text-[#26343B] hover:border-[#21865D]'
                            }`}
                          >
                            <div className="min-w-0">
                              <p className="text-xs font-semibold truncate">
                                {persona.citizen.name} · {persona.badge[language]}
                              </p>
                              <p
                                className={`text-xs truncate ${
                                  active ? 'text-white/80' : 'text-[#68777B]'
                                }`}
                              >
                                {persona.citizen.roleLabel[language]}
                              </p>
                            </div>
                            {active && (
                              <Check
                                className="w-4 h-4 text-[#F2B544] shrink-0"
                                strokeWidth={1.5}
                                aria-hidden="true"
                              />
                            )}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Active Profile Details / Editor */}
                  {!editingProfile ? (
                    <div className="rounded-lg bg-[#F5F7F2] border border-[#E6EBE5] p-3.5 space-y-2 text-xs">
                      <div className="flex items-center justify-between">
                        <span className="font-semibold text-[#26343B]">
                          {t.profileMenu.currentProfile}
                        </span>
                        <button
                          type="button"
                          onClick={() => {
                            setDraftProfile(citizen);
                            setProfileError(false);
                            setEditingProfile(true);
                          }}
                          className="text-xs font-medium text-[#21865D] hover:underline cursor-pointer"
                        >
                          {t.profileMenu.editProfile}
                        </button>
                      </div>
                      <p className="text-[#26343B] font-medium">
                        {citizen.name} · {citizen.villageOrArea}
                      </p>
                      <p className="text-[#68777B]">
                        {citizen.district}, {citizen.state} · {citizen.phone}
                      </p>
                    </div>
                  ) : (
                    <form
                      onSubmit={handleSaveProfile}
                      className="rounded-lg bg-[#F5F7F2] border border-[#E6EBE5] p-3.5 space-y-3"
                    >
                      <label className="block space-y-1">
                        <span className="text-xs font-medium text-[#26343B]">
                          {t.profileMenu.name}
                        </span>
                        <input
                          type="text"
                          value={draftProfile.name}
                          onChange={(e) =>
                            setDraftProfile({ ...draftProfile, name: e.target.value })
                          }
                          className="w-full h-9 px-3 py-1.5 rounded-lg border border-[#E6EBE5] bg-white text-xs"
                        />
                      </label>

                      <div className="grid grid-cols-2 gap-2">
                        <label className="block space-y-1">
                          <span className="text-xs font-medium text-[#26343B]">
                            {t.profileMenu.state}
                          </span>
                          <select
                            value={draftProfile.state}
                            onChange={(e) =>
                              setDraftProfile({
                                ...draftProfile,
                                state: e.target.value,
                              })
                            }
                            className="w-full h-9 px-2 py-1.5 rounded-lg border border-[#E6EBE5] bg-white text-xs"
                          >
                            {INDIAN_STATES.map((st) => (
                              <option key={st} value={st}>
                                {st}
                              </option>
                            ))}
                          </select>
                        </label>
                        <label className="block space-y-1">
                          <span className="text-xs font-medium text-[#26343B]">
                            {t.profileMenu.district}
                          </span>
                          <input
                            type="text"
                            value={draftProfile.district}
                            onChange={(e) =>
                              setDraftProfile({
                                ...draftProfile,
                                district: e.target.value,
                              })
                            }
                            className="w-full h-9 px-2.5 py-1.5 rounded-lg border border-[#E6EBE5] bg-white text-xs"
                          />
                        </label>
                      </div>

                      <div className="grid grid-cols-2 gap-2">
                        <label className="block space-y-1">
                          <span className="text-xs font-medium text-[#26343B]">
                            {t.profileMenu.village}
                          </span>
                          <input
                            type="text"
                            value={draftProfile.villageOrArea}
                            onChange={(e) =>
                              setDraftProfile({
                                ...draftProfile,
                                villageOrArea: e.target.value,
                              })
                            }
                            className="w-full h-9 px-2.5 py-1.5 rounded-lg border border-[#E6EBE5] bg-white text-xs"
                          />
                        </label>
                        <label className="block space-y-1">
                          <span className="text-xs font-medium text-[#26343B]">
                            {t.profileMenu.phone}
                          </span>
                          <input
                            type="tel"
                            value={draftProfile.phone}
                            onChange={(e) =>
                              setDraftProfile({
                                ...draftProfile,
                                phone: e.target.value,
                              })
                            }
                            className="w-full h-9 px-2.5 py-1.5 rounded-lg border border-[#E6EBE5] bg-white text-xs font-mono-tabular"
                          />
                        </label>
                      </div>

                      {profileError && (
                        <p className="text-xs font-medium text-red-700">
                          {t.profileMenu.validationError}
                        </p>
                      )}

                      <div className="flex items-center gap-2 pt-1">
                        <button
                          type="submit"
                          className="flex-1 h-9 rounded-lg bg-[#173B35] text-white text-xs font-medium cursor-pointer"
                        >
                          {t.profileMenu.saveProfile}
                        </button>
                        <button
                          type="button"
                          onClick={() => setEditingProfile(false)}
                          className="h-9 px-3 rounded-lg border border-[#E6EBE5] bg-white text-xs font-medium text-[#68777B] cursor-pointer"
                        >
                          {t.profileMenu.cancel}
                        </button>
                      </div>
                    </form>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </header>

      {/* Main App Grid */}
      <div className="flex-1 max-w-[1440px] w-full mx-auto flex">
        {/* Desktop Sidebar */}
        <aside
          aria-label={t.nav.sidebarAria}
          className="hidden lg:flex flex-col justify-between w-64 shrink-0 bg-white border-r border-[#E6EBE5] sticky top-16 h-[calc(100vh-4rem)] p-4"
        >
          <div>
            <nav className="space-y-1">
              {sidebarItems.map((item) => {
                const Icon = item.icon;
                const active = isNavItemActive(item.id);
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => onNavigate(item.id)}
                    aria-current={active ? 'page' : undefined}
                    className={`w-full h-9 px-3 rounded-lg flex items-center justify-between gap-2 text-sm transition-colors cursor-pointer ${
                      active
                        ? 'bg-[#EEF2EC] text-[#173B35] font-semibold border border-[#173B35]/12'
                        : 'text-[#68777B] font-medium hover:bg-[#F5F7F2] hover:text-[#26343B] border border-transparent'
                    }`}
                  >
                    <span className="flex items-center gap-2.5 min-w-0">
                      <Icon
                        className={`w-4 h-4 shrink-0 ${
                          active ? 'text-[#173B35]' : 'text-[#68777B]'
                        }`}
                        strokeWidth={1.5}
                        aria-hidden="true"
                      />
                      <span className="truncate">{item.label}</span>
                    </span>
                    {item.badge && (
                      <span
                        className={`text-xs font-mono-tabular shrink-0 ${
                          active ? 'text-[#173B35]' : 'text-[#68777B]'
                        }`}
                      >
                        {item.badge}
                      </span>
                    )}
                  </button>
                );
              })}
            </nav>

            <div className="mt-6 pt-4 border-t border-[#E6EBE5]">
              <button
                type="button"
                onClick={() => onNavigate('case-study')}
                aria-current={activeScreen === 'case-study' ? 'page' : undefined}
                className={`w-full h-9 px-3 rounded-lg flex items-center gap-2.5 text-sm transition-colors cursor-pointer ${
                  activeScreen === 'case-study'
                    ? 'bg-[#EEF2EC] text-[#173B35] font-semibold border border-[#173B35]/12'
                    : 'text-[#68777B] font-medium hover:bg-[#F5F7F2] hover:text-[#26343B] border border-transparent'
                }`}
              >
                <BookOpen
                  className={`w-4 h-4 shrink-0 ${
                    activeScreen === 'case-study' ? 'text-[#173B35]' : 'text-[#68777B]'
                  }`}
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
                <span>{t.nav.caseStudy}</span>
              </button>
            </div>
          </div>

          {/* Quiet Prototype Tag */}
          <div className="pt-4 border-t border-[#E6EBE5] space-y-1 px-1">
            <div className="flex items-center gap-2 text-xs font-medium text-[#173B35]">
              <ShieldCheck
                className="w-4 h-4 text-[#68777B] shrink-0"
                strokeWidth={1.5}
                aria-hidden="true"
              />
              <span>{t.meta.simulatedDemoTag}</span>
            </div>
            <p className="text-xs text-[#68777B] leading-relaxed">
              {t.meta.tagline}
            </p>
          </div>
        </aside>

        {/* Content Column */}
        <div className="flex-1 min-w-0 flex flex-col">
          <main className="flex-1 px-4 sm:px-6 lg:px-8 py-6 md:py-8 pb-24 lg:pb-12 max-w-[1120px] w-full mx-auto">
            {children}
          </main>

          <footer className="border-t border-[#E6EBE5] bg-white pb-20 lg:pb-0">
            <div className="max-w-[1120px] mx-auto px-4 sm:px-6 lg:px-8 py-6">
              {/* Top Section: Category Index */}
              <div className="mb-6">
                <h3 id="footer-categories-heading" className="text-xs font-semibold text-[#64748B] mb-3">
                  {t.footer.categoriesTitle}
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-2">
                  {Object.entries(t.categories)
                    .sort(([a], [b]) => a.localeCompare(b))
                    .map(([cat, meta]) => (
                      <a
                        key={cat}
                        href="#"
                        onClick={(e) => {
                          e.preventDefault();
                          onNavigate('schemes');
                        }}
                        className="text-sm text-[#26343B] hover:text-[#173B35] transition-colors"
                      >
                        {meta.title}
                      </a>
                    ))}
                </div>
              </div>

              {/* Divider */}
              <div className="relative py-4 border-t border-[#E6EBE5] mb-6">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-[#E6EBE5]"></div>
                </div>
              </div>

              {/* Main Footer Grid */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8 text-xs text-[#64748B]">
                {/* Disclaimer */}
                <div>
                  <h4 className="text-sm font-semibold text-[#0F172A] mb-2">
                    {t.footer.disclaimerTitle}
                  </h4>
                  <p className="leading-relaxed">
                    {t.footer.disclaimerText}
                  </p>
                </div>

                {/* Privacy */}
                <div>
                  <h4 className="text-sm font-semibold text-[#0F172A] mb-2">
                    {t.footer.privacyTitle}
                  </h4>
                  <p className="leading-relaxed">
                    {t.footer.privacyText}
                  </p>
                </div>

                {/* Support */}
                <div>
                  <h4 className="text-sm font-semibold text-[#0F172A] mb-2">
                    {t.footer.supportTitle}
                  </h4>
                  <ul className="space-y-1.5">
                    <li>
                      <button
                        type="button"
                        onClick={() => onNavigate('help')}
                        className="text-[#68777B] hover:text-[#173B35] hover:underline transition-colors text-left"
                      >
                        {t.footer.links.help}
                      </button>
                    </li>
                    <li>
                      <a
                        href="https://jansahayak-sigma.vercel.app/faq"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[#68777B] hover:text-[#173B35] hover:underline transition-colors flex items-center gap-1.5"
                      >
                        {t.footer.links.faq}
                        <ExternalLink className="w-3 h-3" strokeWidth={1.5} />
                      </a>
                    </li>
                    <li>
                      <a
                        href="https://jansahayak-sigma.vercel.app/contact"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[#68777B] hover:text-[#173B35] hover:underline transition-colors flex items-center gap-1.5"
                      >
                        {t.footer.links.contact}
                        <ExternalLink className="w-3 h-3" strokeWidth={1.5} />
                      </a>
                    </li>
                    <li>
                      <a
                        href="https://jansahayak-sigma.vercel.app/privacy"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[#68777B] hover:text-[#173B35] hover:underline transition-colors flex items-center gap-1.5"
                      >
                        {t.footer.links.privacy}
                        <ExternalLink className="w-3 h-3" strokeWidth={1.5} />
                      </a>
                    </li>
                    <li>
                      <a
                        href="https://jansahayak-sigma.vercel.app/terms"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[#68777B] hover:text-[#173B35] hover:underline transition-colors flex items-center gap-1.5"
                      >
                        {t.footer.links.terms}
                        <ExternalLink className="w-3 h-3" strokeWidth={1.5} />
                      </a>
                    </li>
                  </ul>
                </div>
              </div>

              {/* Language Switcher at Bottom */}
              <div className="mt-8 pt-4 border-t border-[#E6EBE5] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2">
                <span className="text-xs text-[#68777B]">
                  {t.home.trustBadges}
                </span>
                <div className="flex items-center gap-2">
                  <span className="text-xs text-[#68777B]">{t.nav.languageLabel}:</span>
                  <div className="flex gap-1">
                    {LANGUAGES.map((lang, idx) => (
                      <React.Fragment key={lang.code}>
                        {idx > 0 && (
                          <span className="text-xs text-[#E6EBE5]" aria-hidden="true">·</span>
                        )}
                        <button
                          type="button"
                          onClick={() => onSelectLanguage(lang.code)}
                          className={`px-2.5 py-0.5 rounded text-xs font-medium transition-colors cursor-pointer ${
                            language === lang.code
                              ? 'bg-[#173B35] text-white'
                              : 'bg-[#F5F7F2] text-[#68777B] hover:bg-[#EEF2EC]'
                          }`}
                        >
                          {lang.label}
                        </button>
                      </React.Fragment>
                    ))}
                  </div>
                </div>
              </div>

              {/* Independent Notice */}
              <p className="mt-4 text-xs text-[#68777B] text-center">
                {t.meta.independentNotice}
              </p>
            </div>
          </footer>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={t.nav.menu}
          onClick={(e) => {
            if (e.target === e.currentTarget) setMobileMenuOpen(false);
          }}
          className="lg:hidden fixed inset-0 z-[60] bg-black/50 backdrop-blur-[1px] flex"
        >
          <div className="w-72 max-w-[85vw] bg-white h-full border-r border-[#E6EBE5] p-4 flex flex-col justify-between overflow-y-auto">
            <div className="space-y-4">
              <div className="flex items-center justify-between border-b border-[#E6EBE5] pb-3">
                <div className="flex items-center gap-2.5">
                  <BrandEmblem className="w-7 h-7" />
                  <span className="font-semibold text-[#173B35]">JanSahayak</span>
                </div>
                <button
                  type="button"
                  onClick={() => setMobileMenuOpen(false)}
                  aria-label={t.nav.closeMenu}
                  className="w-10 h-10 rounded-lg border border-[#E6EBE5] flex items-center justify-center text-[#26343B] cursor-pointer"
                >
                  <X className="w-5 h-5" strokeWidth={1.5} aria-hidden="true" />
                </button>
              </div>

              <div className="space-y-1">
                {sidebarItems.map((item) => {
                  const Icon = item.icon;
                  const active = isNavItemActive(item.id);
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => {
                        setMobileMenuOpen(false);
                        onNavigate(item.id);
                      }}
                      className={`w-full h-11 px-3 rounded-lg flex items-center justify-between gap-2 text-sm cursor-pointer transition-colors ${
                        active
                          ? 'bg-[#EEF2EC] text-[#173B35] font-semibold'
                          : 'text-[#68777B] font-medium hover:bg-[#F5F7F2] hover:text-[#26343B]'
                      }`}
                    >
                      <span className="flex items-center gap-2.5">
                        <Icon className="w-4 h-4 shrink-0" strokeWidth={1.5} aria-hidden="true" />
                        <span>{item.label}</span>
                      </span>
                      {item.badge && (
                        <span className="text-xs font-mono-tabular">
                          {item.badge}
                        </span>
                      )}
                    </button>
                  );
                })}
                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onNavigate('case-study');
                  }}
                  className="w-full h-11 px-3 rounded-lg flex items-center gap-2.5 text-sm font-medium text-[#68777B] hover:bg-[#F5F7F2] hover:text-[#173B35] cursor-pointer"
                >
                  <BookOpen className="w-4 h-4 shrink-0" strokeWidth={1.5} aria-hidden="true" />
                  <span>{t.nav.caseStudy}</span>
                </button>
              </div>
            </div>

            <div className="pt-3 border-t border-[#E6EBE5] text-xs text-[#68777B]">
              {t.meta.independentNotice}
            </div>
          </div>
        </div>
      )}

      {/* Mobile Bottom 4-Tab Bar */}
      <nav
        aria-label={t.nav.mobileNavAria}
        className="lg:hidden fixed bottom-0 left-0 right-0 z-40 h-16 bg-white border-t border-[#E6EBE5]"
      >
        <div className="grid grid-cols-4 h-full max-w-md mx-auto">
          <button
            type="button"
            onClick={() => onNavigate('welcome')}
            aria-current={activeScreen === 'welcome' ? 'page' : undefined}
            className={`flex flex-col items-center justify-center min-h-[44px] px-1 cursor-pointer ${
              activeScreen === 'welcome'
                ? 'text-[#173B35] font-semibold'
                : 'text-[#68777B] font-medium'
            }`}
          >
            <Home className="w-5 h-5" strokeWidth={1.5} aria-hidden="true" />
            <span className="text-xs mt-0.5">{t.nav.home}</span>
          </button>

          <button
            type="button"
            onClick={() => onNavigate('schemes')}
            aria-current={
              activeScreen === 'schemes' || activeScreen === 'scheme-detail'
                ? 'page'
                : undefined
            }
            className={`flex flex-col items-center justify-center min-h-[44px] px-1 cursor-pointer ${
              activeScreen === 'schemes' || activeScreen === 'scheme-detail'
                ? 'text-[#173B35] font-semibold'
                : 'text-[#68777B] font-medium'
            }`}
          >
            <Compass className="w-5 h-5" strokeWidth={1.5} aria-hidden="true" />
            <span className="text-xs mt-0.5">{t.nav.schemesShort}</span>
          </button>

          <button
            type="button"
            onClick={() => onNavigate('applications')}
            aria-current={activeScreen === 'applications' ? 'page' : undefined}
            className={`flex flex-col items-center justify-center min-h-[44px] px-1 cursor-pointer ${
              activeScreen === 'applications'
                ? 'text-[#173B35] font-semibold'
                : 'text-[#68777B] font-medium'
            }`}
          >
            <FolderCheck className="w-5 h-5" strokeWidth={1.5} aria-hidden="true" />
            <span className="text-xs mt-0.5">{t.nav.applicationsShort}</span>
          </button>

          <button
            type="button"
            onClick={() => setProfileOpen((prev) => !prev)}
            className="flex flex-col items-center justify-center min-h-[44px] px-1 text-[#68777B] font-medium hover:text-[#173B35] cursor-pointer"
          >
            <UserCheck className="w-5 h-5" strokeWidth={1.5} aria-hidden="true" />
            <span className="text-xs mt-0.5">{t.nav.profile}</span>
          </button>
        </div>
      </nav>
    </div>
  );
};

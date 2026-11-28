import React, { useEffect, useRef, useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  Bell,
  Check,
  CheckCircle2,
  Clock,
  Compass,
  Copy,
  FileSearch,
  HelpCircle,
  MessageSquare,
  Printer,
  ShieldAlert,
  Smartphone,
  XCircle,
} from 'lucide-react';
import {
  ApplicationEntry,
  ApplicationStageStatus,
  CitizenProfile,
  DocumentId,
  Language,
  UploadedDocument,
} from '../../types/app';
import { formatSchemeTitle, SCHEMES } from '../../data/schemes';
import { TRANSLATIONS } from '../../i18n';
import { DemoReceiptModal } from '../ui/DemoReceiptModal';
import { ListenButton } from '../ui/ListenButton';

interface ApplicationsScreenProps {
  language: Language;
  citizen: CitizenProfile;
  applications: ApplicationEntry[];
  selectedApplicationId: string;
  documents: Partial<Record<DocumentId, UploadedDocument>>;
  onSelectApplication: (appId: string) => void;
  onChangeApplicationStatus: (
    appId: string,
    status: ApplicationStageStatus
  ) => void;
  onCopyId: () => void;
  onLoadSampleApplication: () => void;
  onOpenDocumentsForScheme: (schemeId: string) => void;
  onOpenSchemeDetails: (schemeId: string) => void;
  onOpenHelp: () => void;
  onDiscoverSchemes: () => void;
}

const SIMULATOR_STATUSES: ApplicationStageStatus[] = [
  'draft',
  'documents_ready',
  'submitted',
  'under_review',
  'approved',
  'action_required',
  'rejected',
];

export const ApplicationsScreen: React.FC<ApplicationsScreenProps> = ({
  language,
  citizen,
  applications,
  selectedApplicationId,
  documents,
  onSelectApplication,
  onChangeApplicationStatus,
  onCopyId,
  onLoadSampleApplication,
  onOpenDocumentsForScheme,
  onOpenSchemeDetails,
  onOpenHelp,
  onDiscoverSchemes,
}) => {
  const t = TRANSLATIONS[language];
  const [copiedId, setCopiedId] = useState(false);
  const [showReceiptModal, setShowReceiptModal] = useState(false);
  const [reminders, setReminders] = useState<{ sms: boolean; whatsapp: boolean }>(() => {
    try {
      const saved = window.localStorage.getItem('jansahayak_reminders_v1');
      if (saved) return JSON.parse(saved);
    } catch {
      // ignore storage errors
    }
    return { sms: true, whatsapp: false };
  });
  const copyTimerRef = useRef<number | null>(null);

  const toggleReminder = (channel: 'sms' | 'whatsapp') => {
    setReminders((prev) => {
      const next = { ...prev, [channel]: !prev[channel] };
      try {
        window.localStorage.setItem('jansahayak_reminders_v1', JSON.stringify(next));
      } catch {
        // ignore
      }
      return next;
    });
  };

  useEffect(() => {
    return () => {
      if (copyTimerRef.current) window.clearTimeout(copyTimerRef.current);
    };
  }, []);

  if (applications.length === 0) {
    return (
      <div className="max-w-2xl mx-auto bg-white rounded-2xl border border-[#E6EBE5] p-8 sm:p-10 text-center space-y-5">
        <div className="w-14 h-14 rounded-2xl bg-[#F5F7F2] border border-[#E6EBE5] text-[#173B35] flex items-center justify-center mx-auto">
          <FileSearch className="w-7 h-7" aria-hidden="true" />
        </div>
        <div className="space-y-2">
          <h1 className="text-2xl font-medium tracking-[-0.015em] text-[#26343B]">
            {t.applications.emptyTitle}
          </h1>
          <p className="text-sm text-[#68777B] leading-relaxed">
            {t.applications.emptyDesc}
          </p>
        </div>
        <div className="flex flex-col sm:flex-row justify-center gap-3 pt-2">
          <button
            type="button"
            onClick={onDiscoverSchemes}
            className="min-h-[48px] px-6 py-2.5 rounded-xl bg-[#173B35] hover:bg-[#112C27] text-white text-sm font-semibold inline-flex items-center justify-center gap-2 cursor-pointer"
          >
            <Compass className="w-4 h-4" aria-hidden="true" />
            <span>{t.applications.startDiscoverCta}</span>
          </button>
          <button
            type="button"
            onClick={onLoadSampleApplication}
            className="min-h-[48px] px-5 py-2.5 rounded-xl border border-[#E6EBE5] bg-white hover:bg-[#F5F7F2] text-[#26343B] text-sm font-semibold cursor-pointer"
          >
            {t.applications.loadSampleCta}
          </button>
        </div>
      </div>
    );
  }

  const activeApp =
    applications.find((a) => a.id === selectedApplicationId) || applications[0];
  const scheme =
    SCHEMES.find((s) => s.id === activeApp.schemeId) || SCHEMES[0];
  const statusInfo = t.applications.statuses[activeApp.status];

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(activeApp.referenceNumber);
      setCopiedId(true);
      onCopyId();
      if (copyTimerRef.current) window.clearTimeout(copyTimerRef.current);
      copyTimerRef.current = window.setTimeout(() => setCopiedId(false), 1800);
    } catch {
      setCopiedId(false);
    }
  };

  // Compute states for the 5 prompt timeline stages
  type StageVisualState = 'completed' | 'current' | 'upcoming';
  const stageStates: Record<
    'started' | 'docs_prepared' | 'submitted' | 'under_review' | 'decision',
    StageVisualState
  > = {
    started:
      activeApp.status === 'draft' ? 'current' : 'completed',
    docs_prepared:
      activeApp.status === 'draft'
        ? 'upcoming'
        : activeApp.status === 'documents_ready'
        ? 'current'
        : 'completed',
    submitted:
      activeApp.status === 'draft' || activeApp.status === 'documents_ready'
        ? 'upcoming'
        : activeApp.status === 'submitted'
        ? 'current'
        : 'completed',
    under_review:
      activeApp.status === 'under_review'
        ? 'current'
        : activeApp.status === 'approved' ||
          activeApp.status === 'action_required' ||
          activeApp.status === 'rejected'
        ? 'completed'
        : 'upcoming',
    decision:
      activeApp.status === 'approved' ||
      activeApp.status === 'action_required' ||
      activeApp.status === 'rejected'
        ? 'current'
        : 'upcoming',
  };

  const timelineItems: {
    key: 'started' | 'docs_prepared' | 'submitted' | 'under_review' | 'decision';
    title: string;
    desc: string;
    state: StageVisualState;
  }[] = [
    {
      key: 'started',
      title: t.applications.stages.started.title,
      desc: t.applications.stages.started.desc,
      state: stageStates.started,
    },
    {
      key: 'docs_prepared',
      title: t.applications.stages.docs_prepared.title,
      desc: t.applications.stages.docs_prepared.desc,
      state: stageStates.docs_prepared,
    },
    {
      key: 'submitted',
      title: t.applications.stages.submitted.title,
      desc: t.applications.stages.submitted.desc,
      state: stageStates.submitted,
    },
    {
      key: 'under_review',
      title: t.applications.stages.under_review.title,
      desc: t.applications.stages.under_review.desc,
      state: stageStates.under_review,
    },
    {
      key: 'decision',
      title: t.applications.stages.decision.title,
      desc: t.applications.stages.decision.desc,
      state: stageStates.decision,
    },
  ];

  const formatDate = (iso: string) =>
    new Date(iso).toLocaleString(
      language === 'en' ? 'en-IN' : language === 'mr' ? 'mr-IN' : 'hi-IN',
      { dateStyle: 'medium', timeStyle: 'short' }
    );

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div className="space-y-1.5">
          <h1 className="text-2xl sm:text-[32px] font-medium tracking-[-0.015em] leading-[1.18] text-[#26343B]">
            {t.applications.heading}
          </h1>
          <p className="text-sm text-[#68777B] max-w-2xl">
            {t.applications.subtitle}
          </p>
        </div>

        <button
          type="button"
          onClick={onDiscoverSchemes}
          className="self-start sm:self-auto h-11 px-4 rounded-lg border border-[#E6EBE5] bg-white hover:bg-[#F5F7F2] text-sm font-medium text-[#173B35] inline-flex items-center gap-2 transition-colors cursor-pointer"
        >
          <Compass className="w-4 h-4 text-[#68777B]" strokeWidth={1.5} aria-hidden="true" />
          <span>{t.applications.actions.newApplication}</span>
        </button>
      </div>

      {/* Independent Prototype Distinction Notice */}
      <div className="bg-white rounded-xl border border-[#E6EBE5] px-4 py-3 flex items-start gap-2.5">
        <ShieldAlert
          className="w-4 h-4 text-[#173B35] shrink-0 mt-0.5"
          strokeWidth={1.5}
          aria-hidden="true"
        />
        <p className="text-xs sm:text-sm text-[#26343B] font-medium">
          {t.meta.independentNotice}
        </p>
      </div>

      {/* Application Selector Strip (when multiple apps exist) */}
      {applications.length > 1 && (
        <div className="space-y-2">
          <p className="text-xs font-medium text-[#68777B]">
            {t.applications.listTitle} ({applications.length})
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {applications.map((app) => {
              const s = SCHEMES.find((sc) => sc.id === app.schemeId) || SCHEMES[0];
              const active = app.id === activeApp.id;
              return (
                <button
                  key={app.id}
                  type="button"
                  onClick={() => onSelectApplication(app.id)}
                  aria-pressed={active}
                  className={`p-3.5 rounded-xl border text-left transition-colors cursor-pointer space-y-1 ${
                    active
                      ? 'bg-[#173B35] border-[#173B35] text-white'
                      : 'bg-white border-[#E6EBE5] text-[#26343B] hover:border-[#21865D]'
                  }`}
                >
                  <p className="text-xs font-mono-tabular opacity-80">
                    {app.referenceNumber}
                  </p>
                  <p className="text-sm font-bold truncate">{s.title[language]}</p>
                  <p
                    className={`text-xs font-semibold ${
                      active ? 'text-[#F2B544]' : 'text-[#21865D]'
                    }`}
                  >
                    {t.applications.statuses[app.status].label}
                  </p>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Main Application Detail Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left 7 cols: Summary Card + Meaning + Actions */}
        <section className="lg:col-span-7 space-y-5">
          {/* Forest Green Summary Hero */}
          <div className="bg-[#173B35] text-white rounded-2xl p-6 space-y-5">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div className="space-y-1">
                <span className="inline-block px-2 py-0.5 rounded bg-white/10 text-[11px] font-bold text-[#F2B544]">
                  {t.applications.simulatedBadge}
                </span>
                <h2 className="text-xl font-bold pt-1">
                  {formatSchemeTitle(scheme, language)}
                </h2>
              </div>

              <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/10 border border-white/15 text-xs font-bold">
                {activeApp.status === 'approved' ? (
                  <CheckCircle2 className="w-4 h-4 text-[#4ADE80]" aria-hidden="true" />
                ) : activeApp.status === 'action_required' ? (
                  <AlertTriangle className="w-4 h-4 text-[#F2B544]" aria-hidden="true" />
                ) : activeApp.status === 'rejected' ? (
                  <XCircle className="w-4 h-4 text-red-300" aria-hidden="true" />
                ) : (
                  <Clock className="w-4 h-4 text-[#F2B544]" aria-hidden="true" />
                )}
                <span>{statusInfo.label}</span>
              </div>
            </div>

            <dl className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4 border-t border-white/15 text-xs">
              <div>
                <dt className="text-white/70">{t.applications.demoIdLabel}</dt>
                <dd className="mt-1 flex items-center gap-2 font-mono-tabular font-bold text-sm">
                  <span>{activeApp.referenceNumber}</span>
                  <button
                    type="button"
                    onClick={handleCopy}
                    aria-label={t.applications.actions.copyId}
                    className="p-1.5 rounded bg-white/10 hover:bg-white/20 cursor-pointer"
                  >
                    {copiedId ? (
                      <Check className="w-3.5 h-3.5 text-[#4ADE80]" aria-hidden="true" />
                    ) : (
                      <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                    )}
                  </button>
                </dd>
              </div>
              <div>
                <dt className="text-white/70">{t.applications.appliedDateLabel}</dt>
                <dd className="mt-1 font-semibold tabular-nums">
                  {formatDate(activeApp.submittedAt || activeApp.startedAt)}
                </dd>
              </div>
              <div>
                <dt className="text-white/70">{t.applications.lastUpdatedLabel}</dt>
                <dd className="mt-1 font-semibold tabular-nums">
                  {formatDate(activeApp.lastUpdatedAt)}
                </dd>
              </div>
            </dl>
          </div>

          {/* Plain-Language Status Explanation & Next Action */}
          <div
            role="status"
            aria-live="polite"
            className={`rounded-2xl border p-5 sm:p-6 space-y-3.5 ${
              activeApp.status === 'action_required'
                ? 'bg-amber-50 border-amber-300'
                : activeApp.status === 'rejected'
                ? 'bg-red-50 border-red-200'
                : activeApp.status === 'approved'
                ? 'bg-emerald-50 border-emerald-200'
                : 'bg-white border-[#E6EBE5]'
            }`}
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="text-xs font-medium text-[#173B35]">
                {t.applications.statusLabel} · {statusInfo.label}
              </p>
              <ListenButton
                text={`${statusInfo.label}. ${statusInfo.explanation}. ${t.applications.nextActionLabel}: ${statusInfo.nextAction}`}
                language={language}
                listenLabel={t.accessibility.listen}
                stopLabel={t.accessibility.stopListening}
              />
            </div>

            <p className="text-sm sm:text-base font-medium text-[#26343B] leading-relaxed">
              {statusInfo.explanation}
            </p>

            <div className="rounded-xl bg-white border border-[#E6EBE5] p-3.5 space-y-1">
              <p className="text-xs font-medium text-[#21865D]">
                {t.applications.nextActionLabel}
              </p>
              <p className="text-xs sm:text-sm font-medium text-[#26343B]">
                {statusInfo.nextAction}
              </p>
            </div>

            {(activeApp.status === 'draft' ||
              activeApp.status === 'documents_ready' ||
              activeApp.status === 'action_required') && (
              <button
                type="button"
                onClick={() => onOpenDocumentsForScheme(scheme.id)}
                className="h-11 px-5 rounded-lg bg-[#173B35] hover:bg-[#112C27] text-white text-xs sm:text-sm font-medium inline-flex items-center gap-2 cursor-pointer"
              >
                <span>{t.applications.actions.goToDocuments}</span>
                <ArrowRight className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
              </button>
            )}
          </div>

          {/* Action Buttons */}
          <div className="flex flex-wrap gap-2.5">
            <button
              type="button"
              onClick={() => setShowReceiptModal(true)}
              className="min-h-[44px] flex-1 min-w-[160px] px-4 rounded-lg bg-[#173B35] hover:bg-[#112C27] text-white text-xs sm:text-sm font-medium inline-flex items-center justify-center gap-2 whitespace-nowrap cursor-pointer"
            >
              <Printer className="w-4 h-4 shrink-0" strokeWidth={1.5} aria-hidden="true" />
              <span>{t.applications.actions.viewReceipt}</span>
            </button>

            <button
              type="button"
              onClick={() => onOpenSchemeDetails(scheme.id)}
              className="min-h-[44px] flex-1 min-w-[150px] px-4 rounded-lg border border-[#E6EBE5] bg-white hover:bg-[#F5F7F2] text-[#26343B] text-xs sm:text-sm font-medium inline-flex items-center justify-center whitespace-nowrap cursor-pointer"
            >
              {t.applications.actions.viewScheme}
            </button>

            <button
              type="button"
              onClick={onOpenHelp}
              className="min-h-[44px] flex-1 min-w-[120px] px-4 rounded-lg border border-[#E6EBE5] bg-white hover:bg-[#F5F7F2] text-[#21865D] text-xs sm:text-sm font-medium inline-flex items-center justify-center gap-1.5 whitespace-nowrap cursor-pointer"
            >
              <HelpCircle className="w-4 h-4 shrink-0" strokeWidth={1.5} aria-hidden="true" />
              <span>{t.applications.actions.contactHelp}</span>
            </button>
          </div>

          {/* SMS & WhatsApp Reminders */}
          <div className="pt-4 border-t border-[#E6EBE5] space-y-2.5">
            <div className="flex items-center gap-2 text-xs font-bold text-[#26343B]">
              <Bell className="w-4 h-4 text-[#21865D]" aria-hidden="true" />
              <span>
                {language === 'hi'
                  ? 'स्थिति अपडेट रिमाइंडर (डेमो)'
                  : language === 'mr'
                  ? 'स्थिती अपडेट रिमाइंडर (डेमो)'
                  : 'Status update reminders (demo)'}
              </span>
            </div>
            <div className="flex flex-wrap gap-2.5">
              <button
                type="button"
                role="switch"
                aria-checked={reminders.sms}
                onClick={() => toggleReminder('sms')}
                className={`min-h-[44px] px-3.5 py-2 rounded-xl border text-xs font-semibold inline-flex items-center gap-2 cursor-pointer transition-colors ${
                  reminders.sms
                    ? 'bg-[#173B35] border-[#173B35] text-white'
                    : 'bg-[#F5F7F2] border-[#E6EBE5] text-[#26343B]'
                }`}
              >
                <Smartphone className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>
                  {language === 'hi'
                    ? `SMS अलर्ट: ${reminders.sms ? 'चालू' : 'बंद'}`
                    : language === 'mr'
                    ? `SMS अलर्ट: ${reminders.sms ? 'सुरू' : 'बंद'}`
                    : `SMS alerts: ${reminders.sms ? 'On' : 'Off'}`}
                </span>
              </button>

              <button
                type="button"
                role="switch"
                aria-checked={reminders.whatsapp}
                onClick={() => toggleReminder('whatsapp')}
                className={`min-h-[44px] px-3.5 py-2 rounded-xl border text-xs font-semibold inline-flex items-center gap-2 cursor-pointer transition-colors ${
                  reminders.whatsapp
                    ? 'bg-[#21865D] border-[#21865D] text-white'
                    : 'bg-[#F5F7F2] border-[#E6EBE5] text-[#26343B]'
                }`}
              >
                <MessageSquare className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>
                  {language === 'hi'
                    ? `WhatsApp अपडेट: ${reminders.whatsapp ? 'चालू' : 'बंद'}`
                    : language === 'mr'
                    ? `WhatsApp अपडेट: ${reminders.whatsapp ? 'सुरू' : 'बंद'}`
                    : `WhatsApp updates: ${reminders.whatsapp ? 'On' : 'Off'}`}
                </span>
              </button>
            </div>
          </div>
        </section>

        {/* Right 5 cols: 5-Stage Visual Timeline */}
        <aside className="lg:col-span-5 bg-white rounded-2xl border border-[#E6EBE5] p-5 sm:p-6 space-y-5">
          <h2 className="text-base font-bold text-[#26343B]">
            {t.applications.timelineTitle}
          </h2>

          <ol className="relative space-y-5 pl-1">
            <div
              aria-hidden="true"
              className="absolute left-[19px] top-4 bottom-6 w-0.5 bg-[#E6EBE5]"
            />
            {timelineItems.map((item) => {
              const isDecisionWarn =
                item.key === 'decision' &&
                (activeApp.status === 'action_required' ||
                  activeApp.status === 'rejected');
              return (
                <li key={item.key} className="relative flex items-start gap-3.5">
                  <div
                    className={`relative z-10 w-8 h-8 rounded-full flex items-center justify-center shrink-0 border ${
                      isDecisionWarn
                        ? activeApp.status === 'rejected'
                          ? 'bg-red-700 border-red-700 text-white'
                          : 'bg-[#F2B544] border-[#F2B544] text-[#173B35]'
                        : item.state === 'completed'
                        ? 'bg-[#21865D] border-[#21865D] text-white'
                        : item.state === 'current'
                        ? 'bg-[#173B35] border-[#173B35] text-white'
                        : 'bg-white border-[#E6EBE5] text-[#68777B]'
                    }`}
                  >
                    {item.state === 'completed' ? (
                      <Check className="w-4 h-4" aria-hidden="true" />
                    ) : isDecisionWarn ? (
                      activeApp.status === 'rejected' ? (
                        <XCircle className="w-4 h-4" aria-hidden="true" />
                      ) : (
                        <AlertTriangle className="w-4 h-4" aria-hidden="true" />
                      )
                    ) : (
                      <Clock className="w-4 h-4" aria-hidden="true" />
                    )}
                  </div>

                  <div className="space-y-0.5 pt-0.5">
                    <div className="flex flex-wrap items-center gap-2">
                      <p className="text-sm font-bold text-[#26343B]">
                        {item.title}
                      </p>
                      <span
                        className={`text-[10px] font-bold px-2 py-0.5 rounded ${
                          item.state === 'completed'
                            ? 'bg-emerald-50 text-[#21865D]'
                            : item.state === 'current'
                            ? 'bg-[#173B35] text-white'
                            : 'bg-[#F5F7F2] text-[#68777B]'
                        }`}
                      >
                        {t.applications.stageStateLabels[item.state]}
                      </span>
                    </div>
                    <p className="text-xs text-[#68777B] leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                </li>
              );
            })}
          </ol>
        </aside>
      </div>

      {/* Simulated Status Preview Controls */}
      <section className="bg-white rounded-2xl border border-[#E6EBE5] p-5 space-y-3">
        <div>
          <h3 className="text-sm font-bold text-[#26343B]">
            {t.applications.simulatorTitle}
          </h3>
          <p className="text-xs text-[#68777B] mt-0.5">
            {t.applications.simulatorDesc}
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          {SIMULATOR_STATUSES.map((st) => {
            const active = st === activeApp.status;
            return (
              <button
                key={st}
                type="button"
                onClick={() => onChangeApplicationStatus(activeApp.id, st)}
                aria-pressed={active}
                className={`min-h-[40px] px-3.5 py-1.5 rounded-lg border text-xs font-semibold cursor-pointer transition-colors ${
                  active
                    ? 'bg-[#173B35] border-[#173B35] text-white'
                    : 'bg-[#F5F7F2] border-[#E6EBE5] text-[#26343B] hover:border-[#21865D]'
                }`}
              >
                {t.applications.statuses[st].label}
              </button>
            );
          })}
        </div>
      </section>

      <DemoReceiptModal
        isOpen={showReceiptModal}
        onClose={() => setShowReceiptModal(false)}
        language={language}
        citizen={citizen}
        scheme={scheme}
        application={activeApp}
        documents={documents}
      />
    </div>
  );
};

import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import { WifiOff } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import {
  AccessibilitySettings,
  ApplicationEntry,
  ApplicationStageStatus,
  AppState,
  CitizenProfile,
  DocumentId,
  EligibilityProfile,
  Language,
  SchemeCategory,
  ScreenId,
  ToastMessage,
  UploadedDocument,
} from './types/app';
import { SCHEMES } from './data/schemes';
import { DEMO_PERSONAS } from './data/personas';
import { TRANSLATIONS } from './i18n';
import { generateDemoReferenceNumber } from './utils/acknowledgement';
import { AppShell } from './components/layout/AppShell';
import { ToastBanner } from './components/ToastBanner';
import { ConfirmDialog } from './components/ui/ConfirmDialog';
import { HomeScreen } from './components/screens/HomeScreen';

const EligibilityWizardScreen = lazy(() =>
  import('./components/screens/EligibilityWizardScreen').then((m) => ({
    default: m.EligibilityWizardScreen,
  }))
);
const SchemesResultsScreen = lazy(() =>
  import('./components/screens/SchemesResultsScreen').then((m) => ({
    default: m.SchemesResultsScreen,
  }))
);
const SchemeDetailScreen = lazy(() =>
  import('./components/screens/SchemeDetailScreen').then((m) => ({
    default: m.SchemeDetailScreen,
  }))
);
const DocumentsUploadScreen = lazy(() =>
  import('./components/screens/DocumentsUploadScreen').then((m) => ({
    default: m.DocumentsUploadScreen,
  }))
);
const ApplicationsScreen = lazy(() =>
  import('./components/screens/ApplicationsScreen').then((m) => ({
    default: m.ApplicationsScreen,
  }))
);
const HelpSupportScreen = lazy(() =>
  import('./components/screens/HelpSupportScreen').then((m) => ({
    default: m.HelpSupportScreen,
  }))
);
const CaseStudyScreen = lazy(() =>
  import('./components/screens/CaseStudyScreen').then((m) => ({
    default: m.CaseStudyScreen,
  }))
);

const ScreenFallback = () => (
  <div
    role="status"
    aria-label="Loading screen"
    className="bg-white rounded-2xl border border-[#E6EBE5] p-6 sm:p-8 space-y-4"
  >
    <div className="h-5 w-40 rounded bg-[#EEF2EC]" />
    <div className="h-8 w-3/4 rounded bg-[#EEF2EC]" />
    <div className="h-24 w-full rounded-xl bg-[#F5F7F2]" />
  </div>
);

const STORAGE_KEY = 'jansahayak_v4_state';

const VALID_SCREENS = new Set<ScreenId>([
  'welcome',
  'schemes',
  'scheme-detail',
  'eligibility',
  'documents',
  'applications',
  'help',
  'case-study',
]);
const VALID_LANGUAGES = new Set<Language>(['en', 'hi', 'mr']);

function readScreenFromHash(): ScreenId | null {
  if (typeof window === 'undefined') return null;
  const raw = window.location.hash.replace(/^#\/?/, '') as ScreenId;
  return VALID_SCREENS.has(raw) ? raw : null;
}

const createEmptyEligibility = (): EligibilityProfile => ({
  occupation: null,
  ageGroup: null,
  state: 'Maharashtra',
  district: '',
  areaType: null,
  incomeRange: null,
  ownsFarmland: null,
  isEnrolledStudent: null,
  hasRationCard: null,
  livesInKutchaHouse: null,
  isWomanApplicant: null,
  seeksSkillOrLoan: null,
  isTaxPayerOrHighPension: null,
});

const createSampleApplication = (): ApplicationEntry => {
  const now = new Date().toISOString();
  return {
    id: 'demo-app-initial',
    schemeId: 'pm-kisan',
    referenceNumber: generateDemoReferenceNumber(),
    startedAt: now,
    submittedAt: now,
    lastUpdatedAt: now,
    status: 'under_review',
    consentAccepted: true,
    isSimulatedDemo: true,
  };
};

const createInitialState = (): AppState => {
  const defaultPersona = DEMO_PERSONAS[0];
  const sampleApp = createSampleApplication();
  return {
    language: 'en',
    accessibility: {
      textSize: 'normal',
      highContrast: false,
      simpleMode: false,
    },
    activeScreen: 'welcome',
    selectedSchemeId: 'pm-kisan',
    selectedApplicationId: sampleApp.id,
    wizardStep: 0,
    wizardCompleted: false,
    eligibilityProfile: createEmptyEligibility(),
    documents: {},
    citizen: {
      ...defaultPersona.citizen,
      preferredLanguage: 'en',
    },
    applications: [sampleApp],
    searchQuery: '',
    selectedCategoryFilter: 'all',
  };
};

const SAFE_IMAGE_DATA_URL = /^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+/=]+$/;

function sanitizeDocuments(
  rawDocs: unknown
): Partial<Record<DocumentId, UploadedDocument>> {
  if (!rawDocs || typeof rawDocs !== 'object') return {};
  const clean: Partial<Record<DocumentId, UploadedDocument>> = {};
  for (const [id, value] of Object.entries(rawDocs as Record<string, unknown>)) {
    if (!value || typeof value !== 'object') continue;
    const doc = value as Partial<UploadedDocument>;
    const preview =
      typeof doc.previewDataUrl === 'string' && SAFE_IMAGE_DATA_URL.test(doc.previewDataUrl)
        ? doc.previewDataUrl
        : undefined;
    if (typeof doc.fileName === 'string' && typeof doc.fileSize === 'number') {
      clean[id as DocumentId] = {
        ...doc,
        id: id as DocumentId,
        fileName: doc.fileName,
        fileSize: doc.fileSize,
        fileType: typeof doc.fileType === 'string' ? doc.fileType : 'application/pdf',
        uploadedAt: typeof doc.uploadedAt === 'string' ? doc.uploadedAt : new Date().toISOString(),
        previewDataUrl: preview,
      };
    }
  }
  return clean;
}

function loadPersistedState(): AppState {
  const fallback = createInitialState();
  const hashScreen = readScreenFromHash();

  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return hashScreen ? { ...fallback, activeScreen: hashScreen } : fallback;
    }
    const parsed = JSON.parse(raw) as Partial<AppState>;
    const language =
      parsed.language && VALID_LANGUAGES.has(parsed.language)
        ? parsed.language
        : fallback.language;
    const persistedScreen =
      parsed.activeScreen && VALID_SCREENS.has(parsed.activeScreen)
        ? parsed.activeScreen
        : fallback.activeScreen;
    const activeScreen = hashScreen || persistedScreen;
    const validScheme = SCHEMES.some((s) => s.id === parsed.selectedSchemeId)
      ? (parsed.selectedSchemeId as string)
      : fallback.selectedSchemeId;

    return {
      ...fallback,
      ...parsed,
      language,
      activeScreen,
      selectedSchemeId: validScheme,
      accessibility: {
        ...fallback.accessibility,
        ...(parsed.accessibility || {}),
      },
      eligibilityProfile: {
        ...fallback.eligibilityProfile,
        ...(parsed.eligibilityProfile || {}),
      },
      citizen: {
        ...fallback.citizen,
        ...(parsed.citizen || {}),
      },
      documents: sanitizeDocuments(parsed.documents),
      applications: Array.isArray(parsed.applications)
        ? parsed.applications
        : fallback.applications,
    };
  } catch {
    return fallback;
  }
}

export default function App() {
  const [state, setState] = useState<AppState>(() => loadPersistedState());
  const [previousScreen, setPreviousScreen] = useState<ScreenId>('welcome');
  const [toast, setToast] = useState<ToastMessage | null>(null);
  const [confirmResetOpen, setConfirmResetOpen] = useState(false);
  const toastTimerRef = useRef<number | null>(null);

  const showToast = (text: string, tone: ToastMessage['tone'] = 'success') => {
    const id = Date.now();
    setToast({ id, text, tone });
    if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    toastTimerRef.current = window.setTimeout(() => {
      setToast((curr) => (curr?.id === id ? null : curr));
    }, 2600);
  };

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    };
  }, []);

  useEffect(() => {
    document.documentElement.lang = state.language;
    document.title = TRANSLATIONS[state.language].meta.pageTitle;
  }, [state.language]);

  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle('text-large', state.accessibility.textSize === 'large');
    root.classList.toggle(
      'text-xlarge',
      state.accessibility.textSize === 'xlarge'
    );
    root.classList.toggle('high-contrast', state.accessibility.highContrast);
  }, [state.accessibility]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota errors
    }
  }, [state]);

  useEffect(() => {
    const targetHash = `#${state.activeScreen}`;
    if (window.location.hash !== targetHash) {
      window.history.pushState({ screen: state.activeScreen }, '', targetHash);
    }
  }, [state.activeScreen]);

  useEffect(() => {
    const onHashChange = () => {
      const hashScreen = readScreenFromHash();
      if (hashScreen) {
        setState((prev) =>
          prev.activeScreen === hashScreen
            ? prev
            : { ...prev, activeScreen: hashScreen }
        );
      }
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const navigateTo = (screen: ScreenId) => {
    if (state.activeScreen !== 'case-study' && screen === 'case-study') {
      setPreviousScreen(state.activeScreen);
    }
    setState((prev) => ({ ...prev, activeScreen: screen }));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const [isOnline, setIsOnline] = useState<boolean>(() =>
    typeof navigator !== 'undefined' ? navigator.onLine : true
  );

  useEffect(() => {
    const onOnline = () => setIsOnline(true);
    const onOffline = () => setIsOnline(false);
    window.addEventListener('online', onOnline);
    window.addEventListener('offline', onOffline);
    return () => {
      window.removeEventListener('online', onOnline);
      window.removeEventListener('offline', onOffline);
    };
  }, []);

  const handleSelectLanguage = (language: Language) => {
    setState((prev) => ({
      ...prev,
      language,
      citizen: { ...prev.citizen, preferredLanguage: language },
    }));
    showToast(TRANSLATIONS[language].common.languageSwitchedToast, 'info');
  };

  const handleUpdateAccessibility = (patch: Partial<AccessibilitySettings>) => {
    setState((prev) => ({
      ...prev,
      accessibility: { ...prev.accessibility, ...patch },
    }));
  };

  const handleSwitchPersona = (personaId: string) => {
    const found = DEMO_PERSONAS.find((p) => p.id === personaId);
    if (!found) return;
    setState((prev) => ({
      ...prev,
      language: found.citizen.preferredLanguage,
      citizen: { ...found.citizen },
      eligibilityProfile: { ...found.eligibility },
      wizardCompleted: true,
      wizardStep: 3,
    }));
    showToast(
      TRANSLATIONS[found.citizen.preferredLanguage].profileMenu.savedToast,
      'info'
    );
  };

  const handleApplyPersonaInWizard = (personaId: string) => {
    const found = DEMO_PERSONAS.find((p) => p.id === personaId);
    if (!found) return;
    setState((prev) => ({
      ...prev,
      citizen: {
        ...found.citizen,
        preferredLanguage: prev.language,
      },
      eligibilityProfile: { ...found.eligibility },
      wizardCompleted: true,
      wizardStep: 3,
      activeScreen: 'schemes',
      selectedCategoryFilter: 'all',
      searchQuery: '',
    }));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSaveCitizenProfile = (updated: CitizenProfile) => {
    setState((prev) => ({ ...prev, citizen: updated }));
    showToast(TRANSLATIONS[state.language].profileMenu.savedToast, 'success');
  };

  const handleStartApplicationForScheme = (schemeId: string) => {
    const now = new Date().toISOString();
    setState((prev) => {
      const existing = prev.applications.find((a) => a.schemeId === schemeId);
      if (existing) {
        return {
          ...prev,
          selectedSchemeId: schemeId,
          selectedApplicationId: existing.id,
          activeScreen: 'documents',
        };
      }
      const newApp: ApplicationEntry = {
        id: `app-${Date.now()}`,
        schemeId,
        referenceNumber: generateDemoReferenceNumber(),
        startedAt: now,
        submittedAt: '',
        lastUpdatedAt: now,
        status: 'draft',
        consentAccepted: false,
        isSimulatedDemo: true,
      };
      return {
        ...prev,
        selectedSchemeId: schemeId,
        selectedApplicationId: newApp.id,
        applications: [newApp, ...prev.applications],
        activeScreen: 'documents',
      };
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleUploadDocument = (doc: UploadedDocument) => {
    setState((prev) => ({
      ...prev,
      documents: { ...prev.documents, [doc.id]: doc },
    }));
    showToast(TRANSLATIONS[state.language].documents.uploadSuccessToast, 'success');
  };

  const handleRemoveDocument = (id: DocumentId) => {
    setState((prev) => {
      const next = { ...prev.documents };
      delete next[id];
      return { ...prev, documents: next };
    });
  };

  const handleToggleQualityWarning = (id: DocumentId, warning: boolean) => {
    setState((prev) => {
      const existing = prev.documents[id];
      if (!existing) return prev;
      return {
        ...prev,
        documents: {
          ...prev.documents,
          [id]: { ...existing, qualityWarning: warning },
        },
      };
    });
  };

  const handleLoadAllSamples = (docIds: DocumentId[]) => {
    const now = new Date().toISOString();
    const docsMap = TRANSLATIONS[state.language].documents.docs;
    setState((prev) => {
      const nextDocs = { ...prev.documents };
      for (const id of docIds) {
        const meta = docsMap[id];
        const isJpg = meta.sampleFile.endsWith('.jpg');
        const isPng = meta.sampleFile.endsWith('.png');
        nextDocs[id] = {
          id,
          fileName: meta.sampleFile,
          fileSize: isPng ? 168400 : isJpg ? 342100 : 256000,
          fileType: isPng
            ? 'image/png'
            : isJpg
            ? 'image/jpeg'
            : 'application/pdf',
          uploadedAt: now,
          isSampleDemo: true,
          qualityWarning: false,
        };
      }
      return { ...prev, documents: nextDocs };
    });
    showToast(TRANSLATIONS[state.language].documents.uploadSuccessToast, 'success');
  };

  const handleSaveDraftAndViewApps = (schemeId: string) => {
    const now = new Date().toISOString();
    const scheme = SCHEMES.find((s) => s.id === schemeId) || SCHEMES[0];
    const allDocsReady = scheme.requiredDocs.every(
      (id) => Boolean(state.documents[id]) && !state.documents[id]?.qualityWarning
    );

    setState((prev) => {
      const existing = prev.applications.find((a) => a.schemeId === schemeId);
      const nextStatus: ApplicationStageStatus = allDocsReady
        ? 'documents_ready'
        : 'draft';
      if (existing) {
        const updatedApps = prev.applications.map((a) =>
          a.id === existing.id
            ? {
                ...a,
                lastUpdatedAt: now,
                status:
                  a.status === 'draft' || a.status === 'documents_ready'
                    ? nextStatus
                    : a.status,
              }
            : a
        );
        return {
          ...prev,
          applications: updatedApps,
          selectedApplicationId: existing.id,
          activeScreen: 'applications',
        };
      }
      const newApp: ApplicationEntry = {
        id: `app-${Date.now()}`,
        schemeId,
        referenceNumber: generateDemoReferenceNumber(),
        startedAt: now,
        submittedAt: '',
        lastUpdatedAt: now,
        status: nextStatus,
        consentAccepted: false,
        isSimulatedDemo: true,
      };
      return {
        ...prev,
        applications: [newApp, ...prev.applications],
        selectedApplicationId: newApp.id,
        activeScreen: 'applications',
      };
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSubmitDemoApplication = (schemeId: string) => {
    const now = new Date().toISOString();
    setState((prev) => {
      const existing = prev.applications.find((a) => a.schemeId === schemeId);
      if (existing) {
        return {
          ...prev,
          applications: prev.applications.map((a) =>
            a.id === existing.id
              ? {
                  ...a,
                  submittedAt: a.submittedAt || now,
                  lastUpdatedAt: now,
                  status: 'submitted',
                  consentAccepted: true,
                }
              : a
          ),
          selectedApplicationId: existing.id,
          activeScreen: 'applications',
        };
      }
      const newApp: ApplicationEntry = {
        id: `app-${Date.now()}`,
        schemeId,
        referenceNumber: generateDemoReferenceNumber(),
        startedAt: now,
        submittedAt: now,
        lastUpdatedAt: now,
        status: 'submitted',
        consentAccepted: true,
        isSimulatedDemo: true,
      };
      return {
        ...prev,
        applications: [newApp, ...prev.applications],
        selectedApplicationId: newApp.id,
        activeScreen: 'applications',
      };
    });
    showToast(TRANSLATIONS[state.language].applications.submittedToast, 'success');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleChangeAppStatus = (
    appId: string,
    status: ApplicationStageStatus
  ) => {
    const now = new Date().toISOString();
    setState((prev) => ({
      ...prev,
      applications: prev.applications.map((a) =>
        a.id === appId
          ? {
              ...a,
              status,
              submittedAt:
                a.submittedAt ||
                (status !== 'draft' && status !== 'documents_ready' ? now : ''),
              lastUpdatedAt: now,
            }
          : a
      ),
    }));
  };

  const handleConfirmResetDemo = () => {
    const fresh = createInitialState();
    fresh.language = state.language;
    fresh.accessibility = state.accessibility;
    fresh.citizen.preferredLanguage = state.language;
    fresh.applications = [];
    setState(fresh);
    setConfirmResetOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const activeScheme =
    SCHEMES.find((s) => s.id === state.selectedSchemeId) || SCHEMES[0];
  const docsReadyCount = activeScheme.requiredDocs.filter(
    (id) => Boolean(state.documents[id]) && !state.documents[id]?.qualityWarning
  ).length;
  const t = TRANSLATIONS[state.language];

  return (
    <>
      <ToastBanner toast={toast} />

      <AppShell
        language={state.language}
        accessibility={state.accessibility}
        activeScreen={state.activeScreen}
        citizen={state.citizen}
        applicationsCount={state.applications.length}
        docsReadyCount={docsReadyCount}
        requiredDocsCount={activeScheme.requiredDocs.length}
        onNavigate={navigateTo}
        onSelectLanguage={handleSelectLanguage}
        onUpdateAccessibility={handleUpdateAccessibility}
        onSwitchPersona={handleSwitchPersona}
        onSaveCitizenProfile={handleSaveCitizenProfile}
        onRequestResetDemo={() => setConfirmResetOpen(true)}
      >
        {!isOnline && (
          <div
            role="status"
            aria-live="polite"
            className="mb-4 rounded-xl border border-amber-300 bg-amber-50 px-4 py-3 flex items-center gap-3 text-sm text-amber-950"
          >
            <WifiOff className="w-4 h-4 text-amber-800 shrink-0" aria-hidden="true" />
            <span className="font-medium">
              {state.language === 'hi'
                ? 'आप ऑफ़लाइन हैं · आपके उत्तर और दस्तावेज़ इस डिवाइस पर सुरक्षित हैं।'
                : state.language === 'mr'
                ? 'तुम्ही ऑफलाइन आहात · तुमची उत्तरे आणि कागदपत्रे या डिव्हाइसवर जतन आहेत.'
                : 'You are offline · Your answers and documents are saved on this device.'}
            </span>
          </div>
        )}
        <AnimatePresence mode="wait">
          <motion.div
            key={state.activeScreen}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
          >
            <Suspense fallback={<ScreenFallback />}>
              {state.activeScreen === 'welcome' && (
              <HomeScreen
                language={state.language}
                wizardStep={state.wizardStep}
                wizardCompleted={state.wizardCompleted}
                hasOccupation={Boolean(state.eligibilityProfile.occupation)}
                selectedSchemeId={state.selectedSchemeId}
                docsReadyCount={docsReadyCount}
                requiredDocsCount={activeScheme.requiredDocs.length}
                applications={state.applications}
                onSearchSchemes={(query) => {
                  setState((prev) => ({
                    ...prev,
                    searchQuery: query,
                    selectedCategoryFilter: 'all',
                    activeScreen: 'schemes',
                  }));
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                onSelectCategory={(cat: SchemeCategory) => {
                  setState((prev) => ({
                    ...prev,
                    selectedCategoryFilter: cat,
                    searchQuery: '',
                    activeScreen: 'schemes',
                  }));
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                onStartEligibility={() => navigateTo('eligibility')}
                onNavigate={navigateTo}
              />
            )}

            {state.activeScreen === 'eligibility' && (
              <EligibilityWizardScreen
                language={state.language}
                simpleMode={state.accessibility.simpleMode}
                step={state.wizardStep}
                profile={state.eligibilityProfile}
                onChangeStep={(step) =>
                  setState((prev) => ({ ...prev, wizardStep: step }))
                }
                onUpdateProfile={(patch) =>
                  setState((prev) => ({
                    ...prev,
                    eligibilityProfile: {
                      ...prev.eligibilityProfile,
                      ...patch,
                    },
                  }))
                }
                onApplyPersonaPreset={handleApplyPersonaInWizard}
                onCompleteWizard={() => {
                  setState((prev) => ({
                    ...prev,
                    wizardCompleted: true,
                    selectedCategoryFilter: 'all',
                    searchQuery: '',
                    activeScreen: 'schemes',
                  }));
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                onResetWizard={() =>
                  setState((prev) => ({
                    ...prev,
                    wizardStep: 0,
                    wizardCompleted: false,
                    eligibilityProfile: createEmptyEligibility(),
                  }))
                }
              />
            )}

            {state.activeScreen === 'schemes' && (
              <SchemesResultsScreen
                language={state.language}
                simpleMode={state.accessibility.simpleMode}
                wizardCompleted={state.wizardCompleted}
                eligibilityProfile={state.eligibilityProfile}
                searchQuery={state.searchQuery}
                selectedCategory={state.selectedCategoryFilter}
                onChangeSearch={(q) =>
                  setState((prev) => ({ ...prev, searchQuery: q }))
                }
                onChangeCategory={(cat) =>
                  setState((prev) => ({ ...prev, selectedCategoryFilter: cat }))
                }
                onOpenEligibilityWizard={() => navigateTo('eligibility')}
                onViewSchemeDetails={(schemeId) => {
                  setState((prev) => ({
                    ...prev,
                    selectedSchemeId: schemeId,
                    activeScreen: 'scheme-detail',
                  }));
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                onStartApplication={handleStartApplicationForScheme}
              />
            )}

            {state.activeScreen === 'scheme-detail' && (
              <SchemeDetailScreen
                language={state.language}
                simpleMode={state.accessibility.simpleMode}
                scheme={activeScheme}
                wizardCompleted={state.wizardCompleted}
                eligibilityProfile={state.eligibilityProfile}
                onBackToResults={() => navigateTo('schemes')}
                onOpenEligibilityWizard={() => navigateTo('eligibility')}
                onStartApplication={handleStartApplicationForScheme}
              />
            )}

            {state.activeScreen === 'documents' && (
              <DocumentsUploadScreen
                language={state.language}
                simpleMode={state.accessibility.simpleMode}
                selectedSchemeId={state.selectedSchemeId}
                documents={state.documents}
                onSelectScheme={(schemeId) =>
                  setState((prev) => ({ ...prev, selectedSchemeId: schemeId }))
                }
                onUploadDocument={handleUploadDocument}
                onRemoveDocument={handleRemoveDocument}
                onToggleQualityWarning={handleToggleQualityWarning}
                onLoadAllSamples={handleLoadAllSamples}
                onSaveDraftAndViewApps={handleSaveDraftAndViewApps}
                onSubmitDemoApplication={handleSubmitDemoApplication}
              />
            )}

            {state.activeScreen === 'applications' && (
              <ApplicationsScreen
                language={state.language}
                citizen={state.citizen}
                applications={state.applications}
                selectedApplicationId={state.selectedApplicationId}
                documents={state.documents}
                onSelectApplication={(appId) =>
                  setState((prev) => ({ ...prev, selectedApplicationId: appId }))
                }
                onChangeApplicationStatus={handleChangeAppStatus}
                onCopyId={() =>
                  showToast(t.applications.actions.copiedToast, 'success')
                }
                onLoadSampleApplication={() => {
                  const sample = createSampleApplication();
                  setState((prev) => ({
                    ...prev,
                    applications: [sample],
                    selectedApplicationId: sample.id,
                  }));
                }}
                onOpenDocumentsForScheme={(schemeId) => {
                  setState((prev) => ({
                    ...prev,
                    selectedSchemeId: schemeId,
                    activeScreen: 'documents',
                  }));
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                onOpenSchemeDetails={(schemeId) => {
                  setState((prev) => ({
                    ...prev,
                    selectedSchemeId: schemeId,
                    activeScreen: 'scheme-detail',
                  }));
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                onOpenHelp={() => navigateTo('help')}
                onDiscoverSchemes={() => navigateTo('schemes')}
              />
            )}

            {state.activeScreen === 'help' && (
              <HelpSupportScreen
                language={state.language}
                defaultPhone={state.citizen.phone}
              />
            )}

            {state.activeScreen === 'case-study' && (
              <CaseStudyScreen
                language={state.language}
                onBackToApp={() => navigateTo(previousScreen)}
              />
            )}
            </Suspense>
          </motion.div>
        </AnimatePresence>
      </AppShell>

      <ConfirmDialog
        isOpen={confirmResetOpen}
        title={t.common.confirmResetTitle}
        message={t.common.confirmResetBody}
        confirmLabel={t.common.confirmAction}
        cancelLabel={t.common.cancel}
        onCancel={() => setConfirmResetOpen(false)}
        onConfirm={handleConfirmResetDemo}
      />
    </>
  );
}

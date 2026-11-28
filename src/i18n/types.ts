import {
  AgeGroup,
  ApplicationStageStatus,
  DocumentId,
  EligibilityStatus,
  IncomeRange,
  Language,
  OccupationRole,
  SchemeCategory,
} from '../types/app';

export interface TranslationDictionary {
  meta: {
    pageTitle: string;
    independentNotice: string;
    simulatedDemoTag: string;
    illustrativeTag: string;
    tagline: string;
  };
  nav: {
    home: string;
    discoverSchemes: string;
    checkEligibility: string;
    myApplications: string;
    myDocuments: string;
    helpSupport: string;
    caseStudy: string;
    profile: string;
    schemesShort: string;
    applicationsShort: string;
    menu: string;
    closeMenu: string;
    languageLabel: string;
    accessibilityLabel: string;
    helpLabel: string;
    profileLabel: string;
    sidebarAria: string;
    mobileNavAria: string;
  };
  accessibility: {
    title: string;
    textSize: string;
    normal: string;
    large: string;
    xlarge: string;
    highContrast: string;
    highContrastDesc: string;
    simpleMode: string;
    simpleModeDesc: string;
    on: string;
    off: string;
    listen: string;
    stopListening: string;
    resetDemo: string;
  };
  profileMenu: {
    title: string;
    subtitle: string;
    switchPersona: string;
    currentProfile: string;
    name: string;
    state: string;
    district: string;
    village: string;
    phone: string;
    editProfile: string;
    saveProfile: string;
    cancel: string;
    savedToast: string;
    validationError: string;
  };
  common: {
    yes: string;
    no: string;
    notSure: string;
    back: string;
    continue: string;
    next: string;
    previous: string;
    save: string;
    cancel: string;
    close: string;
    edit: string;
    search: string;
    resetFilters: string;
    all: string;
    central: string;
    state: string;
    verifiedSource: string;
    lastChecked: string;
    illustrativeNote: string;
    loadingResults: string;
    confirmResetTitle: string;
    confirmResetBody: string;
    confirmAction: string;
    languageSwitchedToast: string;
    languageNames: Record<Language, string>;
  };
  categories: Record<SchemeCategory, { title: string; subtitle: string }>;
  home: {
    coreMessage: string;
    bilingualRibbonHi: string;
    bilingualRibbonMr: string;
    heroHeading: string;
    heroSupporting: string;
    primaryCta: string;
    secondaryCta: string;
    searchPlaceholder: string;
    searchButton: string;
    categoriesTitle: string;
    categoriesSubtitle: string;
    quickEligibilityTitle: string;
    quickEligibilityDesc: string;
    quickEligibilityBtn: string;
    continueTitle: string;
    continueWizardDesc: string;
    continueDocsDesc: string;
    continueSchemeDesc: string;
    resumeBtn: string;
    statusSummaryTitle: string;
    statusSummaryEmpty: string;
    viewApplicationsBtn: string;
    trustTitle: string;
    trustPoints: string[];
    trustBadges: string;
    howItWorksKicker: string;
    howItWorksTitle: string;
    howItWorksSubtitle: string;
    howItWorksSteps: { title: string; desc: string }[];
  };
  footer: {
    categoriesTitle: string;
    disclaimerTitle: string;
    disclaimerText: string;
    privacyTitle: string;
    privacyText: string;
    supportTitle: string;
    links: {
      help: string;
      faq: string;
      contact: string;
      privacy: string;
      terms: string;
    };
  };
  wizard: {
    title: string;
    subtitle: string;
    stepOf: string;
    progressLabel: string;
    whyWeAskLabel: string;
    simpleExplainerLabel: string;
    saveResumeNote: string;
    quickDemoLabel: string;
    occupationPrompt: string;
    occupationWhy: string;
    occupationSimple: string;
    occupations: Record<OccupationRole, { label: string; desc: string }>;
    ageLocationStepTitle: string;
    agePrompt: string;
    ageWhy: string;
    ageGroups: Record<AgeGroup, string>;
    stateLabel: string;
    districtLabel: string;
    districtPlaceholder: string;
    areaPrompt: string;
    rural: string;
    urban: string;
    locationWhy: string;
    incomePrompt: string;
    incomeWhy: string;
    incomeSimple: string;
    incomeOptions: Record<IncomeRange, string>;
    conditionalStepTitle: string;
    sensitiveNotice: string;
    questions: {
      ownsFarmland: { label: string; why: string; simple: string };
      isEnrolledStudent: { label: string; why: string; simple: string };
      hasRationCard: { label: string; why: string; simple: string };
      livesInKutchaHouse: { label: string; why: string; simple: string };
      isWomanApplicant: { label: string; why: string; simple: string };
      seeksSkillOrLoan: { label: string; why: string; simple: string };
      isTaxPayerOrHighPension: { label: string; why: string; simple: string };
    };
    seeResultsBtn: string;
    restartBtn: string;
    validationSelect: string;
  };
  results: {
    personalizedHeading: string;
    allHeading: string;
    personalizedSubtitle: string;
    allSubtitle: string;
    personalizeBannerTitle: string;
    personalizeBannerDesc: string;
    personalizeBannerBtn: string;
    editAnswersBtn: string;
    searchPlaceholder: string;
    filterCategory: string;
    filterLevel: string;
    filterEligibility: string;
    sortedByRelevance: string;
    showingCount: string;
    statusBadges: Record<EligibilityStatus, string>;
    benefitsLabel: string;
    conditionsLabel: string;
    docsLabel: string;
    viewDetails: string;
    startApplication: string;
    emptyTitle: string;
    emptySubtitle: string;
  };
  detail: {
    backToResults: string;
    eligibilitySummaryTitle: string;
    overviewTitle: string;
    whoCanApplyTitle: string;
    benefitsTitle: string;
    requirementsTitle: string;
    requiredDocsTitle: string;
    howToApplyTitle: string;
    applicationProcessTitle: string;
    faqsTitle: string;
    officialSourceTitle: string;
    visitOfficialSite: string;
    lastCheckedLabel: string;
    estimatedTimeLabel: string;
    startYourAppCta: string;
    simplifyModeBadge: string;
  };
  documents: {
    heading: string;
    subtitle: string;
    schemeSelectLabel: string;
    privacyNotice: string;
    summaryTitle: string;
    uploadedCount: string;
    verifiedReady: string;
    blurryCount: string;
    missingAlert: string;
    whyNeededLabel: string;
    dragDropPrompt: string;
    uploadBtn: string;
    sampleBtn: string;
    loadAllSamplesBtn: string;
    previewBtn: string;
    replaceBtn: string;
    removeBtn: string;
    testBlurBtn: string;
    fixBlurBtn: string;
    blurAlertTitle: string;
    blurAlertDesc: string;
    formatsHint: string;
    invalidTypeError: string;
    sizeLimitError: string;
    uploadingText: string;
    uploadedLabel: string;
    pendingLabel: string;
    needsFixLabel: string;
    sampleTag: string;
    localTag: string;
    previewModalTitle: string;
    confirmDeleteTitle: string;
    confirmDeleteBody: string;
    uploadSuccessToast: string;
    consentSectionTitle: string;
    consentText: string;
    consentError: string;
    submitDemoCta: string;
    saveToAppsCta: string;
    docs: Record<
      DocumentId,
      { name: string; whyNeeded: string; simpleHint: string; sampleFile: string }
    >;
  };
  applications: {
    heading: string;
    subtitle: string;
    simulatorTitle: string;
    simulatorDesc: string;
    listTitle: string;
    emptyTitle: string;
    emptyDesc: string;
    startDiscoverCta: string;
    loadSampleCta: string;
    demoIdLabel: string;
    appliedDateLabel: string;
    lastUpdatedLabel: string;
    statusLabel: string;
    simulatedBadge: string;
    nextActionLabel: string;
    timelineTitle: string;
    stages: {
      started: { title: string; desc: string };
      docs_prepared: { title: string; desc: string };
      submitted: { title: string; desc: string };
      under_review: { title: string; desc: string };
      decision: { title: string; desc: string };
    };
    stageStateLabels: {
      completed: string;
      current: string;
      upcoming: string;
    };
    statuses: Record<
      ApplicationStageStatus,
      { label: string; explanation: string; nextAction: string }
    >;
    actions: {
      goToDocuments: string;
      viewScheme: string;
      viewReceipt: string;
      downloadTxt: string;
      printReceipt: string;
      contactHelp: string;
      newApplication: string;
      copyId: string;
      copiedToast: string;
    };
    receiptModal: {
      title: string;
      applicantLabel: string;
      schemeLabel: string;
      submittedLabel: string;
      docsLabel: string;
    };
    submittedToast: string;
  };
  help: {
    heading: string;
    subtitle: string;
    simplifyTitle: string;
    simplifySubtitle: string;
    beforeLabel: string;
    afterLabel: string;
    glossaryTitle: string;
    glossarySearchPlaceholder: string;
    glossaryEmpty: string;
    faqsTitle: string;
    faqs: { q: string; a: string }[];
    supportTitle: string;
    supportDesc: string;
    helplineInfo: string;
    hoursInfo: string;
    cscInfo: string;
    callbackTopicPlaceholder: string;
    callbackPhonePlaceholder: string;
    submitSupportBtn: string;
    supportSuccess: string;
    supportError: string;
  };
  caseStudy: {
    kicker: string;
    title: string;
    subtitle: string;
    printBtn: string;
    backToApp: string;
    personaTitle: string;
    beforeAfterTitle: string;
    designSystemTitle: string;
    creditsTitle: string;
    creditsNote: string;
  };
}

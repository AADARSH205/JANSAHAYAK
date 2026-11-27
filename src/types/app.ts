export type Language = 'en' | 'hi' | 'mr';

export type ScreenId =
  | 'welcome'
  | 'schemes'
  | 'scheme-detail'
  | 'eligibility'
  | 'documents'
  | 'applications'
  | 'help'
  | 'case-study';

export type SchemeCategory =
  | 'education'
  | 'agriculture'
  | 'women_child'
  | 'health'
  | 'employment'
  | 'housing'
  | 'pension'
  | 'business';

export type SchemeLevel = 'central' | 'state';

export type OccupationRole =
  | 'student'
  | 'farmer'
  | 'working_professional'
  | 'self_employed'
  | 'homemaker'
  | 'senior_citizen'
  | 'other';

export type AgeGroup = 'under_18' | '18_25' | '26_40' | '41_59' | '60_plus';

export type IncomeRange =
  | 'below_1l'
  | '1l_2_5l'
  | '2_5l_5l'
  | 'above_5l'
  | 'prefer_not';

export type AreaType = 'rural' | 'urban';

export type DocumentId =
  | 'aadhaar'
  | 'passbook'
  | 'landRecord'
  | 'rationCard'
  | 'incomeCert'
  | 'studentId'
  | 'kutchaProof'
  | 'ageProof'
  | 'businessPlan'
  | 'photo';

export type EligibilityStatus =
  | 'likely_eligible'
  | 'more_info_needed'
  | 'not_eligible';

export type ApplicationStageStatus =
  | 'draft'
  | 'documents_ready'
  | 'submitted'
  | 'under_review'
  | 'approved'
  | 'action_required'
  | 'rejected';

export type TextSizeSetting = 'normal' | 'large' | 'xlarge';

export interface LocalizedText {
  en: string;
  hi: string;
  mr: string;
}

export interface LocalizedList {
  en: string[];
  hi: string[];
  mr: string[];
}

export interface SchemeFaq {
  q: LocalizedText;
  a: LocalizedText;
}

export interface Scheme {
  id: string;
  code: string;
  category: SchemeCategory;
  level: SchemeLevel;
  stateName?: LocalizedText;
  isIllustrativeDemo?: boolean;
  lastChecked: string;
  officialSourceUrl: string;
  officialSourceLabel: string;
  title: LocalizedText;
  department: LocalizedText;
  shortDescription: LocalizedText;
  simpleSummary: LocalizedText;
  overview: LocalizedText;
  whoCanApply: LocalizedText;
  benefits: LocalizedList;
  eligibilityConditions: LocalizedList;
  requiredDocs: DocumentId[];
  howToApply: LocalizedList;
  applicationProcess: LocalizedList;
  faqs: SchemeFaq[];
  estimatedTimeline: LocalizedText;
}

export interface EligibilityProfile {
  occupation: OccupationRole | null;
  ageGroup: AgeGroup | null;
  state: string;
  district: string;
  areaType: AreaType | null;
  incomeRange: IncomeRange | null;
  // Conditional household & scheme-specific traits
  ownsFarmland: boolean | null;
  isEnrolledStudent: boolean | null;
  hasRationCard: boolean | null;
  livesInKutchaHouse: boolean | null;
  isWomanApplicant: boolean | null;
  seeksSkillOrLoan: boolean | null;
  isTaxPayerOrHighPension: boolean | null;
}

export interface EligibilityReason {
  met: boolean | 'unknown';
  text: LocalizedText;
}

export interface SchemeEligibilityEvaluation {
  schemeId: string;
  status: EligibilityStatus;
  relevanceScore: number;
  summary: LocalizedText;
  reasons: EligibilityReason[];
}

export interface UploadedDocument {
  id: DocumentId;
  fileName: string;
  fileSize: number;
  fileType: string;
  uploadedAt: string;
  isSampleDemo?: boolean;
  previewDataUrl?: string;
  qualityWarning?: boolean;
}

export interface CitizenProfile {
  id: string;
  name: string;
  state: string;
  district: string;
  villageOrArea: string;
  phone: string;
  preferredLanguage: Language;
  roleLabel: LocalizedText;
}

export interface ApplicationEntry {
  id: string;
  schemeId: string;
  referenceNumber: string;
  startedAt: string;
  submittedAt: string;
  lastUpdatedAt: string;
  status: ApplicationStageStatus;
  consentAccepted: boolean;
  isSimulatedDemo: true;
}

export interface AccessibilitySettings {
  textSize: TextSizeSetting;
  highContrast: boolean;
  simpleMode: boolean;
}

export interface AppState {
  language: Language;
  accessibility: AccessibilitySettings;
  activeScreen: ScreenId;
  selectedSchemeId: string;
  selectedApplicationId: string;
  wizardStep: number;
  wizardCompleted: boolean;
  eligibilityProfile: EligibilityProfile;
  documents: Partial<Record<DocumentId, UploadedDocument>>;
  citizen: CitizenProfile;
  applications: ApplicationEntry[];
  searchQuery: string;
  selectedCategoryFilter: SchemeCategory | 'all';
}

export interface ToastMessage {
  id: number;
  text: string;
  tone: 'success' | 'info' | 'warning' | 'error';
}

import { CitizenProfile, EligibilityProfile, Language } from '../types/app';

export interface DemoPersonaPreset {
  id: string;
  citizen: CitizenProfile;
  eligibility: EligibilityProfile;
  badge: { en: string; hi: string; mr: string };
}

export const DEMO_PERSONAS: DemoPersonaPreset[] = [
  {
    id: 'rahul-farmer',
    badge: {
      en: 'Marathi Farmer (Pune)',
      hi: 'मराठी किसान (पुणे)',
      mr: 'मराठी शेतकरी (पुणे)',
    },
    citizen: {
      id: 'rahul-farmer',
      name: 'Rahul Patil',
      state: 'Maharashtra',
      district: 'Pune',
      villageOrArea: 'Baramati, Pune',
      phone: '98XXX-XX410',
      preferredLanguage: 'mr',
      roleLabel: {
        en: 'Smallholder Farmer',
        hi: 'छोटे किसान',
        mr: 'अल्पभूधारक शेतकरी',
      },
    },
    eligibility: {
      occupation: 'farmer',
      ageGroup: '41_59',
      state: 'Maharashtra',
      district: 'Pune',
      areaType: 'rural',
      incomeRange: '1l_2_5l',
      ownsFarmland: true,
      isEnrolledStudent: false,
      hasRationCard: true,
      livesInKutchaHouse: false,
      isWomanApplicant: false,
      seeksSkillOrLoan: false,
      isTaxPayerOrHighPension: false,
    },
  },
  {
    id: 'asha-rural',
    badge: {
      en: 'Hindi Rural Citizen (UP)',
      hi: 'हिंदी ग्रामीण आवेदक (UP)',
      mr: 'हिंदी ग्रामीण अर्जदार (UP)',
    },
    citizen: {
      id: 'asha-rural',
      name: 'Asha Devi',
      state: 'Uttar Pradesh',
      district: 'Varanasi',
      villageOrArea: 'Chiraigaon Block, Varanasi',
      phone: '97XXX-XX219',
      preferredLanguage: 'hi',
      roleLabel: {
        en: 'Homemaker & Rural Household',
        hi: 'गृहिणी व ग्रामीण परिवार',
        mr: 'गृहिणी व ग्रामीण कुटुंब',
      },
    },
    eligibility: {
      occupation: 'homemaker',
      ageGroup: '26_40',
      state: 'Uttar Pradesh',
      district: 'Varanasi',
      areaType: 'rural',
      incomeRange: 'below_1l',
      ownsFarmland: false,
      isEnrolledStudent: false,
      hasRationCard: true,
      livesInKutchaHouse: true,
      isWomanApplicant: true,
      seeksSkillOrLoan: false,
      isTaxPayerOrHighPension: false,
    },
  },
  {
    id: 'ananya-student',
    badge: {
      en: 'College Student (Maharashtra)',
      hi: 'कॉलेज छात्रा (महाराष्ट्र)',
      mr: 'महाविद्यालयीन विद्यार्थिनी (महाराष्ट्र)',
    },
    citizen: {
      id: 'ananya-student',
      name: 'Ananya Deshmukh',
      state: 'Maharashtra',
      district: 'Nagpur',
      villageOrArea: 'Dharampeth, Nagpur',
      phone: '96XXX-XX805',
      preferredLanguage: 'en',
      roleLabel: {
        en: 'Engineering Student',
        hi: 'कॉलेज छात्रा',
        mr: 'अभियांत्रिकी विद्यार्थिनी',
      },
    },
    eligibility: {
      occupation: 'student',
      ageGroup: '18_25',
      state: 'Maharashtra',
      district: 'Nagpur',
      areaType: 'urban',
      incomeRange: '1l_2_5l',
      ownsFarmland: false,
      isEnrolledStudent: true,
      hasRationCard: true,
      livesInKutchaHouse: false,
      isWomanApplicant: true,
      seeksSkillOrLoan: true,
      isTaxPayerOrHighPension: false,
    },
  },
];

export const INDIAN_STATES = [
  'Maharashtra',
  'Uttar Pradesh',
  'Madhya Pradesh',
  'Rajasthan',
  'Bihar',
  'Gujarat',
  'Karnataka',
  'Tamil Nadu',
  'West Bengal',
  'Other State / UT',
] as const;

export function getDefaultPersona(lang: Language = 'en'): DemoPersonaPreset {
  if (lang === 'mr') return DEMO_PERSONAS[0];
  if (lang === 'hi') return DEMO_PERSONAS[1];
  return DEMO_PERSONAS[0];
}

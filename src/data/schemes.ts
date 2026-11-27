import { Language, Scheme } from '../types/app';

export function formatSchemeTitle(scheme: Scheme, language: Language): string {
  const title = scheme.title[language];
  return title.includes(scheme.code) ? title : `${title} (${scheme.code})`;
}

export const SCHEMES: Scheme[] = [
  {
    id: 'pm-kisan',
    code: 'PM-KISAN',
    category: 'agriculture',
    level: 'central',
    lastChecked: '2026-11-27',
    officialSourceUrl: 'https://pmkisan.gov.in/',
    officialSourceLabel: 'pmkisan.gov.in',
    requiredDocs: ['aadhaar', 'passbook', 'landRecord', 'photo'],
    title: {
      en: 'PM-KISAN Samman Nidhi',
      hi: 'पीएम-किसान सम्मान निधि',
      mr: 'पीएम-किसान सन्मान निधी',
    },
    department: {
      en: 'Ministry of Agriculture & Farmers Welfare',
      hi: 'कृषि एवं किसान कल्याण मंत्रालय',
      mr: 'कृषी आणि शेतकरी कल्याण मंत्रालय',
    },
    shortDescription: {
      en: 'Annual income support of ₹6,000 in three equal installments of ₹2,000 for eligible landholding farmer families.',
      hi: 'पात्र भूमिधारक किसान परिवारों को तीन समान किस्तों (₹2,000 प्रत्येक) में ₹6,000 वार्षिक आय सहायता।',
      mr: 'पात्र जमीनधारक शेतकरी कुटुंबांना तीन समान हप्त्यांत (प्रत्येकी ₹2,000) वार्षिक ₹6,000 उत्पन्न सहाय्य.',
    },
    simpleSummary: {
      en: 'Get ₹2,000 every 4 months (₹6,000/year) directly into your Aadhaar-linked bank account.',
      hi: 'हर 4 महीने में ₹2,000 (साल में ₹6,000) सीधे आधार-लिंक्ड बैंक खाते में प्राप्त करें।',
      mr: 'दर 4 महिन्यांनी ₹2,000 (वर्षाकाठी ₹6,000) थेट आधार-लिंक्ड बँक खात्यात मिळवा.',
    },
    overview: {
      en: 'Pradhan Mantri Kisan Samman Nidhi (PM-KISAN) is a Central Sector scheme providing direct income support to landholding farmer families across India to supplement agricultural input and household needs.',
      hi: 'प्रधानमंत्री किसान सम्मान निधि (PM-KISAN) एक केंद्रीय क्षेत्र की योजना है जो खेती की ज़रूरतों को पूरा करने के लिए देश भर के भूमिधारक किसान परिवारों को सीधी आर्थिक सहायता देती है।',
      mr: 'प्रधानमंत्री किसान सन्मान निधी (PM-KISAN) ही एक केंद्र पुरस्कृत योजना असून शेती खर्चास हातभार लावण्यासाठी देशभरातील जमीनधारक शेतकरी कुटुंबांना थेट आर्थिक मदत दिली जाते.',
    },
    whoCanApply: {
      en: 'Indian landholding farmer families (husband, wife, and minor children) owning cultivable agricultural land as per state/UT land records, excluding specified higher-income/taxpayer categories.',
      hi: 'भारतीय भूमिधारक किसान परिवार (पति, पत्नी और नाबालिग बच्चे) जिनके पास राज्य भूमि रिकॉर्ड के अनुसार खेती योग्य भूमि हो और जो अपवर्जन श्रेणी में न आते हों।',
      mr: 'भारतीय जमीनधारक शेतकरी कुटुंब (पती, पत्नी व अल्पवयीन मुले) ज्यांच्या नावे राज्य भूमी अभिलेखांनुसार लागवडीयोग्य जमीन आहे आणि जे अपवर्जन श्रेणीत येत नाहीत.',
    },
    benefits: {
      en: [
        '₹6,000 per year released in three 4-monthly installments of ₹2,000',
        '100% Direct Benefit Transfer (DBT) directly into beneficiary bank account',
        'Supports seasonal seed, fertilizer, and small farm expenses',
      ],
      hi: [
        'प्रति वर्ष ₹6,000 सहायता (हर 4 महीने में ₹2,000 की तीन किस्तें)',
        'लाभार्थी के बैंक खाते में 100% सीधा डीबीटी (DBT) ट्रांसफर',
        'बीज, खाद और खेती से जुड़े मौसमी खर्चों में उपयोगी',
      ],
      mr: [
        'दरवर्षी ₹6,000 मदत (दर 4 महिन्यांनी ₹2,000 चे तीन हप्ते)',
        'लाभार्थीच्या बँक खात्यात 100% थेट डीबीटी (DBT) हस्तांतरण',
        'बियाणे, खते आणि शेतीच्या हंगामी खर्चासाठी उपयुक्त',
      ],
    },
    eligibilityConditions: {
      en: [
        'Indian citizen belonging to a landholding farmer household',
        'Cultivable agricultural land recorded in state revenue records',
        'No family member is an income tax payer or high-income pensioner (>₹10,000/month, excluding MTS/Class IV)',
      ],
      hi: [
        'भारतीय नागरिक और भूमिधारक किसान परिवार का सदस्य होना चाहिए',
        'राजस्व अभिलेखों (7/12 या खतौनी) में खेती योग्य भूमि दर्ज होनी चाहिए',
        'परिवार का कोई सदस्य आयकर दाता या ₹10,000/माह से अधिक सरकारी पेंशनभोगी न हो',
      ],
      mr: [
        'भारतीय नागरिक आणि जमीनधारक शेतकरी कुटुंबातील असावा',
        'महसूल नोंदींमध्ये (7/12 किंवा खतौनी) लागवडीयोग्य जमीन नोंदलेली असावी',
        'कुटुंबातील कोणी आयकर दाता किंवा ₹10,000/महिना पेक्षा जास्त पेन्शन घेणारे नसावे',
      ],
    },
    howToApply: {
      en: [
        'Keep Aadhaar, bank passbook, and 7/12 / Khatauni land extract ready.',
        'Register online through pmkisan.gov.in ("New Farmer Registration") or visit a Common Service Centre (CSC).',
        'Complete mandatory e-KYC with Aadhaar OTP or biometric verification.',
      ],
      hi: [
        'आधार, बैंक पासबुक और 7/12 या खतौनी की प्रति तैयार रखें।',
        'pmkisan.gov.in ("New Farmer Registration") या नज़दीकी CSC केंद्र से आवेदन करें।',
        'आधार OTP या बायोमेट्रिक के माध्यम से अनिवार्य e-KYC पूरा करें।',
      ],
      mr: [
        'आधार कार्ड, बँक पासबुक आणि 7/12 उतारा तयार ठेवा.',
        'pmkisan.gov.in ("New Farmer Registration") वरून किंवा जवळच्या CSC केंद्रावर नोंदणी करा.',
        'आधार OTP किंवा बायोमेट्रिकद्वारे अनिवार्य e-KYC पूर्ण करा.',
      ],
    },
    applicationProcess: {
      en: [
        'Submit Aadhaar, land details, and bank linkage info on portal/CSC.',
        'State/District nodal officer verifies land records and exclusion criteria.',
        'Approved beneficiaries appear on the village list and receive DBT installments.',
      ],
      hi: [
        'पोर्टल या CSC पर आधार, भूमि विवरण और बैंक जानकारी दर्ज करें।',
        'राज्य/जिला अधिकारी भूमि रिकॉर्ड और पात्रता शर्तों का सत्यापन करते हैं।',
        'स्वीकृति के बाद लाभार्थी सूची में नाम जुड़ता है और किस्त सीधे खाते में आती है।',
      ],
      mr: [
        'पोर्टल किंवा CSC वर आधार, जमीन तपशील व बँक माहिती सबमिट करा.',
        'राज्य/जिल्हा अधिकारी भूमी अभिलेख व अटींची पडताळणी करतात.',
        'मंजुरीनंतर गावच्या यादीत नाव येते आणि हप्ते थेट खात्यात जमा होतात.',
      ],
    },
    faqs: [
      {
        q: {
          en: 'Do tenant farmers without land ownership qualify for PM-KISAN?',
          hi: 'क्या बिना भूमि स्वामित्व वाले बटाईदार किसान PM-KISAN के पात्र हैं?',
          mr: 'स्वतःची जमीन नसलेले कुळ शेतकरी PM-KISAN साठी पात्र आहेत का?',
        },
        a: {
          en: 'No. PM-KISAN requires cultivable land ownership in revenue records. Tenant farmers may explore PM Fasal Bima Yojana (PMFBY).',
          hi: 'नहीं। PM-KISAN के लिए राजस्व रिकॉर्ड में भूमि स्वामित्व ज़रूरी है। बटाईदार किसान फसल बीमा योजना (PMFBY) देख सकते हैं।',
          mr: 'नाही. PM-KISAN साठी महसूल नोंदीत जमीन मालकी आवश्यक आहे. कुळ शेतकरी पीक विमा योजना (PMFBY) पाहू शकतात.',
        },
      },
    ],
    estimatedTimeline: {
      en: 'Verified through State Nodal Office (timeline varies by district)',
      hi: 'राज्य नोडल कार्यालय द्वारा सत्यापन (समय जिले के अनुसार भिन्न)',
      mr: 'राज्य नोडल कार्यालयाद्वारे पडताळणी (कालावधी जिल्ह्यानुसार बदलतो)',
    },
  },
  {
    id: 'pmfby',
    code: 'PMFBY',
    category: 'agriculture',
    level: 'central',
    lastChecked: '2026-11-27',
    officialSourceUrl: 'https://pmfby.gov.in/',
    officialSourceLabel: 'pmfby.gov.in',
    requiredDocs: ['aadhaar', 'passbook', 'landRecord', 'photo'],
    title: {
      en: 'Pradhan Mantri Fasal Bima Yojana',
      hi: 'प्रधानमंत्री फसल बीमा योजना',
      mr: 'प्रधानमंत्री पीक विमा योजना',
    },
    department: {
      en: 'Ministry of Agriculture & Farmers Welfare',
      hi: 'कृषि एवं किसान कल्याण मंत्रालय',
      mr: 'कृषी आणि शेतकरी कल्याण मंत्रालय',
    },
    shortDescription: {
      en: 'Crop insurance protecting farmers against natural calamities, pests, and weather losses with capped farmer premiums.',
      hi: 'प्राकृतिक आपदा, कीट और मौसम नुकसान से फसल सुरक्षा के लिए किफायती किसान प्रीमियम बीमा।',
      mr: 'नैसर्गिक आपत्ती, कीड आणि हवामान बदलामुळे होणाऱ्या पीक नुकसानीपासून संरक्षण देणारी विमा योजना.',
    },
    simpleSummary: {
      en: 'Protect your Kharif or Rabi crops against drought, flood, and hail at low farmer premium rates (2% Kharif, 1.5% Rabi).',
      hi: 'सूखा, बाढ़ या ओलों से फसल नुकसान पर कम प्रीमियम (खरीफ 2%, रबी 1.5%) में बीमा सुरक्षा पाएं।',
      mr: 'दुष्काळ, पूर किंवा गारपिटीपासून पिकाचे संरक्षण करा — अत्यंत कमी प्रीमियम दरात (खरीप 2%, रब्बी 1.5%).',
    },
    overview: {
      en: 'PMFBY provides comprehensive insurance coverage against crop failure from pre-sowing to post-harvest stages, helping stabilize farmer incomes after extreme weather.',
      hi: 'PMFBY बुवाई से पहले से लेकर कटाई के बाद तक फसल नुकसान के विरुद्ध व्यापक बीमा कवच प्रदान करती है ताकि किसानों की आय स्थिर रहे।',
      mr: 'PMFBY पेरणीपूर्वीपासून कापणीपर्यंतच्या हवामान जोखमींपासून व्यापक विमा संरक्षण देऊन शेतकऱ्यांचे उत्पन्न सुरक्षित ठेवते.',
    },
    whoCanApply: {
      en: 'Both landowner farmers and sharecroppers/tenant farmers cultivating notified crops in notified areas.',
      hi: 'अधिसूचित क्षेत्रों में अधिसूचित फसल उगाने वाले भूमि मालिक और वैध बटाईदार/पट्टेदार किसान।',
      mr: 'अधिसूचित क्षेत्रात अधिसूचित पिके घेणारे जमीन मालक तसेच वैध कुळ व बटाईदार शेतकरी.',
    },
    benefits: {
      en: [
        'Maximum farmer premium capped at 2% (Kharif), 1.5% (Rabi), and 5% (commercial/horticultural crops)',
        'Government subsidizes the remaining actuarial insurance premium',
        'Direct bank settlement of assessed crop loss claims',
      ],
      hi: [
        'किसान प्रीमियम अधिकतम 2% (खरीफ), 1.5% (रबी) और 5% (बागवानी/वाणिज्यिक फसल)',
        'शेष बीमा प्रीमियम का भुगतान केंद्र व राज्य सरकार द्वारा किया जाता है',
        'नुकसान आकलन के बाद मुआवजा सीधे बैंक खाते में मिलता है',
      ],
      mr: [
        'शेतकरी हप्ता मर्यादा: खरीप 2%, रब्बी 1.5% आणि नगदी/फळपिकांसाठी 5%',
        'उर्वरित विमा हप्ता केंद्र व राज्य शासनाकडून अनुदान स्वरूपात भरला जातो',
        'पीक नुकसानीची रक्कम थेट बँक खात्यात जमा होते',
      ],
    },
    eligibilityConditions: {
      en: [
        'Cultivating notified crop in an insured season before enrollment cut-off',
        'Possess 7/12 land record or valid tenancy/sharecropping agreement',
        'Active bank account for claim settlement',
      ],
      hi: [
        'नामांकन अंतिम तिथि से पहले अधिसूचित फसल की बुवाई',
        '7/12 भूमि रिकॉर्ड या वैध बटाईदारी करार का प्रमाण',
        'मुआवजा प्राप्ति के लिए सक्रिय बैंक खाता',
      ],
      mr: [
        'नोंदणी मुदतीपूर्वी अधिसूचित हंगामी पिकाची पेरणी',
        '7/12 उतारा किंवा वैध भाडेपट्टा/कुळ करारपत्र',
        'नुकसानभरपाईसाठी सक्रिय बँक खाते',
      ],
    },
    howToApply: {
      en: [
        'Apply online via pmfby.gov.in, bank branch, or local CSC center before seasonal cut-off.',
        'Select district, season, crop, and insured area in hectares.',
      ],
      hi: [
        'मौसम की अंतिम तिथि से पहले pmfby.gov.in, बैंक शाखा या CSC के माध्यम से आवेदन करें।',
        'जिला, फसल का मौसम, फसल और रकबा विवरण दर्ज करें।',
      ],
      mr: [
        'हंगामाच्या अंतिम तारखेपूर्वी pmfby.gov.in, बँक शाखा किंवा CSC केंद्रावर अर्ज करा.',
        'जिल्हा, हंगाम, पीक आणि क्षेत्रफळ तपशील नोंदवा.',
      ],
    },
    applicationProcess: {
      en: [
        'Submit sowing certificate and premium share.',
        'Report localized calamity within 72 hours via Krishi Rakshak / portal if damage occurs.',
        'Claim amount is transferred directly after yield/survey assessment.',
      ],
      hi: [
        'बुवाई विवरण और निर्धारित प्रीमियम जमा करें।',
        'आकस्मिक आपदा होने पर 72 घंटे के भीतर फसल नुकसान की सूचना दर्ज करें।',
        'सर्वे और उपज आकलन के बाद दावा राशि खाते में आती है।',
      ],
      mr: [
        'पेरणी दाखला व विमा हप्ता जमा करा.',
        'अचानक आपत्ती आल्यास 72 तासांत नुकसानीची पूर्वसूचना नोंदवा.',
        'पाहणी व उत्पन्न अहवालानंतर भरपाई खात्यात जमा होते.',
      ],
    },
    faqs: [
      {
        q: {
          en: 'Is PMFBY mandatory for farmers with Kisan Credit Card loans?',
          hi: 'क्या KCC ऋण लेने वाले किसानों के लिए फसल बीमा अनिवार्य है?',
          mr: 'पीक कर्ज (KCC) घेतलेल्या शेतकऱ्यांसाठी पीक विमा सक्तीचा आहे का?',
        },
        a: {
          en: 'No. Since Kharif 2020, PMFBY is voluntary for all farmers, including loanee farmers.',
          hi: 'नहीं। खरीफ 2020 से यह सभी किसानों (ऋणी किसानों सहित) के लिए स्वैच्छिक है।',
          mr: 'नाही. खरीप 2020 पासून ही योजना कर्जदार शेतकऱ्यांसह सर्वांसाठी ऐच्छिक करण्यात आली आहे.',
        },
      },
    ],
    estimatedTimeline: {
      en: 'Seasonal enrollment before cut-off; claims follow harvest yield surveys',
      hi: 'मौसमी नामांकन अंतिम तिथि तक; कटाई सर्वे के बाद दावा निपटान',
      mr: 'हंगामी नोंदणी मुदतीपर्यंत; कापणी सर्वेक्षणानंतर दावे निकाली',
    },
  },
  {
    id: 'ayushman',
    code: 'PM-JAY',
    category: 'health',
    level: 'central',
    lastChecked: '2026-11-27',
    officialSourceUrl: 'https://nha.gov.in/',
    officialSourceLabel: 'nha.gov.in / beneficiary.nha.gov.in',
    requiredDocs: ['aadhaar', 'rationCard', 'photo'],
    title: {
      en: 'Ayushman Bharat (PM-JAY)',
      hi: 'आयुष्मान भारत (PM-JAY)',
      mr: 'आयुष्मान भारत (PM-JAY)',
    },
    department: {
      en: 'National Health Authority (NHA)',
      hi: 'राष्ट्रीय स्वास्थ्य प्राधिकरण (NHA)',
      mr: 'राष्ट्रीय आरोग्य प्राधिकरण (NHA)',
    },
    shortDescription: {
      en: 'Cashless hospital treatment cover up to ₹5 lakh per family per year across empanelled public and private hospitals.',
      hi: 'सूचीबद्ध सरकारी और निजी अस्पतालों में प्रति परिवार प्रति वर्ष ₹5 लाख तक का कैशलेस इलाज।',
      mr: 'नोंदणीकृत सरकारी व खाजगी रुग्णालयांत प्रति कुटुंब प्रति वर्ष ₹5 लाखांपर्यंत मोफत कॅशलेस उपचार.',
    },
    simpleSummary: {
      en: 'Get up to ₹5 lakh/year free hospitalization cover for surgery, medicines, and tests across India.',
      hi: 'पूरे परिवार के लिए साल में ₹5 लाख तक का मुफ्त अस्पताल इलाज, जांच और दवाइयां।',
      mr: 'संपूर्ण कुटुंबासाठी वर्षाला ₹5 लाखांपर्यंत रुग्णालयातील शस्त्रक्रिया, तपासण्या व औषधे मोफत.',
    },
    overview: {
      en: 'Ayushman Bharat Pradhan Mantri Jan Arogya Yojana (PM-JAY) protects economically vulnerable families from catastrophic medical expenses with cashless secondary and tertiary care hospitalization.',
      hi: 'आयुष्मान भारत प्रधानमंत्री जन आरोग्य योजना (PM-JAY) आर्थिक रूप से कमजोर परिवारों को गंभीर बीमारियों के बड़े अस्पताल खर्च से बचाने के लिए कैशलेस उपचार देती है।',
      mr: 'आयुष्मान भारत प्रधानमंत्री जन आरोग्य योजना (PM-JAY) गरीब व गरजू कुटुंबांना मोठ्या आजारांच्या रुग्णालय खर्चापासून वाचवण्यासाठी मोफत कॅशलेस आरोग्य कवच देते.',
    },
    whoCanApply: {
      en: 'Households listed in SECC 2011 deprivation categories, eligible state Ration Card schemes, and senior citizens aged 70+ under the Vaya Vandana extension.',
      hi: 'SECC 2011 पात्रता सूची में शामिल परिवार, पात्र राज्य राशन कार्ड धारक, तथा 70+ वर्ष के वरिष्ठ नागरिक (आयुष्मान वय वंदना के अंतर्गत)।',
      mr: 'SECC 2011 यादीतील कुटुंबे, पात्र राज्य रेशन कार्डधारक, तसेच 70 वर्षांवरील ज्येष्ठ नागरिक (वय वंदना अंतर्गत).',
    },
    benefits: {
      en: [
        'Up to ₹5,00,000 cashless hospitalization cover per family per year',
        'Covers pre-hospitalization (3 days) and post-hospitalization (15 days) diagnostics & medicines',
        'No cap on family size or age; nationwide hospital portability',
      ],
      hi: [
        'प्रति परिवार प्रति वर्ष ₹5,00,000 तक का कैशलेस अस्पताल उपचार',
        'भर्ती से 3 दिन पहले और छुट्टी के 15 दिन बाद तक की जांच व दवाइयां शामिल',
        'परिवार के आकार या उम्र की कोई सीमा नहीं; पूरे देश में मान्य',
      ],
      mr: [
        'दरवर्षी प्रति कुटुंब ₹5,00,000 पर्यंत कॅशलेस रुग्णालय उपचार',
        'भरतीपूर्वीचे 3 दिवस व डिस्चार्जनंतरच्या 15 दिवसांच्या तपासण्या व औषधे समाविष्ट',
        'कुटुंब सदस्य संख्या किंवा वयाची मर्यादा नाही; देशभरात वैध',
      ],
    },
    eligibilityConditions: {
      en: [
        'Household listed in SECC / eligible state database, OR citizen aged 70+ (Vaya Vandana)',
        'Aadhaar e-KYC verification and Ration Card / family linkage',
      ],
      hi: [
        'SECC या पात्र राज्य परिवार सूची में नाम, अथवा 70+ वर्ष आयु के वरिष्ठ नागरिक',
        'आधार e-KYC सत्यापन और राशन कार्ड द्वारा परिवार मिलान',
      ],
      mr: [
        'SECC किंवा पात्र राज्य कुटुंब यादीत नाव, किंवा 70+ वर्षे वयाचे ज्येष्ठ नागरिक',
        'आधार e-KYC पडताळणी आणि रेशन कार्डद्वारे कुटुंब संलग्नता',
      ],
    },
    howToApply: {
      en: [
        'Check eligibility on beneficiary.nha.gov.in using mobile OTP or Ration Card.',
        'Complete Aadhaar e-KYC online or at an empanelled hospital Ayushman Mitra desk.',
      ],
      hi: [
        'beneficiary.nha.gov.in पर मोबाइल नंबर या राशन कार्ड से पात्रता जांचें।',
        'ऑनलाइन या सूचीबद्ध अस्पताल के आयुष्मान मित्र डेस्क पर आधार e-KYC कराएं।',
      ],
      mr: [
        'beneficiary.nha.gov.in वर मोबाईल क्रमांक किंवा रेशन कार्डद्वारे पात्रता तपासा.',
        'ऑनलाइन किंवा संलग्न रुग्णालयातील आयुष्मान मित्र कक्षात आधार e-KYC पूर्ण करा.',
      ],
    },
    applicationProcess: {
      en: [
        'Verify family record via Aadhaar / Ration Card.',
        'Download Ayushman Card once e-KYC is approved.',
        'Present Ayushman Card at any empanelled hospital for cashless admission.',
      ],
      hi: [
        'आधार और राशन कार्ड से परिवार की पुष्टि करें।',
        'e-KYC स्वीकृत होते ही डिजिटल आयुष्मान कार्ड डाउनलोड करें।',
        'सूचीबद्ध अस्पताल में कार्ड दिखाकर कैशलेस इलाज कराएं।',
      ],
      mr: [
        'आधार व रेशन कार्डद्वारे कुटुंब पडताळणी करा.',
        'e-KYC मंजूर झाल्यानंतर डिजिटल आयुष्मान कार्ड डाउनलोड करा.',
        'नोंदणीकृत रुग्णालयात कार्ड दाखवून कॅशलेस उपचार घ्या.',
      ],
    },
    faqs: [
      {
        q: {
          en: 'Can senior citizens aged 70 and above get PM-JAY regardless of income?',
          hi: 'क्या 70 वर्ष या उससे अधिक के वरिष्ठ नागरिक आय सीमा के बिना पात्र हैं?',
          mr: '70 वर्षे व त्यावरील ज्येष्ठ नागरिकांना उत्पन्नाची अट न राहता लाभ मिळतो का?',
        },
        a: {
          en: 'Yes, under the Ayushman Vaya Vandana extension, senior citizens aged 70+ are eligible for ₹5 lakh cover regardless of income.',
          hi: 'हाँ, आयुष्मान वय वंदना विस्तार के तहत 70+ वर्ष के सभी वरिष्ठ नागरिक आय की परवाह किए बिना ₹5 लाख कवच के पात्र हैं।',
          mr: 'होय, आयुष्मान वय वंदना योजनेअंतर्गत 70+ वयोगटातील सर्व ज्येष्ठ नागरिक उत्पन्नाची अट न ठेवता ₹5 लाख कवचास पात्र आहेत.',
        },
      },
    ],
    estimatedTimeline: {
      en: 'Instant to few days after Aadhaar e-KYC & state approval',
      hi: 'आधार e-KYC व राज्य सत्यापन के बाद तुरंत से कुछ दिन',
      mr: 'आधार e-KYC आणि राज्य मंजुरीनंतर त्वरित ते काही दिवस',
    },
  },
  {
    id: 'pmay-g',
    code: 'PMAY-G',
    category: 'housing',
    level: 'central',
    lastChecked: '2026-11-27',
    officialSourceUrl: 'https://pmayg.nic.in/',
    officialSourceLabel: 'pmayg.nic.in',
    requiredDocs: ['aadhaar', 'passbook', 'kutchaProof', 'photo'],
    title: {
      en: 'PM Awaas Yojana – Gramin',
      hi: 'प्रधानमंत्री आवास योजना (ग्रामीण)',
      mr: 'प्रधानमंत्री आवास योजना (ग्रामीण)',
    },
    department: {
      en: 'Ministry of Rural Development',
      hi: 'ग्रामीण विकास मंत्रालय',
      mr: 'ग्रामीण विकास मंत्रालय',
    },
    shortDescription: {
      en: 'Stage-wise financial assistance (₹1.20 lakh in plains / ₹1.30 lakh in hilly areas) to build a durable pucca rural house.',
      hi: 'ग्रामीण क्षेत्रों में पक्का घर बनाने के लिए किस्तों में ₹1.20 लाख (पहाड़ी क्षेत्रों में ₹1.30 लाख) की वित्तीय सहायता।',
      mr: 'ग्रामीण भागात पक्के घर बांधण्यासाठी टप्प्याटप्प्याने ₹1.20 लाख (डोंगराळ भागात ₹1.30 लाख) आर्थिक अनुदान.',
    },
    simpleSummary: {
      en: 'Financial grant in installments to help houseless or kutcha-house village families build a strong pucca home.',
      hi: 'गांव में बेघर या कच्चे मकान वाले परिवारों को पक्का घर बनाने के लिए सरकारी सहायता।',
      mr: 'गावातील बेघर किंवा कच्च्या घरात राहणाऱ्या कुटुंबांना पक्के घर बांधण्यासाठी थेट मदत.',
    },
    overview: {
      en: 'PMAY-G aims to provide a pucca house with basic amenities (sanitation, electricity, clean cooking fuel) to rural households who are houseless or living in zero/one/two-room kutcha dwellings.',
      hi: 'PMAY-G का उद्देश्य बेघर या कच्चे मकान में रहने वाले ग्रामीण परिवारों को शौचालय, बिजली और स्वच्छ ईंधन जैसी बुनियादी सुविधाओं सहित पक्का घर उपलब्ध कराना है।',
      mr: 'PMAY-G चा उद्देश बेघर किंवा कच्च्या घरात राहणाऱ्या ग्रामीण कुटुंबांना शौचालय, वीज व स्वच्छ इंधनासह टिकाऊ पक्के घर उपलब्ध करून देणे आहे.',
    },
    whoCanApply: {
      en: 'Rural households verified by Gram Sabha under SECC / Awaas+ housing deprivation criteria who do not own a pucca house.',
      hi: 'SECC / Awaas+ आवास वंचित सूची में शामिल और ग्राम सभा द्वारा सत्यापित ग्रामीण परिवार जिनके पास पक्का घर न हो।',
      mr: 'SECC / Awaas+ यादीत समाविष्ट आणि ग्रामसभेद्वारे तपासलेली ग्रामीण कुटुंबे ज्यांच्याकडे पक्के घर नाही.',
    },
    benefits: {
      en: [
        '₹1.20 lakh grant in plain areas; ₹1.30 lakh in hilly/difficult/IAP areas',
        '90–95 person-days of unskilled wage support converged with MGNREGA',
        'Separate assistance for toilet construction under Swachh Bharat Mission',
      ],
      hi: [
        'मैदानी क्षेत्रों में ₹1.20 लाख और पहाड़ी/कठिन क्षेत्रों में ₹1.30 लाख निर्माण अनुदान',
        'मनरेगा के अंतर्गत 90–95 दिन की अकुशल मजदूरी सहायता',
        'स्वच्छ भारत मिशन के तहत शौचालय निर्माण हेतु अतिरिक्त सहायता',
      ],
      mr: [
        'सपाट भागात ₹1.20 लाख तर डोंगराळ/दुर्गम भागात ₹1.30 लाख बांधकाम अनुदान',
        'मनरेगा अंतर्गत 90–95 दिवसांचे अकुशल रोजगार मजुरी सहाय्य',
        'स्वच्छ भारत अभियानांतर्गत शौचालय बांधकामासाठी स्वतंत्र मदत',
      ],
    },
    eligibilityConditions: {
      en: [
        'Resident of a rural Gram Panchayat area',
        'Houseless or living in a kutcha house with 0, 1, or 2 rooms',
        'Household has not previously availed a central/state housing grant',
      ],
      hi: [
        'ग्रामीण ग्राम पंचायत क्षेत्र का निवासी होना चाहिए',
        'बेघर होना या 0, 1 या 2 कमरों वाले कच्चे घर में निवास',
        'परिवार ने पहले किसी सरकारी आवास योजना का लाभ न लिया हो',
      ],
      mr: [
        'ग्रामीण ग्रामपंचायत क्षेत्रातील रहिवासी असावा',
        'बेघर किंवा 0, 1 किंवा 2 खोल्यांच्या कच्च्या घरात वास्तव्य',
        'कुटुंबाने यापूर्वी कोणत्याही शासकीय घरकुल योजनेचा लाभ घेतलेला नसावा',
      ],
    },
    howToApply: {
      en: [
        'Check inclusion in Awaas+ / Gram Panchayat priority list via Gram Rozgar Sahayak or Block office.',
        'Submit Aadhaar, bank passbook, MGNREGA job card (if applicable), and existing house geo-tagged photo.',
      ],
      hi: [
        'ग्राम पंचायत या ग्राम रोजगार सहायक के पास Awaas+ प्राथमिकता सूची में नाम जांचें।',
        'आधार, बैंक पासबुक और वर्तमान कच्चे मकान की जियो-टैग फोटो के साथ सत्यापन कराएं।',
      ],
      mr: [
        'ग्रामपंचायत किंवा ग्रामसेवकाकडे Awaas+ प्राधान्य यादीत नाव तपासा.',
        'आधार, बँक पासबुक आणि सध्याच्या कच्च्या घराच्या फोटोसह पडताळणी पूर्ण करा.',
      ],
    },
    applicationProcess: {
      en: [
        'Gram Sabha verification & AwaasSoft registration.',
        'Geo-tagged inspection of existing dwelling and sanction order issue.',
        'Installments released directly into Aadhaar-seeded bank account as construction progresses.',
      ],
      hi: [
        'ग्राम सभा सत्यापन और AwaasSoft पोर्टल पर पंजीकरण।',
        'मौजूदा घर के जियो-टैग निरीक्षण के बाद स्वीकृति आदेश जारी।',
        'निर्माण के प्रत्येक चरण पर किस्त सीधे बैंक खाते में जारी होती है।',
      ],
      mr: [
        'ग्रामसभा पडताळणी आणि AwaasSoft वर नोंदणी.',
        'सध्याच्या घराची जिओ-टॅग पाहणी व मंजुरी आदेश.',
        'बांधकामाच्या टप्प्यानुसार हप्ते थेट बँक खात्यात जमा केले जातात.',
      ],
    },
    faqs: [
      {
        q: {
          en: 'Can I apply online individually without Gram Panchayat verification?',
          hi: 'क्या ग्राम पंचायत सत्यापन के बिना अकेले ऑनलाइन आवेदन कर सकते हैं?',
          mr: 'ग्रामपंचायत पडताळणीशिवाय स्वतंत्रपणे ऑनलाइन अर्ज करता येतो का?',
        },
        a: {
          en: 'Beneficiary selection is finalized through Gram Sabha verification and state Awaas+ surveys, not open self-registration alone.',
          hi: 'लाभार्थी चयन ग्राम सभा सत्यापन और राज्य के Awaas+ सर्वे के आधार पर अंतिम होता है।',
          mr: 'लाभार्थी निवड ग्रामसभेच्या मंजुरीने व Awaas+ सर्वेक्षण यादीनुसारच अंतिम होते.',
        },
      },
    ],
    estimatedTimeline: {
      en: 'Follows Gram Sabha priority cycle & state sanction targets',
      hi: 'ग्राम सभा प्राथमिकता सूची और राज्य आवंटन चक्र के अनुसार',
      mr: 'ग्रामसभा प्राधान्य यादी आणि राज्य मंजुरी टप्प्यांनुसार',
    },
  },
  {
    id: 'nsp-post-matric',
    code: 'NSP',
    category: 'education',
    level: 'central',
    isIllustrativeDemo: true,
    lastChecked: '2026-11-27',
    officialSourceUrl: 'https://scholarships.gov.in/',
    officialSourceLabel: 'scholarships.gov.in',
    requiredDocs: ['aadhaar', 'studentId', 'incomeCert', 'passbook', 'photo'],
    title: {
      en: 'National Scholarship Portal (Post-Matric)',
      hi: 'राष्ट्रीय छात्रवृत्ति पोर्टल (पोस्ट-मैट्रिक)',
      mr: 'राष्ट्रीय शिष्यवृत्ती पोर्टल (मॅट्रिकोत्तर)',
    },
    department: {
      en: 'Multiple Central Ministries via NSP',
      hi: 'विभिन्न केंद्रीय मंत्रालय (NSP पोर्टल)',
      mr: 'विविध केंद्रीय मंत्रालये (NSP पोर्टल)',
    },
    shortDescription: {
      en: 'Central platform for Post-Matric, Merit-cum-Means, and sector scholarships for school and college students.',
      hi: 'कॉलेज, उच्चतर माध्यमिक और व्यावसायिक छात्रों के लिए पोस्ट-मैट्रिक व योग्यता-सह-साधन छात्रवृत्ति का एकीकृत पोर्टल।',
      mr: 'महाविद्यालयीन आणि उच्च माध्यमिक विद्यार्थ्यांसाठी मॅट्रिकोत्तर व गुणवत्ता शिष्यवृत्तीचे एकीकृत पोर्टल.',
    },
    simpleSummary: {
      en: 'Apply in one place for tuition fee reimbursement and study allowance if your family income meets scheme limits.',
      hi: 'यदि पारिवारिक आय निर्धारित सीमा में है, तो स्कूल-कॉलेज फीस और पढ़ाई भत्ते के लिए एक स्थान पर आवेदन करें।',
      mr: 'कौटुंबिक उत्पन्न मर्यादेत असल्यास शिक्षण शुल्क व अभ्यास भत्त्यासाठी एकाच ठिकाणी अर्ज करा.',
    },
    overview: {
      en: 'The National Scholarship Portal (NSP) hosts central scholarship schemes across SC, ST, OBC, Minority, Disability, and Merit categories. Exact award amounts and income ceilings vary by specific ministry scheme (illustrative checklist shown here).',
      hi: 'राष्ट्रीय छात्रवृत्ति पोर्टल (NSP) पर विभिन्न मंत्रालयों की छात्रवृत्ति योजनाएँ उपलब्ध हैं। सटीक राशि और आय सीमा चुनी गई उप-योजना के अनुसार बदलती है (यहाँ सामान्य उदाहरण दिखाया गया है)।',
      mr: 'राष्ट्रीय शिष्यवृत्ती पोर्टलवर (NSP) विविध मंत्रालयांच्या शिष्यवृत्ती योजना एकत्रित आहेत. अचूक रक्कम व उत्पन्न मर्यादा निवडलेल्या उप-योजनेनुसार बदलते (येथे नमुना माहिती दिली आहे).',
    },
    whoCanApply: {
      en: 'Indian students studying in Class 11, Class 12, diploma, undergraduate, or postgraduate courses at recognized institutions meeting scheme income/merit rules.',
      hi: 'मान्यता प्राप्त संस्थान में कक्षा 11, 12, डिप्लोमा, स्नातक या स्नातकोत्तर स्तर पर पढ़ने वाले भारतीय छात्र जो आय व अंक नियम पूरे करते हों।',
      mr: 'मान्यताप्राप्त संस्थेत इयत्ता 11 वी, 12 वी, डिप्लोमा, पदवी किंवा पदव्युत्तर शिक्षण घेणारे भारतीय विद्यार्थी.',
    },
    benefits: {
      en: [
        'Tuition/compulsory fee support and monthly maintenance allowance (varies by scheme & course)',
        'One-Time Registration (OTR) ID usable across academic years',
        'Direct transfer into student Aadhaar-seeded bank account',
      ],
      hi: [
        'ट्यूशन/अनिवार्य शुल्क सहायता और मासिक भत्ता (योजना व कोर्स के अनुसार)',
        'एक बार पंजीकरण (OTR ID) जिसे हर शैक्षणिक वर्ष में उपयोग कर सकते हैं',
        'छात्र के आधार-लिंक्ड बैंक खाते में सीधा ट्रांसफर',
      ],
      mr: [
        'शिक्षण शुल्क प्रतिपूर्ती आणि मासिक निर्वाह भत्ता (अभ्यासक्रम व योजनेनुसार)',
        'एकदाच नोंदणी (OTR ID) जी दर शैक्षणिक वर्षी वापरता येते',
        'विद्यार्थ्याच्या आधार-संलग्न बँक खात्यात थेट जमा',
      ],
    },
    eligibilityConditions: {
      en: [
        'Enrolled full-time in a recognized school, college, or university',
        'Family annual income within specific scholarship ceiling (typically ₹2.5 lakh or ₹1–8 lakh depending on scheme)',
        'Not availing another duplicate scholarship for the same course',
      ],
      hi: [
        'मान्यता प्राप्त स्कूल, कॉलेज या विश्वविद्यालय में नियमित छात्र होना चाहिए',
        'परिवार की वार्षिक आय संबंधित योजना की सीमा (आमतौर पर ₹2.5 लाख या योजना अनुसार) के भीतर हो',
        'एक ही कोर्स के लिए कोई दूसरी समान छात्रवृत्ति न ले रहा हो',
      ],
      mr: [
        'मान्यताप्राप्त शाळा, महाविद्यालय किंवा विद्यापीठात नियमित प्रवेश घेतलेला असावा',
        'कौटुंबिक वार्षिक उत्पन्न योजनेच्या मर्यादेत असावे (साधारण ₹2.5 लाख किंवा योजनेनुसार)',
        'त्याच अभ्यासक्रमासाठी दुसरी समकक्ष शिष्यवृत्ती घेतलेली नसावी',
      ],
    },
    howToApply: {
      en: [
        'Generate your OTR (One-Time Registration) number on scholarships.gov.in.',
        'Select eligible scheme, upload bonafide & income documents, and submit before portal deadline.',
      ],
      hi: [
        'scholarships.gov.in पर अपना OTR (One-Time Registration) नंबर बनाएं।',
        'पात्र छात्रवृत्ति चुनें, बोनाफाइड व आय प्रमाण अपलोड करें और अंतिम तिथि से पहले सबमिट करें।',
      ],
      mr: [
        'scholarships.gov.in वर तुमचा OTR (One-Time Registration) क्रमांक तयार करा.',
        'पात्र शिष्यवृत्ती निवडा, बोनाफाईड व उत्पन्न दाखला जोडून मुदतीपूर्वी सबमिट करा.',
      ],
    },
    applicationProcess: {
      en: [
        'Complete OTR & online form submission.',
        'Institute Nodal Officer verifies enrollment and attendance.',
        'District/State officer approves and PFMS disburses scholarship via DBT.',
      ],
      hi: [
        'OTR और ऑनलाइन आवेदन जमा करें।',
        'कॉलेज/स्कूल के नोडल अधिकारी आपके दाखिले व उपस्थिति की पुष्टि करते हैं।',
        'जिला/राज्य स्वीकृति के बाद PFMS द्वारा डीबीटी भुगतान होता है।',
      ],
      mr: [
        'OTR आणि ऑनलाइन अर्ज सबमिट करा.',
        'महाविद्यालय/शाळेचे नोडल अधिकारी प्रवेश व उपस्थितीची पडताळणी करतात.',
        'जिल्हा/राज्य मंजुरीनंतर PFMS द्वारे शिष्यवृत्ती जमा होते.',
      ],
    },
    faqs: [
      {
        q: {
          en: 'Why does NSP require Institute verification?',
          hi: 'NSP आवेदन में कॉलेज/स्कूल सत्यापन क्यों ज़रूरी होता है?',
          mr: 'NSP अर्जामध्ये महाविद्यालय/शाळेची पडताळणी का आवश्यक असते?',
        },
        a: {
          en: 'Your school or college confirms you are actively studying there and verifies your fee receipt before funds can be approved.',
          hi: 'आपका संस्थान पुष्टि करता है कि आप वास्तव में वहां नियमित पढ़ रहे हैं और शुल्क रसीद सही है।',
          mr: 'तुम्ही त्या संस्थेत नियमित शिकत आहात व शुल्क पावती खरी आहे याची खात्री संस्था करते.',
        },
      },
    ],
    estimatedTimeline: {
      en: 'Academic-year window (institute & ministry verification)',
      hi: 'शैक्षणिक वर्ष आवेदन चक्र (संस्थान व मंत्रालय सत्यापन)',
      mr: 'शैक्षणिक वर्ष वेळापत्रकानुसार (संस्था व मंत्रालय पडताळणी)',
    },
  },
  {
    id: 'mahadbt-scholarship',
    code: 'MahaDBT',
    category: 'education',
    level: 'state',
    stateName: {
      en: 'Maharashtra',
      hi: 'महाराष्ट्र',
      mr: 'महाराष्ट्र',
    },
    isIllustrativeDemo: true,
    lastChecked: '2026-11-27',
    officialSourceUrl: 'https://mahadbt.maharashtra.gov.in/',
    officialSourceLabel: 'mahadbt.maharashtra.gov.in',
    requiredDocs: ['aadhaar', 'studentId', 'incomeCert', 'passbook', 'photo'],
    title: {
      en: 'MahaDBT Post-Matric Scholarships (Maharashtra)',
      hi: 'महाडीबीटी पोस्ट-मैट्रिक छात्रवृत्ति (महाराष्ट्र)',
      mr: 'महाडीबीटी मॅट्रिकोत्तर शिष्यवृत्ती (महाराष्ट्र)',
    },
    department: {
      en: 'Government of Maharashtra (DBT Portal)',
      hi: 'महाराष्ट्र शासन (डीबीटी पोर्टल)',
      mr: 'महाराष्ट्र शासन (महाडीबीटी पोर्टल)',
    },
    shortDescription: {
      en: 'Maharashtra state portal for Rajarshi Chhatrapati Shahu Maharaj Tuition Fee & category Post-Matric scholarships.',
      hi: 'महाराष्ट्र राज्य के छात्रों के लिए राजर्षि शाहू महाराज शिक्षण शुल्क व श्रेणी आधारित पोस्ट-मैट्रिक छात्रवृत्ति पोर्टल।',
      mr: 'महाराष्ट्रातील विद्यार्थ्यांसाठी राजर्षी छत्रपती शाहू महाराज शिक्षण शुल्क व प्रवर्गनिहाय मॅट्रिकोत्तर शिष्यवृत्ती पोर्टल.',
    },
    simpleSummary: {
      en: 'Maharashtra residents studying in Class 11 to PG courses can claim tuition & exam fee reimbursement.',
      hi: 'महाराष्ट्र के निवासी छात्र 11वीं से स्नातकोत्तर स्तर तक ट्यूशन और परीक्षा शुल्क सहायता पा सकते हैं।',
      mr: 'महाराष्ट्रातील इयत्ता 11 वी ते पदव्युत्तर विद्यार्थ्यांना शिक्षण व परीक्षा शुल्क प्रतिपूर्तीचा लाभ.',
    },
    overview: {
      en: 'Aaple Sarkar MahaDBT consolidates Maharashtra state scholarships across Social Justice, Tribal Development, Higher & Technical Education, and OBC/VJNT/SBC welfare departments.',
      hi: 'आपले सरकार महाडीबीटी पोर्टल महाराष्ट्र सरकार के विभिन्न विभागों की छात्रवृत्ति योजनाओं को एक ही लॉगिन के माध्यम से उपलब्ध कराता है।',
      mr: 'आपले सरकार महाडीबीटी पोर्टलवर सामाजिक न्याय, आदिवासी विकास, उच्च व तंत्रशिक्षण तसेच इतर मागास प्रवर्गांच्या सर्व शिष्यवृत्त्या एकाच ठिकाणी उपलब्ध आहेत.',
    },
    whoCanApply: {
      en: 'Domicile students of Maharashtra enrolled in eligible CAP/recognized post-matric institutions meeting parental income limits.',
      hi: 'महाराष्ट्र के मूल निवासी छात्र जो मान्यता प्राप्त पोस्ट-मैट्रिक संस्थानों में पढ़ रहे हों और आय सीमा पूरी करते हों।',
      mr: 'महाराष्ट्राचे अधिवासी (Domicile) असलेले व मान्यताप्राप्त महाविद्यालयात शिकणारे पात्र विद्यार्थी.',
    },
    benefits: {
      en: [
        'Tuition fee & exam fee reimbursement directly to Aadhaar-seeded account / institute',
        'Maintenance allowance for hostellers and day scholars (scheme-dependent)',
        'Single citizen profile with automatic renewal across years',
      ],
      hi: [
        'ट्यूशन शुल्क और परीक्षा शुल्क प्रतिपूर्ती सीधे खाते या संस्थान को',
        'हॉस्टल व सामान्य छात्रों के लिए निर्वाह भत्ता (योजना अनुसार)',
        'एक ही प्रोफ़ाइल से अगले वर्षों में आसान नवीनीकरण',
      ],
      mr: [
        'शिक्षण शुल्क व परीक्षा शुल्काची थेट प्रतिपूर्ती',
        'वसतिगृह व इतर विद्यार्थ्यांसाठी निर्वाह भत्ता (योजनेनुसार)',
        'एकाच प्रोफाइलवरून पुढील वर्षी सुलभ नूतनीकरण',
      ],
    },
    eligibilityConditions: {
      en: [
        'Domicile of Maharashtra State',
        'Enrolled in recognized post-matric school, diploma, or degree program',
        'Annual family income within relevant department ceiling (e.g., up to ₹2.5L or ₹8L for EBC)',
      ],
      hi: [
        'महाराष्ट्र राज्य का निवासी होना आवश्यक',
        'मान्यता प्राप्त पोस्ट-मैट्रिक स्कूल, डिप्लोमा या डिग्री में दाखिला',
        'पारिवारिक आय संबंधित विभाग सीमा (जैसे ₹2.5 लाख या EBC हेतु ₹8 लाख तक) में हो',
      ],
      mr: [
        'महाराष्ट्र राज्याचा रहिवासी (Domicile) असणे आवश्यक',
        'मान्यताप्राप्त महाविद्यालय, डिप्लोमा किंवा पदवी अभ्यासक्रमात प्रवेश',
        'कौटुंबिक उत्पन्न संबंधित विभाग मर्यादेत (उदा. ₹2.5 लाख किंवा EBC साठी ₹8 लाखांपर्यंत)',
      ],
    },
    howToApply: {
      en: [
        'Create Applicant Login on mahadbt.maharashtra.gov.in with Aadhaar authentication.',
        'Fill academic, income, and domicile details, then apply to suggested schemes.',
      ],
      hi: [
        'mahadbt.maharashtra.gov.in पर आधार सत्यापन के साथ आवेदक लॉगिन बनाएं।',
        'शैक्षणिक, आय और निवास विवरण भरकर पात्र योजनाओं के लिए आवेदन करें।',
      ],
      mr: [
        'mahadbt.maharashtra.gov.in वर आधार प्रमाणीकरणासह विद्यार्थी लॉगिन तयार करा.',
        'शैक्षणिक, उत्पन्न व अधिवास माहिती भरून सुचवलेल्या योजनांसाठी अर्ज करा.',
      ],
    },
    applicationProcess: {
      en: [
        'Submit online application & upload college bonafide/fee receipt.',
        'College Clerk / Principal forwards verified form to District Desk.',
        'Department approves and releases installment via Aadhaar-linked DBT.',
      ],
      hi: [
        'ऑनलाइन आवेदन और कॉलेज शुल्क रसीद/बोनाफाइड अपलोड करें।',
        'कॉलेज सत्यापन के बाद फॉर्म जिला अधिकारी को भेजा जाता है।',
        'विभाग की स्वीकृति के बाद राशि आधार-लिंक्ड खाते में आती है।',
      ],
      mr: [
        'ऑनलाइन अर्ज व महाविद्यालयीन शुल्क पावती/बोनाफाईड अपलोड करा.',
        'महाविद्यालयीन पडताळणीनंतर अर्ज जिल्हा कार्यालयाकडे पाठवला जातो.',
        'विभागाच्या मंजुरीनंतर निधी आधार-संलग्न खात्यात जमा होतो.',
      ],
    },
    faqs: [
      {
        q: {
          en: 'Does my bank account need Aadhaar seeding (NPCI mapping) for MahaDBT?',
          hi: 'क्या महाडीबीटी के लिए बैंक खाते की आधार सीडिंग (NPCI) ज़रूरी है?',
          mr: 'महाडीबीटीसाठी बँक खात्याचे आधार सीडिंग (NPCI मॅपिंग) गरजेचे आहे का?',
        },
        a: {
          en: 'Yes. MahaDBT requires Aadhaar-NPCI seeding on your bank account so DBT transfers do not fail.',
          hi: 'हाँ। महाडीबीटी में राशि बिना रुकावट पाने के लिए बैंक खाते का आधार-NPCI से जुड़ा होना अनिवार्य है।',
          mr: 'होय. शिष्यवृत्ती थेट जमा होण्यासाठी बँक खाते आधार-NPCI शी जोडलेले असणे अनिवार्य आहे.',
        },
      },
    ],
    estimatedTimeline: {
      en: 'Follows Maharashtra academic admission & scrutiny calendar',
      hi: 'महाराष्ट्र शैक्षणिक प्रवेश व जांच कैलेंडर के अनुसार',
      mr: 'महाराष्ट्र शैक्षणिक प्रवेश व पडताळणी वेळापत्रकानुसार',
    },
  },
  {
    id: 'pmuy',
    code: 'PMUY',
    category: 'women_child',
    level: 'central',
    lastChecked: '2026-11-27',
    officialSourceUrl: 'https://www.pmuy.gov.in/',
    officialSourceLabel: 'pmuy.gov.in',
    requiredDocs: ['aadhaar', 'rationCard', 'passbook', 'photo'],
    title: {
      en: 'Pradhan Mantri Ujjwala Yojana (Ujjwala 2.0)',
      hi: 'प्रधानमंत्री उज्ज्वला योजना (उज्ज्वला 2.0)',
      mr: 'प्रधानमंत्री उज्ज्वला योजना (उज्ज्वला 2.0)',
    },
    department: {
      en: 'Ministry of Petroleum & Natural Gas',
      hi: 'पेट्रोलियम एवं प्राकृतिक गैस मंत्रालय',
      mr: 'पेट्रोलियम व नैसर्गिक वायू मंत्रालय',
    },
    shortDescription: {
      en: 'Deposit-free LPG gas connection in the name of an adult woman from eligible low-income households without an existing LPG connection.',
      hi: 'पात्र गरीब परिवार की वयस्क महिला के नाम पर बिना सुरक्षा जमा राशि के निःशुल्क एलपीजी गैस कनेक्शन।',
      mr: 'पात्र कमी उत्पन्न गटातील कुटुंबातील प्रौढ महिलेच्या नावे अनामत रकमेविना मोफत एलपीजी गॅस कनेक्शन.',
    },
    simpleSummary: {
      en: 'Clean cooking gas connection (plus first refill & hotplate support under Ujjwala 2.0) for adult women without existing LPG.',
      hi: 'जिन घरों में गैस कनेक्शन नहीं है, वहां वयस्क महिला को स्वच्छ रसोई गैस कनेक्शन व प्रथम सिलेंडर सहायता।',
      mr: 'ज्या घरात गॅस कनेक्शन नाही अशा कुटुंबातील महिलेला मोफत गॅस कनेक्शन व पहिल्या सिलेंडरची मदत.',
    },
    overview: {
      en: 'PMUY aims to safeguard women’s and children’s health by replacing traditional smoky cooking fuels (firewood, coal, dung cakes) with clean LPG connections.',
      hi: 'PMUY का उद्देश्य लकड़ी, कोयला और उपलों के धुएं से होने वाली बीमारियों से महिलाओं और बच्चों को बचाने के लिए स्वच्छ एलपीजी गैस उपलब्ध कराना है।',
      mr: 'PMUY चा उद्देश चुलीच्या धुरापासून महिला व मुलांचे आरोग्य जपण्यासाठी घरोघरी स्वच्छ एलपीजी गॅस कनेक्शन पोहोचवणे हा आहे.',
    },
    whoCanApply: {
      en: 'Adult women (18+) belonging to poor households (SECC, PMAY-G, Antyodaya, SC/ST, forest dwellers, etc.) that do not already have an LPG connection.',
      hi: 'गरीब वर्ग (SECC, PMAY-G, अंत्योदय, SC/ST आदि) की वयस्क महिला (18+) जिनके घर में पहले से कोई LPG कनेक्शन न हो।',
      mr: 'पात्र गरीब कुटुंबातील (SECC, PMAY-G, अंत्योदय, SC/ST इ.) 18+ वयाच्या महिला ज्यांच्या घरात आधी गॅस कनेक्शन नाही.',
    },
    benefits: {
      en: [
        'Deposit-free LPG cylinder & pressure regulator connection',
        'First refill and stove (hotplate) support provided under Ujjwala 2.0',
        'Targeted LPG refill subsidies credited directly to linked bank account',
      ],
      hi: [
        'बिना सुरक्षा जमा राशि के एलपीजी सिलेंडर और रेगुलेटर कनेक्शन',
        'उज्ज्वला 2.0 के अंतर्गत पहला रिफिल व चूल्हा (हॉटप्लेट) सहायता',
        'रीफिल सब्सिडी सीधे जुड़े हुए बैंक खाते में जमा होती है',
      ],
      mr: [
        'अनामत रकमेविना एलपीजी सिलेंडर आणि रेग्युलेटर जोडणी',
        'उज्ज्वला 2.0 अंतर्गत पहिले रिफिल व शेगडी (हॉटप्लेट) सहाय्य',
        'सबसिडीची रक्कम थेट संलग्न बँक खात्यात जमा होते',
      ],
    },
    eligibilityConditions: {
      en: [
        'Applicant must be an adult woman aged 18 or above',
        'Household must not already hold any LPG connection from any OMC',
        'Must belong to an eligible poor / Ration Card category',
      ],
      hi: [
        'आवेदक कम से कम 18 वर्ष की वयस्क महिला होनी चाहिए',
        'घर में पहले से किसी भी कंपनी का एलपीजी कनेक्शन नहीं होना चाहिए',
        'पात्र गरीब श्रेणी या वैध राशन कार्ड होना चाहिए',
      ],
      mr: [
        'अर्जदार किमान 18 वर्षे पूर्ण असलेली प्रौढ महिला असावी',
        'कुटुंबात आधीपासून कोणत्याही कंपनीचे गॅस कनेक्शन नसावे',
        'पात्र गरीब प्रवर्ग किंवा वैध रेशन कार्ड असणे आवश्यक',
      ],
    },
    howToApply: {
      en: [
        'Apply online at pmuy.gov.in ("Apply for New Ujjwala 2.0 Connection") or visit nearest Indane/HP/Bharatgas distributor.',
        'Submit e-KYC, Ration Card / migrant self-declaration, and bank passbook.',
      ],
      hi: [
        'pmuy.gov.in या नज़दीकी इंडेन/एचपी/भारतगैस वितरक केंद्र से आवेदन करें।',
        'e-KYC, राशन कार्ड (या प्रवासी स्व-घोषणा) और बैंक पासबुक जमा करें।',
      ],
      mr: [
        'pmuy.gov.in वर ऑनलाइन किंवा जवळच्या गॅस एजन्सीवर अर्ज करा.',
        'e-KYC, रेशन कार्ड आणि बँक पासबुक सादर करा.',
      ],
    },
    applicationProcess: {
      en: [
        'Choose Oil Marketing Company distributor near your locality.',
        'Distributor verifies deduplication (no existing household LPG) and documents.',
        'Connection, cylinder, and stove are issued upon approval.',
      ],
      hi: [
        'अपने क्षेत्र की गैस एजेंसी का चयन करें।',
        'एजेंसी यह जांचती है कि घर में पहले से कोई गैस कनेक्शन तो नहीं है।',
        'सत्यापन के बाद सिलेंडर और कनेक्शन जारी कर दिया जाता है।',
      ],
      mr: [
        'तुमच्या भागातील गॅस वितरक निवडा.',
        'घरात आधी गॅस कनेक्शन नाही याची व कागदपत्रांची पडताळणी होते.',
        'मंजुरीनंतर गॅस जोडणी व सिलेंडर दिला जातो.',
      ],
    },
    faqs: [
      {
        q: {
          en: 'What if migrant families do not have a local address proof?',
          hi: 'यदि प्रवासी परिवार के पास स्थानीय पता प्रमाण न हो तो क्या करें?',
          mr: 'स्थलांतरित कुटुंबांकडे स्थानिक पत्ता पुरावा नसल्यास काय करावे?',
        },
        a: {
          en: 'Under Ujjwala 2.0, migrant families can submit a self-declaration for family composition and current address.',
          hi: 'उज्ज्वला 2.0 के अंतर्गत प्रवासी परिवार वर्तमान पते और परिवार विवरण के लिए स्व-घोषणा पत्र दे सकते हैं।',
          mr: 'उज्ज्वला 2.0 मध्ये स्थलांतरित कुटुंबे सध्याच्या पत्त्यासाठी स्वयं-घोषणापत्र देऊ शकतात.',
        },
      },
    ],
    estimatedTimeline: {
      en: 'Processed by local LPG distributor after deduplication check',
      hi: 'स्थानीय गैस वितरक द्वारा डुप्लीकेट जांच के बाद जारी',
      mr: 'स्थानिक गॅस एजन्सीच्या पडताळणीनंतर वितरण',
    },
  },
  {
    id: 'pmkvy',
    code: 'PMKVY 4.0',
    category: 'employment',
    level: 'central',
    lastChecked: '2026-11-27',
    officialSourceUrl: 'https://www.skillindiadigital.gov.in/',
    officialSourceLabel: 'skillindiadigital.gov.in',
    requiredDocs: ['aadhaar', 'ageProof', 'passbook', 'photo'],
    title: {
      en: 'PM Kaushal Vikas Yojana (Skill India)',
      hi: 'प्रधानमंत्री कौशल विकास योजना (Skill India)',
      mr: 'प्रधानमंत्री कौशल्य विकास योजना (Skill India)',
    },
    department: {
      en: 'Ministry of Skill Development & Entrepreneurship',
      hi: 'कौशल विकास और उद्यमिता मंत्रालय',
      mr: 'कौशल्य विकास आणि उद्योजकता मंत्रालय',
    },
    shortDescription: {
      en: 'Free industry-relevant vocational training, digital skills, and government-recognized NSQF certification for youth.',
      hi: 'युवाओं को रोज़गार-उन्मुख व्यावसायिक प्रशिक्षण और सरकारी मान्यता प्राप्त कौशल प्रमाणपत्र बिल्कुल निःशुल्क।',
      mr: 'तरुणांसाठी मोफत रोजगारक्षम व्यावसायिक प्रशिक्षण आणि शासनमान्य कौशल्य प्रमाणपत्र.',
    },
    simpleSummary: {
      en: 'Learn practical job skills (electrician, healthcare, retail, IT, solar, etc.) for free and earn a Skill India certificate.',
      hi: 'बिना किसी फीस के कामकाजी कौशल (इलेक्ट्रीशियन, हेल्थकेयर, कंप्यूटर आदि) सीखें और सर्टिफिकेट पाएं।',
      mr: 'कोणत्याही शुल्काविना व्यावहारिक कौशल्ये (इलेक्ट्रिशियन, आरोग्यसेवा, संगणक इ.) शिका व प्रमाणपत्र मिळवा.',
    },
    overview: {
      en: 'PMKVY enables Indian youth—especially school/college dropouts and job seekers—to take up industry-aligned short-term training or Recognition of Prior Learning (RPL) to improve employability.',
      hi: 'PMKVY भारतीय युवाओं—विशेषकर पढ़ाई छोड़ चुके या रोज़गार की तलाश कर रहे युवाओं—को उद्योग की ज़रूरतों के अनुसार अल्पकालिक प्रशिक्षण प्रदान करती है।',
      mr: 'PMKVY भारतीय तरुणांना—विशेषतः नोकरीच्या शोधात असलेल्यांना—उद्योगानुरूप मोफत अल्पकालीन प्रशिक्षण व प्रमाणपत्र देऊन रोजगारक्षम बनवते.',
    },
    whoCanApply: {
      en: 'Unemployed youth, school/college dropouts, or workers seeking skill certification (generally ages 15–45 depending on job role).',
      hi: 'बेरोज़गार युवा, स्कूल/कॉलेज छोड़ चुके छात्र या कौशल प्रमाणपत्र चाहने वाले कामगार (आमतौर पर 15–45 वर्ष आयु)।',
      mr: 'बेरोजगार तरुण, शिक्षण अर्धवट राहिलेले विद्यार्थी किंवा कौशल्य प्रमाणपत्र हवे असलेले कामगार (साधारण 15–45 वय).',
    },
    benefits: {
      en: [
        'Zero training or assessment fee for eligible candidates',
        'NSQF-aligned Skill India certificate recognized by employers',
        'Placement assistance & apprenticeship linkage through Skill India Digital Hub',
      ],
      hi: [
        'पात्र अभ्यर्थियों के लिए प्रशिक्षण और परीक्षा शुल्क पूरी तरह निःशुल्क',
        'नियोक्ताओं द्वारा मान्य NSQF आधारित Skill India प्रमाणपत्र',
        'Skill India Digital Hub के माध्यम से रोज़गार और अप्रेंटिसशिप सहायता',
      ],
      mr: [
        'पात्र उमेदवारांसाठी प्रशिक्षण व मूल्यमापन शुल्क पूर्णपणे मोफत',
        'उद्योगांमध्ये मान्य असलेले NSQF प्रमाणित Skill India प्रमाणपत्र',
        'Skill India Digital Hub द्वारे रोजगार व शिकाऊ उमेदवारी मदत',
      ],
    },
    eligibilityConditions: {
      en: [
        'Indian citizen typically aged 15–45 years',
        'Valid Aadhaar card and bank account',
        'Meets minimum educational level required by chosen job role',
      ],
      hi: [
        'भारतीय नागरिक, सामान्यतः आयु 15–45 वर्ष के बीच',
        'मान्य आधार कार्ड और बैंक खाता उपलब्ध हो',
        'चुने गए प्रशिक्षण कोर्स की न्यूनतम शैक्षिक योग्यता',
      ],
      mr: [
        'भारतीय नागरिक, साधारण वय 15–45 वर्षे',
        'वैध आधार कार्ड आणि बँक खाते उपलब्ध असावे',
        'निवडलेल्या अभ्यासक्रमासाठी किमान शैक्षणिक पात्रता',
      ],
    },
    howToApply: {
      en: [
        'Register on skillindiadigital.gov.in with mobile OTP and Aadhaar e-KYC.',
        'Search nearby training centers and enroll in an open batch.',
      ],
      hi: [
        'skillindiadigital.gov.in पर मोबाइल OTP और आधार e-KYC से पंजीकरण करें।',
        'अपने पास के प्रशिक्षण केंद्र खोजकर चल रहे बैच में नामांकन करें।',
      ],
      mr: [
        'skillindiadigital.gov.in वर मोबाईल OTP व आधार e-KYC ने नोंदणी करा.',
        'जवळचे प्रशिक्षण केंद्र शोधून उपलब्ध बॅचमध्ये प्रवेश घ्या.',
      ],
    },
    applicationProcess: {
      en: [
        'Create Skill India Digital learner profile.',
        'Attend training sessions at assigned center & complete biometric attendance.',
        'Pass third-party assessment to receive digital certificate in DigiLocker.',
      ],
      hi: [
        'Skill India Digital पर छात्र प्रोफ़ाइल बनाएं।',
        'केंद्र पर प्रशिक्षण पूरा करें और बायोमेट्रिक उपस्थिति दर्ज कराएं।',
        'मूल्यांकन पास करने पर डिजिटल प्रमाणपत्र प्राप्त करें।',
      ],
      mr: [
        'Skill India Digital वर विद्यार्थी प्रोफाइल तयार करा.',
        'केंद्रावर प्रशिक्षण व बायोमेट्रिक उपस्थिती पूर्ण करा.',
        'परीक्षा उत्तीर्ण झाल्यावर डिजिटल प्रमाणपत्र मिळवा.',
      ],
    },
    faqs: [
      {
        q: {
          en: 'Do I have to pay any registration fee for PMKVY?',
          hi: 'क्या PMKVY प्रशिक्षण के लिए कोई पंजीकरण शुल्क देना होता है?',
          mr: 'PMKVY प्रशिक्षणासाठी कोणतेही नोंदणी शुल्क भरावे लागते का?',
        },
        a: {
          en: 'No. Training and initial assessment under PMKVY are funded by the Government of India.',
          hi: 'नहीं। PMKVY के अंतर्गत प्रशिक्षण और मूल्यांकन का खर्च भारत सरकार वहन करती है।',
          mr: 'नाही. PMKVY अंतर्गत प्रशिक्षण आणि परीक्षेचा संपूर्ण खर्च भारत सरकार देते.',
        },
      },
    ],
    estimatedTimeline: {
      en: 'Immediate batch enrollment based on nearby training center seats',
      hi: 'नज़दीकी केंद्र में बैच उपलब्धता के आधार पर तुरंत नामांकन',
      mr: 'जवळच्या केंद्रावरील बॅच उपलब्धतेनुसार त्वरित प्रवेश',
    },
  },
  {
    id: 'nsap-ignoaps',
    code: 'NSAP-IGNOAPS',
    category: 'pension',
    level: 'central',
    isIllustrativeDemo: true,
    lastChecked: '2026-11-27',
    officialSourceUrl: 'https://nsap.nic.in/',
    officialSourceLabel: 'nsap.nic.in',
    requiredDocs: ['aadhaar', 'ageProof', 'rationCard', 'passbook', 'photo'],
    title: {
      en: 'Indira Gandhi National Old Age Pension (NSAP)',
      hi: 'इंदिरा गांधी राष्ट्रीय वृद्धावस्था पेंशन योजना (NSAP)',
      mr: 'इंदिरा गांधी राष्ट्रीय वृद्धापकाळ निवृत्तीवेतन योजना (NSAP)',
    },
    department: {
      en: 'Ministry of Rural Development (NSAP)',
      hi: 'ग्रामीण विकास मंत्रालय (NSAP)',
      mr: 'ग्रामीण विकास मंत्रालय (NSAP)',
    },
    shortDescription: {
      en: 'Monthly social security pension for senior citizens aged 60+ belonging to Below Poverty Line (BPL) households.',
      hi: 'गरीबी रेखा से नीचे (BPL) परिवारों के 60 वर्ष या अधिक आयु के वरिष्ठ नागरिकों के लिए मासिक सामाजिक सुरक्षा पेंशन।',
      mr: 'दारिद्र्यरेषेखालील (BPL) कुटुंबातील 60 वर्षांवरील ज्येष्ठ नागरिकांसाठी मासिक सामाजिक सुरक्षा पेन्शन.',
    },
    simpleSummary: {
      en: 'Monthly pension deposited directly into the bank account of BPL senior citizens aged 60 and above (states often add top-ups).',
      hi: '60+ वर्ष के BPL वरिष्ठ नागरिकों को हर महीने बैंक खाते में वृद्धावस्था पेंशन (कई राज्य अतिरिक्त राशि भी जोड़ते हैं)।',
      mr: '60+ वयोगटातील BPL ज्येष्ठ नागरिकांना दरमहा बँक खात्यात पेन्शन (अनेक राज्ये यात वाढीव हिस्सा देतात).',
    },
    overview: {
      en: 'Under the National Social Assistance Programme (NSAP), IGNOAPS provides a central monthly pension floor (₹200/month for ages 60–79, ₹500/month for ages 80+), which most state governments top up with additional state contributions.',
      hi: 'राष्ट्रीय सामाजिक सहायता कार्यक्रम (NSAP) के अंतर्गत 60–79 वर्ष के BPL बुजुर्गों को केंद्रीय आधार राशि (₹200/माह) और 80+ वर्ष को ₹500/माह मिलती है, जिसमें राज्य सरकारें अतिरिक्त राशि जोड़ती हैं।',
      mr: 'राष्ट्रीय सामाजिक सहाय्य कार्यक्रमांतर्गत (NSAP) 60–79 वयोगटासाठी केंद्र हिस्सा (₹200/महिना) व 80+ वयोगटासाठी ₹500/महिना दिला जातो; बहुतांश राज्ये यात स्वतःचा अतिरिक्त निधी जोडतात.',
    },
    whoCanApply: {
      en: 'Indian citizens aged 60 years or older belonging to a household listed in the state BPL / NSAP criteria.',
      hi: '60 वर्ष या उससे अधिक आयु के भारतीय नागरिक जो राज्य के BPL / पात्र परिवार मानदंड में आते हों।',
      mr: '60 वर्षे किंवा अधिक वय असलेले भारतीय नागरिक जे राज्याच्या BPL / पात्र निकषांत येतात.',
    },
    benefits: {
      en: [
        'Central monthly assistance of ₹200 (ages 60–79) and ₹500 (ages 80+)',
        'Additional state top-up varies by state (check state social welfare portal)',
        'Direct transfer into bank or post office account',
      ],
      hi: [
        'केंद्रीय सहायता ₹200/माह (60–79 वर्ष) और ₹500/माह (80+ वर्ष)',
        'राज्य सरकार का अतिरिक्त अंशदान राज्य के अनुसार अलग होता है',
        'बैंक या डाकघर खाते में सीधा मासिक भुगतान',
      ],
      mr: [
        'केंद्रीय मासिक सहाय्य ₹200 (60–79 वर्षे) आणि ₹500 (80+ वर्षे)',
        'राज्य शासनाचा अतिरिक्त हिस्सा राज्यानुसार वेगळा असतो',
        'बँक किंवा पोस्ट ऑफिस खात्यात थेट मासिक जमा',
      ],
    },
    eligibilityConditions: {
      en: [
        'Applicant must be aged 60 years or above',
        'Household must belong to BPL / eligible destitute category',
        'Aadhaar-linked bank or post office account',
      ],
      hi: [
        'आवेदक की आयु 60 वर्ष या अधिक होनी चाहिए',
        'परिवार BPL या पात्र निराश्रित श्रेणी में शामिल होना चाहिए',
        'आधार से जुड़ा बैंक या डाकघर खाता',
      ],
      mr: [
        'अर्जदाराचे वय 60 वर्षे किंवा त्याहून अधिक असावे',
        'कुटुंब BPL किंवा पात्र निराधार श्रेणीत समाविष्ट असावे',
        'आधारशी संलग्न बँक किंवा पोस्ट खाते',
      ],
    },
    howToApply: {
      en: [
        'Apply via your Gram Panchayat, Municipal Ward Office, or state e-District / UMANG portal.',
        'Attach age proof, BPL/Ration Card proof, and bank passbook copy.',
      ],
      hi: [
        'ग्राम पंचायत, नगर पालिका कार्यालय, राज्य ई-डिस्ट्रिक्ट या UMANG पोर्टल से आवेदन करें।',
        'आयु प्रमाण, BPL/राशन कार्ड और बैंक पासबुक संलग्न करें।',
      ],
      mr: [
        'ग्रामपंचायत, महापालिका कार्यालय, राज्य ई-डिस्ट्रिक्ट किंवा UMANG पोर्टलवरून अर्ज करा.',
        'वयाचा दाखला, BPL/रेशन कार्ड आणि बँक पासबुक जोडा.',
      ],
    },
    applicationProcess: {
      en: [
        'Submit application at local Tehsil/Block/Municipal social welfare office.',
        'Social welfare officer verifies age and BPL eligibility.',
        'Monthly pension begins after sanction order.',
      ],
      hi: [
        'तहसील, ब्लॉक या समाज कल्याण कार्यालय में आवेदन जमा करें।',
        'अधिकारी आयु व BPL स्थिति का सत्यापन करते हैं।',
        'मंजुरी आदेश के बाद मासिक पेंशन शुरू हो जाती है।',
      ],
      mr: [
        'तहसील किंवा समाजकल्याण कार्यालयात अर्ज सादर करा.',
        'अधिकारी वय आणि BPL स्थितीची पडताळणी करतात.',
        'मंजुरी आदेशानंतर मासिक पेन्शन सुरू होते.',
      ],
    },
    faqs: [
      {
        q: {
          en: 'Why does the total monthly pension differ across states?',
          hi: 'अलग-अलग राज्यों में कुल मासिक पेंशन राशि अलग क्यों होती है?',
          mr: 'वेगवेगळ्या राज्यांमध्ये एकूण मासिक पेन्शन वेगळी का असते?',
        },
        a: {
          en: 'The central government pays the base floor (₹200/₹500), and each state decides how much extra top-up to add from its own budget.',
          hi: 'केंद्र सरकार आधार राशि देती है, और प्रत्येक राज्य अपने बजट से अलग अतिरिक्त योगदान जोड़ता है।',
          mr: 'केंद्र सरकार मूळ हिस्सा देते, आणि प्रत्येक राज्य स्वतःच्या अर्थसंकल्पातून अतिरिक्त निधी जोडते.',
        },
      },
    ],
    estimatedTimeline: {
      en: 'Processed by Tehsil / District Social Welfare Department',
      hi: 'तहसील / जिला समाज कल्याण विभाग द्वारा प्रक्रिया',
      mr: 'तहसील / जिल्हा समाजकल्याण विभागाद्वारे कार्यवाही',
    },
  },
  {
    id: 'pm-svanidhi',
    code: 'PM SVANidhi',
    category: 'business',
    level: 'central',
    lastChecked: '2026-11-27',
    officialSourceUrl: 'https://pmsvanidhi.mohua.gov.in/',
    officialSourceLabel: 'pmsvanidhi.mohua.gov.in',
    requiredDocs: ['aadhaar', 'businessPlan', 'passbook', 'photo'],
    title: {
      en: 'PM SVANidhi (Street Vendor Micro-Credit)',
      hi: 'पीएम स्वनिधि (स्ट्रीट वेंडर सूक्ष्म ऋण योजना)',
      mr: 'पीएम स्वनिधी (पथविक्रेता सूक्ष्म कर्ज योजना)',
    },
    department: {
      en: 'Ministry of Housing & Urban Affairs',
      hi: 'आवासन और शहरी कार्य मंत्रालय',
      mr: 'गृहनिर्माण व शहरी व्यवहार मंत्रालय',
    },
    shortDescription: {
      en: 'Collateral-free working capital loan starting at ₹10,000 with 7% interest subsidy and digital cashback for street vendors.',
      hi: 'स्ट्रीट वेंडर्स (ठेला/फेरी वालों) को बिना गारंटी ₹10,000 से शुरू कार्यशील पूंजी ऋण, 7% ब्याज सब्सिडी व डिजिटल कैशबैक।',
      mr: 'पथविक्रेते व फेरीवाल्यांना कोणत्याही तारणाशिवाय ₹10,000 पासून भांडवल कर्ज, 7% व्याज अनुदान व डिजिटल कॅशबॅक.',
    },
    simpleSummary: {
      en: 'Start with a ₹10,000 collateral-free shop/cart loan (stepping up to ₹20,000 & ₹50,000 on timely repayment).',
      hi: 'बिना गारंटी ₹10,000 का छोटा व्यापार लोन लें (समय पर चुकाने पर ₹20,000 व ₹50,000 तक बढ़ता है)।',
      mr: 'तारणाशिवाय ₹10,000 चे खेळते भांडवल कर्ज घ्या (वेळेवर परतफेड केल्यास ₹20,000 व ₹50,000 पर्यंत वाढ).',
    },
    overview: {
      en: 'PM Street Vendor’s AtmaNirbhar Nidhi (PM SVANidhi) empowers small vendors, hawkers, and roadside stall owners to access formal bank credit without collateral and build a digital transaction history.',
      hi: 'पीएम स्वनिधि योजना छोटे ठेला, पटरी और फेरी व्यवसायियों को बिना किसी गारंटी के बैंक से सस्ता कार्यशील ऋण उपलब्ध कराती है।',
      mr: 'पीएम स्वनिधी योजना पथविक्रेते, हातगाडीवाले आणि लहान विक्रेत्यांना कोणत्याही तारणाशिवाय बँकेचे सुलभ कर्ज मिळवून देते.',
    },
    whoCanApply: {
      en: 'Street vendors operating in urban/peri-urban areas holding a Certificate of Vending (CoV), Letter of Recommendation (LoR), or surveyed by Urban Local Body.',
      hi: 'शहरी/अर्ध-शहरी क्षेत्रों में काम करने वाले स्ट्रीट वेंडर जिनके पास वेंडिंग सर्टिफिकेट या नगर निकाय अनुशंसा पत्र हो।',
      mr: 'शहरी व निमशहरी भागातील पथविक्रेते ज्यांच्याकडे विक्रेता प्रमाणपत्र (CoV) किंवा महापालिकेचे शिफारस पत्र आहे.',
    },
    benefits: {
      en: [
        'Collateral-free working capital loan: 1st tranche ₹10,000, 2nd ₹20,000, 3rd ₹50,000',
        '7% per annum interest subsidy on regular repayment',
        'Annual digital UPI cashback incentives up to ₹1,200',
      ],
      hi: [
        'बिना गारंटी ऋण: पहली किस्त ₹10,000, दूसरी ₹20,000 और तीसरी ₹50,000',
        'समय पर किस्त चुकाने पर 7% वार्षिक ब्याज सब्सिडी',
        'डिजिटल (UPI) लेनदेन पर सालाना ₹1,200 तक कैशबैक प्रोत्साहन',
      ],
      mr: [
        'विना-तारण कर्ज: पहिला टप्पा ₹10,000, दुसरा ₹20,000 व तिसरा ₹50,000',
        'नियमित परतफेडीवर वार्षिक 7% व्याज अनुदान',
        'डिजिटल (UPI) व्यवहारांवर वर्षाला ₹1,200 पर्यंत कॅशबॅक',
      ],
    },
    eligibilityConditions: {
      en: [
        'Active street vendor / hawker in an urban or surrounding peri-urban area',
        'Possess Vending ID, Urban Local Body survey record, or Letter of Recommendation',
        'Aadhaar-linked mobile number and active bank account',
      ],
      hi: [
        'शहरी या आसपास के क्षेत्र में सक्रिय स्ट्रीट वेंडर / फेरीवाला',
        'वेंडिंग प्रमाणपत्र, सर्वे सूची नाम या नगर निकाय का अनुशंसा पत्र',
        'आधार से जुड़ा मोबाइल नंबर और सक्रिय बैंक खाता',
      ],
      mr: [
        'शहरी किंवा नजीकच्या भागात सक्रिय पथविक्रेता / फेरीवाला',
        'विक्रेता ओळखपत्र, सर्वेक्षण नोंद किंवा महापालिका शिफारस पत्र',
        'आधारशी जोडलेला मोबाईल नंबर आणि सक्रिय बँक खाते',
      ],
    },
    howToApply: {
      en: [
        'Apply directly on pmsvanidhi.mohua.gov.in or via nearest CSC / lending bank.',
        'If you lack a Vending Certificate, request a Letter of Recommendation on the portal.',
      ],
      hi: [
        'pmsvanidhi.mohua.gov.in पर या नज़दीकी CSC / बैंक के माध्यम से आवेदन करें।',
        'वेंडिंग प्रमाणपत्र न होने पर पोर्टल से ही अनुशंसा पत्र (LoR) के लिए अनुरोध करें।',
      ],
      mr: [
        'pmsvanidhi.mohua.gov.in वर किंवा जवळच्या CSC / बँकेतून अर्ज करा.',
        'विक्रेता प्रमाणपत्र नसल्यास पोर्टलवरूनच शिफारस पत्राची (LoR) विनंती करता येते.',
      ],
    },
    applicationProcess: {
      en: [
        'Verify mobile & Aadhaar e-KYC.',
        'Select lending institution (preferred bank/MFI) & submit application.',
        'Bank sanctions loan and disburses funds to your account.',
      ],
      hi: [
        'मोबाइल व आधार e-KYC सत्यापित करें।',
        'अपनी पसंदीदा बैंक शाखा चुनें और आवेदन सबमिट करें।',
        'बैंक की स्वीकृति के बाद ऋण राशि सीधे खाते में आ जाती है।',
      ],
      mr: [
        'मोबाईल व आधार e-KYC पूर्ण करा.',
        'तुमची आवडती बँक निवडून अर्ज सबमिट करा.',
        'बँकेच्या मंजुरीनंतर कर्जाची रक्कम थेट खात्यात जमा होते.',
      ],
    },
    faqs: [
      {
        q: {
          en: 'Do I need property or a guarantor to get a PM SVANidhi loan?',
          hi: 'क्या पीएम स्वनिधि लोन के लिए किसी ज़मानत या गारंटर की ज़रूरत है?',
          mr: 'पीएम स्वनिधी कर्जासाठी मालमत्ता किंवा जामीनदाराची गरज असते का?',
        },
        a: {
          en: 'No. PM SVANidhi loans are collateral-free.',
          hi: 'नहीं। पीएम स्वनिधि ऋण बिना किसी गारंटी (Collateral-free) के मिलते हैं।',
          mr: 'नाही. पीएम स्वनिधी कर्जासाठी कोणतेही तारण किंवा जामीन लागत नाही.',
        },
      },
    ],
    estimatedTimeline: {
      en: 'Reviewed by Urban Local Body & selected lending bank',
      hi: 'नगर निकाय व चयनित बैंक द्वारा समीक्षा',
      mr: 'महापालिका व निवडलेल्या बँकेकडून तपासणी',
    },
  },
];

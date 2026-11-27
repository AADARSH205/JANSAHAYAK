import { LocalizedText } from '../types/app';

export interface SimplifyPair {
  id: string;
  complex: LocalizedText;
  simple: LocalizedText;
}

export interface GlossaryItem {
  id: string;
  term: LocalizedText;
  meaning: LocalizedText;
  example: LocalizedText;
}

export const SIMPLIFY_EXAMPLES: SimplifyPair[] = [
  {
    id: 'competent-authority',
    complex: {
      en: '“Beneficiary eligibility shall be subject to verification by the competent authority.”',
      hi: '“लाभार्थी की पात्रता सक्षम प्राधिकारी द्वारा सत्यापन के अधीन होगी।”',
      mr: '“लाभार्थ्याची पात्रता सक्षम प्राधिकाऱ्याच्या पडताळणीच्या अधीन राहील.”',
    },
    simple: {
      en: 'The government department will check your details before approving your application.',
      hi: 'सरकारी विभाग आपके आवेदन को मंजूरी देने से पहले आपकी जानकारी की जाँच करेगा।',
      mr: 'तुमचा अर्ज मंजूर करण्यापूर्वी सरकारी विभाग तुमच्या माहितीची तपासणी करेल.',
    },
  },
  {
    id: 'aadhaar-npci',
    complex: {
      en: '“Disbursement requires NPCI-mapped Aadhaar-seeded bank account compliance.”',
      hi: '“संवितरण हेतु NPCI-मैप्ड आधार-सीडेड बैंक खाता अनिवार्य है।”',
      mr: '“निधी वितरणासाठी NPCI-मॅप्ड आधार-सीडेड बँक खाते असणे बंधनकारक आहे.”',
    },
    simple: {
      en: 'Your bank account must be linked to your Aadhaar number so money can arrive directly without failing.',
      hi: 'आपका बैंक खाता आधार से जुड़ा होना चाहिए ताकि पैसा बिना अटके सीधे खाते में आ सके।',
      mr: 'तुमचे बँक खाते आधारशी जोडलेले असावे जेणेकरून पैसे थेट व न अडकता खात्यात जमा होतील.',
    },
  },
  {
    id: 'exclusion-criteria',
    complex: {
      en: '“Institutional landholders and assessees under the Income Tax Act are excluded.”',
      hi: '“संस्थागत भू-धारक एवं आयकर अधिनियम के अंतर्गत करदाता अपात्र घोषित हैं।”',
      mr: '“संस्थात्मक जमीनधारक व आयकर कायद्यांतर्गत करदाते या लाभातून वगळण्यात आले आहेत.”',
    },
    simple: {
      en: 'Companies, trusts, and people who pay income tax cannot apply for this support.',
      hi: 'कंपनियाँ, ट्रस्ट और इनकम टैक्स भरने वाले लोग इस योजना के लिए आवेदन नहीं कर सकते।',
      mr: 'कंपन्या, ट्रस्ट किंवा इनकम टॅक्स भरणारे लोक या योजनेसाठी अर्ज करू शकत नाहीत.',
    },
  },
];

export const GLOSSARY_TERMS: GlossaryItem[] = [
  {
    id: 'dbt',
    term: {
      en: 'DBT (Direct Benefit Transfer)',
      hi: 'DBT (प्रत्यक्ष लाभ अंतरण)',
      mr: 'DBT (थेट लाभ हस्तांतरण)',
    },
    meaning: {
      en: 'Government sends scheme money directly to your bank account with no middlemen.',
      hi: 'सरकार योजना के पैसे बिना किसी बिचौलिए के सीधे आपके बैंक खाते में भेजती है।',
      mr: 'सरकार योजनेचे पैसे कोणत्याही मध्यस्थाशिवाय थेट तुमच्या बँक खात्यात पाठवते.',
    },
    example: {
      en: 'PM-KISAN ₹2,000 installments arrive via DBT.',
      hi: 'पीएम-किसान की ₹2,000 की किस्त DBT से आती है।',
      mr: 'पीएम-किसानचा ₹2,000 चा हप्ता DBT द्वारे येतो.',
    },
  },
  {
    id: '7-12-khatauni',
    term: {
      en: '7/12 Extract / Khatauni',
      hi: '7/12 उतारा / खतौनी',
      mr: 'सातबारा (7/12) उतारा / खतौनी',
    },
    meaning: {
      en: 'An official village revenue record proving whose name owns or cultivates a piece of farm land.',
      hi: 'गांव का सरकारी भूमि कागज़ जो बताता है कि खेत की ज़मीन किसके नाम पर है।',
      mr: 'शेताच्या जमिनीची मालकी आणि पिकांची नोंद असलेला गावातील शासकीय महसूल उतारा.',
    },
    example: {
      en: 'Required for PM-KISAN and crop insurance applications.',
      hi: 'पीएम-किसान और फसल बीमा के लिए आवश्यक होता है।',
      mr: 'पीएम-किसान आणि पीक विमा अर्जासाठी लागतो.',
    },
  },
  {
    id: 'ekyc',
    term: {
      en: 'e-KYC (Electronic Verification)',
      hi: 'e-KYC (ऑनलाइन पहचान सत्यापन)',
      mr: 'e-KYC (डिजिटल ओळख पडताळणी)',
    },
    meaning: {
      en: 'Confirming your identity quickly using an Aadhaar OTP on your phone or fingerprint at a center.',
      hi: 'मोबाइल OTP या अंगूठे के निशान से तुरंत पहचान की पुष्टि करना।',
      mr: 'मोबाईलवरील आधार OTP किंवा बोटांच्या ठशाद्वारे ओळखीची झटपट खात्री करणे.',
    },
    example: {
      en: 'Completing e-KYC prevents delays in PM-KISAN and Ayushman cards.',
      hi: 'e-KYC पूरा करने से किस्त और आयुष्मान कार्ड में देरी नहीं होती।',
      mr: 'e-KYC पूर्ण केल्याने हप्ता व आयुष्मान कार्ड अडकून राहत नाही.',
    },
  },
  {
    id: 'secc',
    term: {
      en: 'SECC List',
      hi: 'SECC सूची (सामाजिक-आर्थिक जनगणना)',
      mr: 'SECC यादी (सामाजिक-आर्थिक गणना)',
    },
    meaning: {
      en: 'A nationwide household survey used to identify lower-income families for housing and health schemes.',
      hi: 'सरकारी सर्वे सूची जिससे स्वास्थ्य व आवास जैसी योजनाओं के लिए ज़रूरतमंद परिवारों की पहचान होती है।',
      mr: 'आरोग्य व घरकुल योजनांसाठी गरजू कुटुंबांची निवड करण्याकरता वापरली जाणारी शासकीय सर्वेक्षण यादी.',
    },
    example: {
      en: 'Used in Ayushman Bharat (PM-JAY) and PMAY-Gramin.',
      hi: 'आयुष्मान भारत (PM-JAY) और PMAY-ग्रामीण में उपयोग होती है।',
      mr: 'आयुष्मान भारत (PM-JAY) आणि PMAY-ग्रामीणमध्ये वापरली जाते.',
    },
  },
  {
    id: 'empanelled',
    term: {
      en: 'Empanelled Hospital',
      hi: 'सूचीबद्ध अस्पताल (Empanelled)',
      mr: 'नोंदणीकृत / संलग्न रुग्णालय',
    },
    meaning: {
      en: 'A government or private hospital officially approved to provide free cashless treatment under a health scheme.',
      hi: 'वह सरकारी या निजी अस्पताल जिसे सरकार ने मुफ्त कैशलेस इलाज देने की मान्यता दी है।',
      mr: 'सरकारी योजनेतून मोफत कॅशलेस उपचार देण्यासाठी शासनाने मान्यता दिलेले रुग्णालय.',
    },
    example: {
      en: 'Show your Ayushman card at an empanelled hospital desk.',
      hi: 'सूचीबद्ध अस्पताल में अपना आयुष्मान कार्ड दिखाएं।',
      mr: 'संलग्न रुग्णालयात तुमचे आयुष्मान कार्ड दाखवा.',
    },
  },
  {
    id: 'bonafide',
    term: {
      en: 'Bonafide Certificate',
      hi: 'बोनाफाइड प्रमाण पत्र',
      mr: 'बोनाफाईड प्रमाणपत्र',
    },
    meaning: {
      en: 'A signed letter from your school or college confirming you are currently a student there.',
      hi: 'आपके स्कूल या कॉलेज द्वारा दिया गया पत्र जो प्रमाणित करता है कि आप वहां पढ़ते हैं।',
      mr: 'तुम्ही सध्या त्या शाळा किंवा महाविद्यालयात शिकत असल्याचा संस्थेने दिलेला अधिकृत दाखला.',
    },
    example: {
      en: 'Required when applying for NSP and MahaDBT scholarships.',
      hi: 'NSP और महाडीबीटी छात्रवृत्ति के लिए ज़रूरी होता है।',
      mr: 'NSP व महाडीबीटी शिष्यवृत्तीसाठी आवश्यक असते.',
    },
  },
  {
    id: 'domicile',
    term: {
      en: 'Domicile Certificate',
      hi: 'निवास प्रमाण पत्र (Domicile)',
      mr: 'अधिवास दाखला (Domicile)',
    },
    meaning: {
      en: 'An official document proving you have lived in a particular state for the required number of years.',
      hi: 'सरकारी कागज़ जो साबित करता है कि आप किस राज्य के स्थायी निवासी हैं।',
      mr: 'तुम्ही ठराविक वर्षांपासून महाराष्ट्राचे (किंवा त्या राज्याचे) रहिवासी असल्याचे सिद्ध करणारा दाखला.',
    },
    example: {
      en: 'Needed for state-specific schemes like MahaDBT scholarships.',
      hi: 'महाडीबीटी जैसी राज्य योजनाओं के लिए ज़रूरी होता है।',
      mr: 'महाडीबीटीसारख्या राज्य योजनांसाठी आवश्यक असतो.',
    },
  },
  {
    id: 'income-ceiling',
    term: {
      en: 'Income Ceiling',
      hi: 'आय सीमा (Income Ceiling)',
      mr: 'उत्पन्न मर्यादा',
    },
    meaning: {
      en: 'The maximum yearly family income allowed for someone to qualify for a welfare scheme.',
      hi: 'किसी योजना का लाभ पाने के लिए परिवार की अधिकतम अनुमत सालाना कमाई।',
      mr: 'एखाद्या योजनेचा लाभ मिळवण्यासाठी कुटुंबाच्या वार्षिक उत्पन्नाची कमाल मर्यादा.',
    },
    example: {
      en: 'If a scholarship ceiling is ₹2.5 lakh, families earning below ₹2.5 lakh/year may qualify.',
      hi: 'यदि सीमा ₹2.5 लाख है, तो इससे कम वार्षिक आय वाले परिवार पात्र हो सकते हैं।',
      mr: 'उत्पन्न मर्यादा ₹2.5 लाख असल्यास त्यापेक्षा कमी उत्पन्न असलेले कुटुंब पात्र ठरू शकते.',
    },
  },
];

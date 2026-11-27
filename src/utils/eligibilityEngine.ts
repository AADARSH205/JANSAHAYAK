import {
  EligibilityProfile,
  EligibilityReason,
  Scheme,
  SchemeEligibilityEvaluation,
} from '../types/app';

function lowOrModerateIncome(income: EligibilityProfile['incomeRange']): boolean | 'unknown' {
  if (!income || income === 'prefer_not') return 'unknown';
  return income === 'below_1l' || income === '1l_2_5l';
}

export function evaluateSchemeForProfile(
  scheme: Scheme,
  profile: EligibilityProfile,
  wizardCompleted: boolean
): SchemeEligibilityEvaluation {
  if (!wizardCompleted && !profile.occupation) {
    return {
      schemeId: scheme.id,
      status: 'more_info_needed',
      relevanceScore: 50,
      summary: {
        en: 'Complete the 4-step eligibility check to see how your situation matches this scheme.',
        hi: 'यह जानने के लिए कि यह योजना आपसे कैसे मेल खाती है, 4-चरण पात्रता जाँच पूरी करें।',
        mr: 'ही योजना तुमच्याशी कशी जुळते हे पाहण्यासाठी 4-टप्प्यांची पात्रता तपासणी पूर्ण करा.',
      },
      reasons: [],
    };
  }

  const reasons: EligibilityReason[] = [];
  let score = 40;
  let hardFail = false;
  let hasUnknown = false;

  const isFarmer = profile.occupation === 'farmer';
  const isStudent = profile.occupation === 'student';
  const isSenior = profile.occupation === 'senior_citizen' || profile.ageGroup === '60_plus';
  const isSelfEmployed = profile.occupation === 'self_employed';

  switch (scheme.id) {
    case 'pm-kisan': {
      if (isFarmer) {
        score += 30;
        reasons.push({
          met: true,
          text: {
            en: 'Your selected occupation is Farmer.',
            hi: 'आपने अपनी भूमिका किसान चुनी है।',
            mr: 'तुम्ही तुमचा व्यवसाय शेतकरी निवडला आहे.',
          },
        });
      } else {
        hardFail = true;
        reasons.push({
          met: false,
          text: {
            en: 'PM-KISAN is designed specifically for landholding farmer households.',
            hi: 'PM-KISAN विशेष रूप से भूमिधारक किसान परिवारों के लिए है।',
            mr: 'PM-KISAN ही योजना फक्त जमीनधारक शेतकरी कुटुंबांसाठी आहे.',
          },
        });
      }

      if (profile.ownsFarmland === true) {
        score += 25;
        reasons.push({
          met: true,
          text: {
            en: 'You indicated cultivable farm land ownership records (7/12 or Khatauni).',
            hi: 'आपने खेती योग्य भूमि रिकॉर्ड (7/12 या खतौनी) होने की पुष्टि की है।',
            mr: 'तुम्ही लागवडीयोग्य शेतजमीन नोंद (7/12 किंवा खतौनी) असल्याचे सांगितले आहे.',
          },
        });
      } else if (profile.ownsFarmland === false) {
        hardFail = true;
        reasons.push({
          met: false,
          text: {
            en: 'PM-KISAN requires cultivable land ownership in revenue records.',
            hi: 'PM-KISAN के लिए राजस्व अभिलेख में भूमि स्वामित्व आवश्यक है।',
            mr: 'PM-KISAN साठी महसूल नोंदीत जमीन मालकी असणे आवश्यक आहे.',
          },
        });
      } else {
        hasUnknown = true;
        reasons.push({
          met: 'unknown',
          text: {
            en: 'Confirm whether your household holds cultivable land records.',
            hi: 'कृपया पुष्टि करें कि परिवार के पास खेती योग्य ज़मीन का रिकॉर्ड है या नहीं।',
            mr: 'कुटुंबाकडे लागवडीयोग्य शेतजमिनीची नोंद आहे का याची खात्री करा.',
          },
        });
      }

      if (profile.isTaxPayerOrHighPension === true) {
        hardFail = true;
        reasons.push({
          met: false,
          text: {
            en: 'Households with income tax payers or high government pensions fall under exclusion rules.',
            hi: 'आयकर दाता या उच्च पेंशन वाले परिवार अपवर्जन श्रेणी में आते हैं।',
            mr: 'आयकर दाते किंवा मोठी पेन्शन असलेले कुटुंब अपवर्जन नियमांत येतात.',
          },
        });
      } else if (profile.isTaxPayerOrHighPension === false) {
        score += 10;
        reasons.push({
          met: true,
          text: {
            en: 'No income tax / high-pension exclusion indicated.',
            hi: 'कोई आयकर / उच्च पेंशन अपवर्जन लागू नहीं।',
            mr: 'आयकर किंवा मोठी पेन्शन अपवर्जन लागू नाही.',
          },
        });
      }
      break;
    }

    case 'pmfby': {
      if (isFarmer) {
        score += 35;
        reasons.push({
          met: true,
          text: {
            en: 'Matches your Farming occupation (covers both landowners and tenant farmers).',
            hi: 'आपके खेती कार्य से मेल खाती है (भूमि मालिक और बटाईदार दोनों शामिल)।',
            mr: 'तुमच्या शेती व्यवसायाशी जुळते (जमीन मालक आणि कुळ दोघांनाही लागू).',
          },
        });
      } else {
        hardFail = true;
        reasons.push({
          met: false,
          text: {
            en: 'Fasal Bima covers farmers actively cultivating notified crops.',
            hi: 'फसल बीमा योजना सक्रिय रूप से खेती करने वाले किसानों के लिए है।',
            mr: 'पीक विमा योजना सध्या शेती करणाऱ्या शेतकऱ्यांसाठी आहे.',
          },
        });
      }

      if (profile.ownsFarmland !== null) {
        score += 20;
        reasons.push({
          met: true,
          text: {
            en: profile.ownsFarmland
              ? 'Landholding record fits crop insurance enrollment.'
              : 'Even without land ownership, tenant farmers with lease proof may enroll.',
            hi: profile.ownsFarmland
              ? 'भूमि रिकॉर्ड फसल बीमा नामांकन के लिए उपयुक्त है।'
              : 'भूमि स्वामित्व न होने पर भी वैध बटाईदार किसान आवेदन कर सकते हैं।',
            mr: profile.ownsFarmland
              ? 'जमीन उतारा पीक विमा नोंदणीसाठी उपयुक्त आहे.'
              : 'स्वतःची जमीन नसली तरी वैध करारासह कुळ शेतकरी नोंदणी करू शकतात.',
          },
        });
      } else {
        hasUnknown = true;
      }
      break;
    }

    case 'ayushman': {
      const inc = lowOrModerateIncome(profile.incomeRange);
      if (profile.ageGroup === '60_plus') {
        score += 35;
        reasons.push({
          met: true,
          text: {
            en: 'Senior citizens aged 70+ qualify under Vaya Vandana regardless of income; 60+ BPL households also qualify.',
            hi: '70+ वरिष्ठ नागरिक आय सीमा के बिना पात्र हैं; 60+ BPL परिवार भी शामिल हैं।',
            mr: '70+ ज्येष्ठ नागरिक उत्पन्नाची अट न ठेवता पात्र आहेत; 60+ BPL कुटुंबेही पात्र ठरतात.',
          },
        });
      }
      if (profile.hasRationCard === true) {
        score += 30;
        reasons.push({
          met: true,
          text: {
            en: 'You indicated having a family Ration Card for household verification.',
            hi: 'आपके पास परिवार सत्यापन के लिए राशन कार्ड उपलब्ध है।',
            mr: 'कुटुंब पडताळणीसाठी तुमच्याकडे रेशन कार्ड उपलब्ध आहे.',
          },
        });
      } else if (profile.hasRationCard === false) {
        hasUnknown = true;
        reasons.push({
          met: 'unknown',
          text: {
            en: 'Check if your family appears in SECC 2011 or state eligible lists using Aadhaar.',
            hi: 'जांचें कि परिवार का नाम SECC 2011 या राज्य पात्रता सूची में है या नहीं।',
            mr: 'कुटुंबाचे नाव SECC 2011 किंवा राज्य पात्रता यादीत आहे का ते तपासा.',
          },
        });
      } else {
        hasUnknown = true;
      }

      if (inc === true) {
        score += 20;
        reasons.push({
          met: true,
          text: {
            en: 'Household income bracket aligns with vulnerable family health protection.',
            hi: 'पारिवारिक आय वर्ग कमजोर वर्ग स्वास्थ्य सुरक्षा मानदंडों से मेल खाता है।',
            mr: 'कौटुंबिक उत्पन्न गट आरोग्य सुरक्षा योजनेच्या निकषांशी सुसंगत आहे.',
          },
        });
      } else if (profile.incomeRange === 'above_5l' && profile.ageGroup !== '60_plus') {
        hardFail = true;
        reasons.push({
          met: false,
          text: {
            en: 'Higher-income households (except 70+ senior citizens) typically fall outside SECC/Priority lists.',
            hi: 'उच्च आय वाले परिवार (70+ वरिष्ठ नागरिकों को छोड़कर) आमतौर पर SECC सूची में नहीं आते।',
            mr: 'उच्च उत्पन्न गटातील कुटुंबे (70+ ज्येष्ठ नागरिक वगळता) सामान्यतः SECC यादीत येत नाहीत.',
          },
        });
      }
      break;
    }

    case 'pmay-g': {
      if (profile.areaType === 'rural') {
        score += 25;
        reasons.push({
          met: true,
          text: {
            en: 'Rural Gram Panchayat residence matches PMAY-Gramin.',
            hi: 'ग्रामीण निवास स्थान PMAY-ग्रामीण के अनुरूप है।',
            mr: 'ग्रामीण भागातील वास्तव्य PMAY-ग्रामीणशी सुसंगत आहे.',
          },
        });
      } else if (profile.areaType === 'urban') {
        hardFail = true;
        reasons.push({
          met: false,
          text: {
            en: 'PMAY-Gramin applies to rural villages; urban residents should check PMAY-Urban.',
            hi: 'PMAY-ग्रामीण केवल गांवों के लिए है; शहरी निवासी PMAY-शहरी देखें।',
            mr: 'PMAY-ग्रामीण फक्त गावांसाठी आहे; शहरी रहिवाशांनी PMAY-शहरी पहावे.',
          },
        });
      } else {
        hasUnknown = true;
      }

      if (profile.livesInKutchaHouse === true) {
        score += 35;
        reasons.push({
          met: true,
          text: {
            en: 'Living in a kutcha/dilapidated house is the core eligibility condition.',
            hi: 'कच्चे या जर्जर मकान में निवास इस योजना की मुख्य पात्रता शर्त है।',
            mr: 'कच्च्या घरात वास्तव्य ही या योजनेची मुख्य पात्रता अट आहे.',
          },
        });
      } else if (profile.livesInKutchaHouse === false) {
        hardFail = true;
        reasons.push({
          met: false,
          text: {
            en: 'Households already owning a pucca house are not eligible for PMAY-G.',
            hi: 'पहले से पक्का मकान होने पर PMAY-G का लाभ नहीं मिलता।',
            mr: 'आधीपासून पक्के घर असल्यास PMAY-G चा लाभ मिळत नाही.',
          },
        });
      } else {
        hasUnknown = true;
        reasons.push({
          met: 'unknown',
          text: {
            en: 'Confirm whether your household currently lives in a kutcha house.',
            hi: 'कृपया बताएं कि क्या आपका परिवार अभी कच्चे घर में रहता है।',
            mr: 'तुमचे कुटुंब सध्या कच्च्या घरात राहते का हे तपासा.',
          },
        });
      }
      break;
    }

    case 'nsp-post-matric':
    case 'mahadbt-scholarship': {
      const isMaha = scheme.id === 'mahadbt-scholarship';
      if (isMaha && profile.state !== 'Maharashtra') {
        hardFail = true;
        reasons.push({
          met: false,
          text: {
            en: `MahaDBT requires Maharashtra State domicile (your state is ${profile.state}).`,
            hi: `महाडीबीटी के लिए महाराष्ट्र का निवासी होना आवश्यक है (आपका राज्य ${profile.state} है)।`,
            mr: `महाडीबीटीसाठी महाराष्ट्राचे अधिवास प्रमाणपत्र आवश्यक आहे (तुमचे राज्य ${profile.state} आहे).`,
          },
        });
      } else if (isMaha && profile.state === 'Maharashtra') {
        score += 20;
        reasons.push({
          met: true,
          text: {
            en: 'Your selected state is Maharashtra.',
            hi: 'आपने महाराष्ट्र राज्य चुना है।',
            mr: 'तुम्ही महाराष्ट्र राज्य निवडले आहे.',
          },
        });
      }

      if (isStudent || profile.isEnrolledStudent === true) {
        score += 35;
        reasons.push({
          met: true,
          text: {
            en: 'Matches active student / post-matric enrollment.',
            hi: 'आपकी छात्र स्थिति और वर्तमान पढ़ाई से मेल खाती है।',
            mr: 'तुमच्या विद्यार्थी स्थितीशी व सध्याच्या शिक्षणाशी जुळते.',
          },
        });
      } else if (profile.isEnrolledStudent === false && !isStudent) {
        hardFail = true;
        reasons.push({
          met: false,
          text: {
            en: 'Scholarships require active enrollment in a recognized school or college.',
            hi: 'छात्रवृत्ति के लिए मान्यता प्राप्त स्कूल या कॉलेज में नियमित पढ़ाई ज़रूरी है।',
            mr: 'शिष्यवृत्तीसाठी मान्यताप्राप्त शाळा किंवा महाविद्यालयात नियमित प्रवेश आवश्यक आहे.',
          },
        });
      } else {
        hasUnknown = true;
      }

      if (profile.incomeRange === 'below_1l' || profile.incomeRange === '1l_2_5l' || profile.incomeRange === '2_5l_5l') {
        score += 15;
        reasons.push({
          met: true,
          text: {
            en: 'Annual family income fits common Post-Matric / EBC scholarship brackets.',
            hi: 'वार्षिक पारिवारिक आय सामान्य छात्रवृत्ति सीमा के अनुकूल है।',
            mr: 'वार्षिक कौटुंबिक उत्पन्न सामान्य शिष्यवृत्ती मर्यादेशी सुसंगत आहे.',
          },
        });
      } else if (profile.incomeRange === 'above_5l') {
        hasUnknown = true;
        reasons.push({
          met: 'unknown',
          text: {
            en: 'Most income-based scholarships cap family income at ₹2.5L–₹8L depending on category.',
            hi: 'अधिकांश छात्रवृत्तियों में आय सीमा श्रेणी के अनुसार ₹2.5 लाख से ₹8 लाख तक होती है।',
            mr: 'अनेक शिष्यवृत्त्यांमध्ये उत्पन्न मर्यादा प्रवर्गानुसार ₹2.5 ते ₹8 लाखांपर्यंत असते.',
          },
        });
      }
      break;
    }

    case 'pmuy': {
      if (profile.isWomanApplicant === true || profile.occupation === 'homemaker') {
        score += 30;
        reasons.push({
          met: true,
          text: {
            en: 'Ujjwala connections are issued in the name of an adult woman household member.',
            hi: 'उज्ज्वला गैस कनेक्शन परिवार की वयस्क महिला के नाम पर जारी होता है।',
            mr: 'उज्ज्वला गॅस कनेक्शन कुटुंबातील प्रौढ महिलेच्या नावे दिले जाते.',
          },
        });
      } else if (profile.isWomanApplicant === false) {
        hasUnknown = true;
        reasons.push({
          met: 'unknown',
          text: {
            en: 'An adult woman in your household must be listed as the applicant.',
            hi: 'इस योजना में आवेदन घर की किसी वयस्क महिला के नाम से करना होगा।',
            mr: 'या योजनेसाठी घरातील प्रौढ महिलेच्या नावे अर्ज करणे आवश्यक आहे.',
          },
        });
      }

      if (profile.hasRationCard === true && lowOrModerateIncome(profile.incomeRange) === true) {
        score += 25;
        reasons.push({
          met: true,
          text: {
            en: 'Ration Card & lower-income household profile align with Ujjwala 2.0.',
            hi: 'राशन कार्ड और आय प्रोफ़ाइल उज्ज्वला 2.0 मानदंडों से मेल खाते हैं।',
            mr: 'रेशन कार्ड आणि उत्पन्न गट उज्ज्वला 2.0 निकषांशी जुळतो.',
          },
        });
      } else if (profile.incomeRange === 'above_5l') {
        hardFail = true;
        reasons.push({
          met: false,
          text: {
            en: 'PMUY targets low-income / SECC households without an LPG connection.',
            hi: 'PMUY कम आय / पात्र गरीब परिवारों के लिए है।',
            mr: 'PMUY कमी उत्पन्न गटातील पात्र कुटुंबांसाठी आहे.',
          },
        });
      } else {
        hasUnknown = true;
      }
      break;
    }

    case 'pmkvy': {
      const ageOk =
        profile.ageGroup === 'under_18' ||
        profile.ageGroup === '18_25' ||
        profile.ageGroup === '26_40';
      if (ageOk) {
        score += 25;
        reasons.push({
          met: true,
          text: {
            en: 'Your age group falls squarely in the primary Skill India training window (15–45).',
            hi: 'आपकी आयु Skill India के मुख्य प्रशिक्षण आयु वर्ग (15–45) में आती है।',
            mr: 'तुमचा वयोगट Skill India च्या मुख्य प्रशिक्षण मर्यादेत (15–45) येतो.',
          },
        });
      } else if (profile.ageGroup === '60_plus') {
        hardFail = true;
        reasons.push({
          met: false,
          text: {
            en: 'PMKVY youth training roles primarily serve ages 15–45.',
            hi: 'PMKVY प्रशिक्षण मुख्यतः 15–45 वर्ष आयु वर्ग के लिए है।',
            mr: 'PMKVY प्रशिक्षण प्रामुख्याने 15–45 वयोगटासाठी आहे.',
          },
        });
      }

      if (profile.seeksSkillOrLoan === true || isStudent || profile.occupation === 'other') {
        score += 30;
        reasons.push({
          met: true,
          text: {
            en: 'Matches your interest in free skill training and job readiness.',
            hi: 'निःशुल्क कौशल प्रशिक्षण व रोज़गार तैयारी की आपकी ज़रूरत से मेल खाती है।',
            mr: 'मोफत कौशल्य प्रशिक्षण व रोजगार तयारीच्या तुमच्या गरजेशी जुळते.',
          },
        });
      } else {
        hasUnknown = true;
      }
      break;
    }

    case 'nsap-ignoaps': {
      if (isSenior) {
        score += 35;
        reasons.push({
          met: true,
          text: {
            en: 'Age 60+ matches the National Old Age Pension age threshold.',
            hi: '60+ वर्ष आयु राष्ट्रीय वृद्धावस्था पेंशन के आयु मानदंड से मेल खाती है।',
            mr: '60+ वय राष्ट्रीय वृद्धापकाळ पेन्शनच्या अटीशी जुळते.',
          },
        });
      } else {
        hardFail = true;
        reasons.push({
          met: false,
          text: {
            en: 'Old Age Pension under NSAP requires applicant age 60 or above.',
            hi: 'NSAP वृद्धावस्था पेंशन के लिए आयु 60 वर्ष या अधिक होनी चाहिए।',
            mr: 'NSAP वृद्धापकाळ पेन्शनसाठी किमान वय 60 वर्षे असणे आवश्यक आहे.',
          },
        });
      }

      if (profile.incomeRange === 'below_1l' || profile.hasRationCard === true) {
        score += 20;
        reasons.push({
          met: true,
          text: {
            en: 'Lower-income / BPL Ration Card alignment noted (requires state BPL verification).',
            hi: 'कम आय / राशन कार्ड मिलान (राज्य BPL सूची सत्यापन आवश्यक)।',
            mr: 'कमी उत्पन्न / रेशन कार्ड जुळते (राज्य BPL पडताळणी आवश्यक).',
          },
        });
      } else if (profile.incomeRange === 'above_5l') {
        hardFail = true;
        reasons.push({
          met: false,
          text: {
            en: 'NSAP-IGNOAPS is limited to Below Poverty Line (BPL) households.',
            hi: 'NSAP-IGNOAPS केवल गरीबी रेखा से नीचे (BPL) परिवारों के लिए है।',
            mr: 'NSAP-IGNOAPS फक्त दारिद्र्यरेषेखालील (BPL) कुटुंबांसाठी आहे.',
          },
        });
      } else {
        hasUnknown = true;
      }
      break;
    }

    case 'pm-svanidhi': {
      if (isSelfEmployed || profile.seeksSkillOrLoan === true) {
        score += 30;
        reasons.push({
          met: true,
          text: {
            en: 'Matches self-employed / micro-enterprise credit interest.',
            hi: 'आपके स्वरोज़गार / छोटे व्यापार ऋण के उद्देश्य से मेल खाती है।',
            mr: 'तुमच्या स्वयंरोजगार / सूक्ष्म व्यवसाय कर्जाच्या गरजेशी जुळते.',
          },
        });
      } else {
        hasUnknown = true;
      }

      if (profile.areaType === 'urban') {
        score += 20;
        reasons.push({
          met: true,
          text: {
            en: 'Urban / town residency aligns with municipal street vendor coverage.',
            hi: 'शहरी निवास नगर निकाय स्ट्रीट वेंडर दायरे से मेल खाता है।',
            mr: 'शहरी वास्तव्य महापालिका पथविक्रेता योजनेशी जुळते.',
          },
        });
      } else if (profile.areaType === 'rural') {
        hasUnknown = true;
        reasons.push({
          met: 'unknown',
          text: {
            en: 'PM SVANidhi covers urban and nearby peri-urban street vendors vending inside ULB limits.',
            hi: 'पीएम स्वनिधि मुख्यतः शहरी और आसपास के अर्ध-शहरी क्षेत्रों के वेंडर्स के लिए है।',
            mr: 'पीएम स्वनिधी मुख्यतः शहरी व लगतच्या भागातील पथविक्रेत्यांसाठी आहे.',
          },
        });
      }
      break;
    }
  }

  let status: SchemeEligibilityEvaluation['status'];
  let summary: SchemeEligibilityEvaluation['summary'];

  if (hardFail) {
    status = 'not_eligible';
    score = Math.min(score, 32);
    summary = {
      en: 'One or more of your answers conflict with key eligibility rules for this scheme. Check the breakdown below or explore closer matches.',
      hi: 'आपके कुछ उत्तर इस योजना की प्रमुख शर्तों से मेल नहीं खाते। नीचे विवरण देखें या अन्य उपयुक्त योजनाएँ चुनें।',
      mr: 'तुमची काही उत्तरे या योजनेच्या मुख्य अटींशी जुळत नाहीत. खालील तपशील पहा किंवा इतर योजना तपासा.',
    };
  } else if (hasUnknown || reasons.length === 0) {
    status = 'more_info_needed';
    score = Math.min(Math.max(score, 52), 78);
    summary = {
      en: 'You appear partially aligned, though a couple of scheme-specific checks still need confirmation.',
      hi: 'आपकी जानकारी इस योजना से आंशिक रूप से मेल खाती है, लेकिन कुछ विशिष्ट शर्तों की पुष्टि बाकी है।',
      mr: 'तुमची माहिती या योजनेशी अंशतः जुळते, मात्र काही विशिष्ट अटींची खात्री करणे बाकी आहे.',
    };
  } else {
    status = 'likely_eligible';
    score = Math.min(98, Math.max(score, 82));
    summary = {
      en: 'Based on your answers, you likely meet the sample criteria for this scheme. Verify official rules before submitting.',
      hi: 'आपके उत्तरों के अनुसार आप इस योजना के प्रमुख मानदंडों से मेल खाते हैं। सबमिट से पहले आधिकारिक नियम अवश्य जांचें।',
      mr: 'तुमच्या उत्तरांनुसार तुम्ही या योजनेच्या मुख्य अटी पूर्ण करता असे दिसते. अंतिम खात्री अधिकृत पोर्टलवर करा.',
    };
  }

  return {
    schemeId: scheme.id,
    status,
    relevanceScore: score,
    summary,
    reasons,
  };
}

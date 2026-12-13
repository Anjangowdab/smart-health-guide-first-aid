/**
 * Smart Health Guide - Multilingual Translations Data
 * Supports: English (en), Hindi (hi), Telugu (te), Tamil (ta), Kannada (kn)
 */

const TRANSLATIONS = {
  en: {
    langName: "English",
    speechLang: "en-IN",
    nav: {
      home: "Home",
      voiceAssistant: "Voice Assistant",
      hospitals: "Hospital Directory",
      firstAid: "First Aid Guide",
      symptomChecker: "Symptom Checker",
      aiClassifier: "AI Classifier",
      emergency: "Emergency Guide",
      hostelKit: "Hostel Kit",
      aboutUs: "About Us",
      contact: "Contact",
      printGuide: "Print Guide",
      sosCall: "Emergency (112)"
    },
    hero: {
      badge: "Healthcare Learning Portal for Students & Hostel Residents",
      title: "Your Smart Guide to",
      titleHighlight: "Basic First Aid",
      subtitle: "Understand common health problems, learn basic first aid and know when to seek medical help.",
      btnExplore: "Explore First Aid",
      btnCheck: "Check Symptoms",
      btnVoice: "Voice Assistant",
      btnSos: "Emergency SOS",
      searchPlaceholder: "Search any health problem (e.g. burn, paper cut, fever, sprain, nosebleed)...",
      searchFeedback: "Showing guides matching",
      metric1Title: "8 Problems",
      metric1Sub: "Comprehensive Guides",
      metric2Title: "Decision Tree",
      metric2Sub: "Interactive Triage",
      metric3Title: "ML Classifier",
      metric3Sub: "Model Match · Not a Diagnosis",
      metric4Title: "WHO & NHS",
      metric4Sub: "Verified Evidence Base"
    },
    voiceSection: {
      badge: "Hands-Free First Aid",
      title: "Voice-Based First Aid Assistant",
      subtitle: "Injured hands or urgent emergency? Speak your symptoms hands-free and listen to step-by-step verified first-aid guidance.",
      readyText: "Click microphone to speak",
      listeningText: "Listening... Speak your symptom or emergency now",
      processingText: "Processing your voice request...",
      speechApiReady: "Speech Recognition Ready",
      youSaid: "You Said:",
      initialPrompt: "Press the microphone and say something like: 'I burned my finger on a hot kettle' or 'How do I stop a nosebleed?'",
      btnReadAloud: "Read Aloud",
      btnPause: "Pause",
      btnResume: "Resume",
      btnStop: "Stop",
      speedLabel: "Speed:",
      trySaying: "Or try saying / tapping:",
      fallbackPlaceholder: "Or type voice query here (e.g. burn, nosebleed, cut)...",
      btnAsk: "Ask"
    },
    firstAidSection: {
      badge: "Essential Campus Health",
      title: "First Aid Guide: 8 Common Problems",
      subtitle: "Clear, step-by-step instructions for minor injuries and conditions commonly experienced in dorms, classrooms, and sports facilities.",
      btnExpand: "Expand All",
      btnCollapse: "Collapse All",
      btnPrintAll: "Print All Guides",
      symptomsTitle: "Common Symptoms",
      immediateTitle: "Immediate First-Aid Steps",
      avoidTitle: "Things to AVOID",
      warningTitle: "Warning Signs",
      doctorTitle: "When to Visit a Doctor / Clinic",
      verifiedSources: "Verified Sources:",
      btnShowMore: "Show More Details",
      btnShowLess: "Show Less",
      btnView: "View",
      btnPrint: "Print"
    },
    symptomCheckerSection: {
      badge: "Interactive Triage Engine",
      title: "Interactive Symptom Checker",
      subtitle: "Answer a few simple YES/NO questions to receive educational decision-tree guidance and know when to seek medical help.",
      step1: "Step 1 of 4: Select Condition",
      step2: "Step 2 of 4: Severity Assessment",
      step3: "Step 3 of 4: Progression Check",
      step4: "Step 4 of 4: Red Flag Screen",
      stepComplete: "Decision-Tree Guidance Complete",
      q1Title: "Question 1: What health problem are you experiencing?",
      q1Sub: "Select the option that most closely matches your current concern:",
      q2Title: "Question 2: Are you experiencing severe symptoms?",
      q2Sub: "Examples of severe symptoms include: unbearable excruciating pain, large open blisters, deep tissue cuts, heavy nonstop bleeding, temperature > 102.5°F, or feeling faint/dizzy.",
      q3Title: "Question 3: Is the condition getting worse?",
      q3Sub: "Has the pain, swelling, bleeding, temperature, or redness increased or spread since it began?",
      q4Title: "Safety Check: Emergency Red Flags",
      q4Sub: "Check any of the following critical signs if they apply to the current situation right now:",
      btnYes: "YES",
      btnNo: "NO",
      btnGetGuidance: "Get Guidance",
      btnBack: "Back",
      btnStartOver: "Start Over",
      searchProblemsPlaceholder: "Search problem (e.g. burn, cut, fever, sprain)...",
      decisionStatements: {
        q1: "IF minor health condition = YES AND severe symptoms = NO THEN display basic first-aid guidance. IF serious warning signs are present THEN immediately recommend emergency medical attention.",
        q2: "IF severe symptoms = YES THEN urgent medical evaluation is recommended. IF severe symptoms = NO THEN proceed to check progression over time.",
        q3: "IF condition is getting worse = YES THEN clinical evaluation within 12–24 hours is advised. IF condition is stable or improving = NO THEN recommend basic home first-aid and monitoring.",
        q4: "IF serious red-flag warning signs are present = YES THEN immediately call emergency services on 112 in India."
      }
    },
    emergencySection: {
      alertBadge: "High-Priority Alert",
      alertTitle: "Life-Threatening Emergency?",
      alertSub: "Do not wait or rely on home first aid for critical emergencies. Call 112 in India for emergency help.",
      btnCall112: "Call 112 (National SOS)",
      btnCall108: "Call 108 where available",
      helplineTitle: "Emergency Contacts (India)",
      criticalTitle: "Critical Conditions Requiring Immediate Emergency Care"
    },
    hostelKitSection: {
      badge: "Hostel Preparedness",
      title: "Hostel First-Aid Kit Checklist",
      subtitle: "Interactive checklist of essential supplies every student or hostel room should keep handy. Ticks are saved to your browser automatically.",
      readinessScore: "Your Readiness Score",
      btnReset: "Reset Checklist",
      tip: "Store your first aid box in a cool, dry place away from direct sunlight. Regularly check expiry dates each semester."
    },
    voiceKeywords: {
      burns: ["burn", "burned", "hot water", "kettle", "boiling", "scald", "steam", "iron"],
      cuts: ["cut", "wound", "paper cut", "knife", "scrape", "bleeding", "scratch"],
      nosebleed: ["nosebleed", "nose bleed", "nose", "epistaxis"],
      fever: ["fever", "temperature", "chills", "shivering"],
      headache: ["headache", "head pain", "temple", "migraine", "screen strain"],
      sprains: ["sprain", "twisted", "ankle", "wrist", "joint", "swelling"],
      insectBites: ["bite", "sting", "mosquito", "bee", "wasp", "ant"],
      diarrhoea: ["diarrhoea", "diarrhea", "loose motion", "stomach cramps", "food poisoning", "ors"],
      emergency: ["chest pain", "unconscious", "passed out", "fainted", "cannot breathe", "choking", "heavy bleeding", "anaphylaxis", "throat swelling"],
      helpline: ["emergency number", "helpline", "ambulance number", "who to call", "phone number"]
    }
  },

  hi: {
    langName: "हिंदी (Hindi)",
    speechLang: "hi-IN",
    nav: {
      home: "होम",
      voiceAssistant: "वॉइस असिस्टेंट",
      hospitals: "शहर के अनुसार अस्पताल",
      firstAid: "प्राथमिक चिकित्सा गाइड",
      symptomChecker: "लक्षण जांचकर्ता",
      aiClassifier: "एआई क्लासिफायर",
      emergency: "आपातकालीन गाइड",
      hostelKit: "हॉस्टल किट",
      aboutUs: "हमारे बारे में",
      contact: "संपर्क",
      printGuide: "प्रिंट करें",
      sosCall: "आपातकाल (112)"
    },
    hero: {
      badge: "छात्रों और हॉस्टल निवासियों के लिए स्वास्थ्य सहायता पोर्टल",
      title: "प्राथमिक चिकित्सा की",
      titleHighlight: "स्मार्ट गाइड",
      subtitle: "सामान्य स्वास्थ्य समस्याओं को समझें, बुनियादी प्राथमिक उपचार सीखें और जानें कि डॉक्टर से कब परामर्श लेना है।",
      btnExplore: "प्राथमिक चिकित्सा देखें",
      btnCheck: "लक्षण जांचें",
      btnVoice: "वॉइस असिस्टेंट",
      btnSos: "आपातकालीन SOS",
      searchPlaceholder: "किसी भी स्वास्थ्य समस्या को खोजें (जैसे जलन, चोट, बुखार, मोच, नकसीर)...",
      searchFeedback: "परिणाम दिखाए जा रहे हैं:",
      metric1Title: "8 समस्याएं",
      metric1Sub: "विस्तृत प्राथमिक चिकित्सा",
      metric2Title: "निर्णय वृक्ष",
      metric2Sub: "इंटरैक्टिव ट्राइएज",
      metric3Title: "मशीन लर्निंग",
      metric3Sub: "संभावित मिलान · निदान नहीं",
      metric4Title: "WHO और NHS",
      metric4Sub: "प्रमाणित चिकित्सा स्रोत"
    },
    voiceSection: {
      badge: "हैंड्स-फ्री प्राथमिक चिकित्सा",
      title: "वॉइस-आधारित प्राथमिक चिकित्सा सहायक",
      subtitle: "हाथ में चोट है या आपात स्थिति? बिना हाथ लगाए अपने लक्षण बोलें और कदम-दर-कदम प्राथमिक चिकित्सा सुनें।",
      readyText: "बोलने के लिए माइक पर टैप करें",
      listeningText: "सुन रहे हैं... अपने लक्षण या आपात स्थिति बोलें",
      processingText: "आपकी आवाज़ का विश्लेषण किया जा रहा है...",
      speechApiReady: "वॉइस पहचान तैयार है",
      youSaid: "आपने कहा:",
      initialPrompt: "माइक दबाएं और कहें: 'गर्म पानी से हाथ जल गया' या 'नाक से खून कैसे रोकें?'",
      btnReadAloud: "बोलकर सुनाएं",
      btnPause: "रोकें",
      btnResume: "जारी रखें",
      btnStop: "बंद करें",
      speedLabel: "गति:",
      trySaying: "या बोलकर/टैप करके देखें:",
      fallbackPlaceholder: "या अपनी समस्या यहां टाइप करें (जैसे हाथ जलना, नकसीर, चोट)...",
      btnAsk: "पूछें"
    },
    firstAidSection: {
      badge: "आवश्यक कैंपस स्वास्थ्य",
      title: "प्राथमिक चिकित्सा गाइड: 8 सामान्य समस्याएं",
      subtitle: "हॉस्टल, कक्षाओं और खेल मैदानों में होने वाली सामान्य चोटों के लिए प्रमाणित चरण-दर-चरण निर्देश।",
      btnExpand: "सभी खोलें",
      btnCollapse: "सभी समेटें",
      btnPrintAll: "सभी गाइड प्रिंट करें",
      symptomsTitle: "सामान्य लक्षण",
      immediateTitle: "तत्काल प्राथमिक चिकित्सा कदम",
      avoidTitle: "क्या न करें (सावधानी)",
      warningTitle: "खतरे के संकेत",
      doctorTitle: "डॉक्टर के पास कब जाएं",
      verifiedSources: "प्रमाणित स्रोत:",
      btnShowMore: "अधिक विवरण देखें",
      btnShowLess: "कम देखें",
      btnView: "देखें",
      btnPrint: "प्रिंट करें"
    },
    symptomCheckerSection: {
      badge: "इंटरैक्टिव ट्राइएज इंजन",
      title: "इंटरैक्टिव लक्षण जांचकर्ता",
      subtitle: "हाँ/ना में आसान सवालों के जवाब देकर जानें कि घरेलू उपचार पर्याप्त है या डॉक्टर को दिखाना ज़रूरी है।",
      step1: "चरण 1 / 4: समस्या चुनें",
      step2: "चरण 2 / 4: गंभीरता की जांच",
      step3: "चरण 3 / 4: स्थिति का बढ़ना",
      step4: "चरण 4 / 4: आपातकालीन खतरे की जांच",
      stepComplete: "निर्णय मार्गदर्शन पूर्ण",
      q1Title: "प्रश्न 1: आप किस स्वास्थ्य समस्या का सामना कर रहे हैं?",
      q1Sub: "नीचे दिए गए विकल्पों में से सबसे उपयुक्त चुनें:",
      q2Title: "प्रश्न 2: क्या आपको गंभीर लक्षण महसूस हो रहे हैं?",
      q2Sub: "उदाहरण: असहनीय दर्द, गहरे घाव, लगातार तेज रक्तस्राव, तेज बुखार > 102.5°F, या चक्कर आना।",
      q3Title: "प्रश्न 3: क्या स्थिति लगातार बिगड़ रही है?",
      q3Sub: "क्या दर्द, सूजन, रक्तस्राव या बुखार पहले से अधिक बढ़ रहा है?",
      q4Title: "सुरक्षा जांच: आपातकालीन खतरे के संकेत",
      q4Sub: "यदि इनमें से कोई भी गंभीर संकेत है, तो उसे तुरंत चुनें:",
      btnYes: "हाँ (YES)",
      btnNo: "नहीं (NO)",
      btnGetGuidance: "मार्गदर्शन प्राप्त करें",
      btnBack: "पीछे जाएं",
      btnStartOver: "पुनः शुरू करें",
      searchProblemsPlaceholder: "समस्या खोजें (जैसे जलन, चोट, बुखार, मोच)...",
      decisionStatements: {
        q1: "यदि मामूली स्वास्थ्य समस्या = हाँ और गंभीर लक्षण = नहीं, तो बुनियादी प्राथमिक उपचार प्रदर्शित करें। यदि गंभीर चेतावनी संकेत हों, तो तुरंत आपातकालीन चिकित्सा सहायता की सलाह दें।",
        q2: "यदि गंभीर लक्षण = हाँ, तो तत्काल डॉक्टर से जांच कराने की सलाह दी जाती है। यदि नहीं, तो समय के साथ स्थिति की जांच जारी रखें।",
        q3: "यदि स्थिति लगातार बिगड़ रही है = हाँ, तो 12–24 घंटे के भीतर डॉक्टर से मिलने की सलाह दी जाती है। यदि स्थिर या सुधर रही है = नहीं, तो घरेलू देखभाल जारी रखें।",
        q4: "यदि जीवन के लिए खतरे के संकेत हों, तो भारत में तुरंत आपातकालीन सेवा 112 पर कॉल करें।"
      }
    },
    emergencySection: {
      alertBadge: "अति-महत्वपूर्ण चेतावनी",
      alertTitle: "क्या यह जीवन के लिए खतरा है?",
      alertSub: "गंभीर आपात स्थिति में घरेलू उपचार पर निर्भर न रहें। भारत में तुरंत 112 पर कॉल करें। 108 एम्बुलेंस सेवा की उपलब्धता स्थान के अनुसार बदलती है।",
      btnCall112: "112 पर कॉल करें (राष्ट्रीय SOS)",
      btnCall108: "जहां उपलब्ध हो वहां 108 पर कॉल करें",
      helplineTitle: "भारत के आपातकालीन नंबर",
      criticalTitle: "गंभीर स्थितियां जिनमें तुरंत आपातकालीन उपचार आवश्यक है"
    },
    hostelKitSection: {
      badge: "हॉस्टल तैयारी",
      title: "हॉस्टल फर्स्ट-एड किट चेकलिस्ट",
      subtitle: "हर हॉस्टल कमरे में रखी जाने वाली आवश्यक सामग्रियों की इंटरैक्टिव सूची। आपके टिक ब्राउज़र में सुरक्षित रहते हैं।",
      readinessScore: "आपकी किट की तैयारी",
      btnReset: "चेकलिस्ट रीसेट करें",
      tip: "अपनी फर्स्ट-एड किट को ठंडी, सूखी जगह पर रखें और हर सेमेस्टर एक्सपायरी डेट अवश्य जांचें।"
    }
  },

  te: {
    langName: "తెలుగు (Telugu)",
    speechLang: "te-IN",
    nav: {
      home: "హోమ్",
      voiceAssistant: "వాయిస్ అసిస్టెంట్",
      hospitals: "నగరం వారీగా ఆసుపత్రులు",
      firstAid: "ప్రథమ చికిత్స గైడ్",
      symptomChecker: "లక్షణాల తనిఖీ",
      aiClassifier: "AI క్లాసిఫైయర్",
      emergency: "అత్యవసర గైడ్",
      hostelKit: "హాస్టల్ కిట్",
      aboutUs: "మా గురించి",
      contact: "సంప్రదించండి",
      printGuide: "ప్రింట్",
      sosCall: "అత్యవసరం (112)"
    },
    hero: {
      badge: "విద్యార్థులు & హాస్టల్ నివాసితుల కోసం హెల్త్‌కేర్ పోర్టల్",
      title: "ప్రాథమిక ప్రథమ చికిత్సకు",
      titleHighlight: "స్మార్ట్ గైడ్",
      subtitle: "సాధారణ ఆరోగ్య సమస్యలను అర్థం చేసుకోండి, ప్రథమ చికిత్స నేర్చుకోండి మరియు వైద్యుడిని ఎప్పుడు సంప్రదించాలో తెలుసుకోండి.",
      btnExplore: "ప్రథమ చికిత్స చూడండి",
      btnCheck: "లక్షణాలు తనిఖీ చేయండి",
      btnVoice: "వాయిస్ అసిస్టెంట్",
      btnSos: "ఎమర్జెన్సీ SOS",
      searchPlaceholder: "ఏదైనా ఆరోగ్య సమస్యను శోధించండి (ఉదా: కాలిన గాయం, దెబ్బ, జ్వరం, బెణుకు)...",
      searchFeedback: "సరిపోలే ఫలితాలు:",
      metric1Title: "8 సమస్యలు",
      metric1Sub: "సమగ్ర గైడ్లు",
      metric2Title: "డెసిషన్ ట్రీ",
      metric2Sub: "ఇంటరాక్టివ్ ట్రయాజ్",
      metric3Title: "ML క్లాసిఫైయర్",
      metric3Sub: "సంభావ్య సరిపోలిక · రోగ నిర్ధారణ కాదు",
      metric4Title: "WHO & NHS",
      metric4Sub: "ధృవీకరించబడిన ఆధారాలు"
    },
    voiceSection: {
      badge: "హ్యాండ్స్-ఫ్రీ ప్రథమ చికిత్స",
      title: "వాయిస్ ప్రథమ చికిత్స అసిస్టెంట్",
      subtitle: "చేతులకు గాయమైందా? మీ లక్షణాలను నోటితో చెప్పండి మరియు స్పష్టమైన ప్రథమ చికిత్స సూచనలను వినండి.",
      readyText: "మాట్లాడటానికి మైక్ క్లిక్ చేయండి",
      listeningText: "వింటున్నాము... మీ సమస్య లేదా ఎమర్జెన్సీ చెప్పండి",
      processingText: "మీ వాయిస్ విశ్లేషించబడుతోంది...",
      speechApiReady: "స్పీచ్ రికగ్నిషన్ సిద్ధంగా ఉంది",
      youSaid: "మీరు చెప్పినది:",
      initialPrompt: "మైక్ నొక్కి చెప్పండి: 'వేడి నీళ్లతో చేయి కాలింది' లేదా 'ముక్కు నుండి రక్తం ఎలా ఆపాలి?'",
      btnReadAloud: "వినిపించు",
      btnPause: "పాజ్",
      btnResume: "కొనసాగించు",
      btnStop: "ఆపు",
      speedLabel: "వేగం:",
      trySaying: "లేదా ఇలా చెప్పండి / నొక్కండి:",
      fallbackPlaceholder: "లేదా ఇక్కడ టైప్ చేయండి (ఉదా: చేయి కాలింది, ముక్కు రక్తం, బెణుకు)...",
      btnAsk: "అడగండి"
    },
    firstAidSection: {
      badge: "క్యాంపస్ ఆరోగ్యం",
      title: "ప్రథమ చికిత్స గైడ్: 8 సాధారణ సమస్యలు",
      subtitle: "హాస్టళ్లు, తరగతి గదులు మరియు ఆట స్థలాలలో సంభవించే చిన్నపాటి గాయాలకు దశలవారీ మార్గదర్శకాలు.",
      btnExpand: "అన్నీ విస్తరించండి",
      btnCollapse: "అన్నీ తగ్గించండి",
      btnPrintAll: "అన్నింటినీ ప్రింట్ చేయండి",
      symptomsTitle: "సాధారణ లక్షణాలు",
      immediateTitle: "తక్షణ ప్రథమ చికిత్స చర్యలు",
      avoidTitle: "చేయకూడనివి (హెచ్చరిక)",
      warningTitle: "ప్రమాద సంకేతాలు",
      doctorTitle: "వైద్యుడిని ఎప్పుడు సంప్రదించాలి",
      verifiedSources: "ధృవీకరించబడిన వనరులు:",
      btnShowMore: "మరిన్ని వివరాలు",
      btnShowLess: "తక్కువ వివరాలు",
      btnView: "చూడండి",
      btnPrint: "ప్రింట్"
    },
    symptomCheckerSection: {
      badge: "ఇంటరాక్టివ్ ట్రయాజ్ ఇంజిన్",
      title: "ఇంటరాక్టివ్ లక్షణాల తనిఖీ",
      subtitle: "అవును/కాదు సమాధానాలతో సరైన ప్రథమ చికిత్స లేదా వైద్యుడి అవసరాన్ని తెలుసుకోండి.",
      step1: "దశ 1 / 4: సమస్యను ఎంచుకోండి",
      step2: "దశ 2 / 4: తీవ్రత అంచనా",
      step3: "దశ 3 / 4: పరిస్థితి తీవ్రమవుతోందా",
      step4: "దశ 4 / 4: అత్యవసర ప్రమాద సంకేతాలు",
      stepComplete: "మార్గదర్శనం పూర్తయింది",
      q1Title: "ప్రశ్న 1: మీరు ఎదుర్కొంటున్న ఆరోగ్య సమస్య ఏమిటి?",
      q1Sub: "కింది వాటిలో సరిపోయేది ఎంచుకోండి:",
      q2Title: "ప్రశ్న 2: మీరు తీవ్రమైన లక్షణాలను ఎదుర్కొంటున్నారా?",
      q2Sub: "ఉదాహరణ: భరించలేని నొప్పి, తీవ్ర రక్తస్రావం, అధిక జ్వరం > 102.5°F, లేదా స్పృహ తప్పడం.",
      q3Title: "ప్రశ్న 3: పరిస్థితి మరింత దిగజారుతోందా?",
      q3Sub: "నొప్పి, వాపు లేదా రక్తస్రావం క్రమంగా పెరుగుతోందా?",
      q4Title: "భద్రతా తనిఖీ: అత్యవసర సంకేతాలు",
      q4Sub: "కింది తీవ్రమైన లక్షణాలలో ఏవైనా ఉంటే ఎంచుకోండి:",
      btnYes: "అవును (YES)",
      btnNo: "కాదు (NO)",
      btnGetGuidance: "సలహా పొందండి",
      btnBack: "వెనుకకు",
      btnStartOver: "మళ్లీ ప్రారంభించండి",
      searchProblemsPlaceholder: "సమస్యను శోధించండి (ఉదా: కాలిన గాయం, దెబ్బ, జ్వరం, బెణుకు)...",
      decisionStatements: {
        q1: "ఒకవేళ చిన్నపాటి ఆరోగ్య సమస్య = అవును మరియు తీవ్ర లక్షణాలు = కాదు అయితే ప్రాథమిక ప్రథమ చికిత్స మార్గదర్శకాలను చూపండి. అత్యవసర ప్రమాద సంకేతాలు ఉంటే వెంటనే అత్యవసర వైద్య సహాయాన్ని సిఫార్సు చేయండి.",
        q2: "తీవ్రమైన లక్షణాలు = అవును అయితే తక్షణ వైద్య పరీక్ష సిఫార్సు చేయబడుతుంది. తీవ్ర లక్షణాలు = కాదు అయితే పరిస్థితి పెరుగుదలను తనిఖీ చేయడానికి కొనసాగండి.",
        q3: "పరిస్థితి మరింత దిగజారుతోంది = అవును అయితే 12-24 గంటల్లో వైద్యుడిని సంప్రదించండి. స్థిరంగా లేదా మెరుగుపడుతోంది = కాదు అయితే గృహ సంరక్షణ మరియు పర్యవేక్షణ సిఫార్సు చేయండి.",
        q4: "ప్రాణాపాయ హెచ్చరిక సంకేతాలు ఉంటే, భారతదేశంలో వెంటనే 112కు కాల్ చేయండి."
      }
    },
    emergencySection: {
      alertBadge: "అత్యవసర హెచ్చరిక",
      alertTitle: "ప్రాణాపాయ అత్యవసర పరిస్థిfundingతా?",
      alertSub: "తీవ్రమైన అత్యవసర పరిస్థితుల్లో వేచి ఉండకండి. భారతదేశంలో వెంటనే 112కు కాల్ చేయండి. 108 అంబులెన్స్ సేవ ప్రాంతాన్ని బట్టి మారుతుంది.",
      btnCall112: "112 కి కాల్ చేయండి (జాతీయ SOS)",
      btnCall108: "అందుబాటులో ఉంటే 108కు కాల్ చేయండి",
      helplineTitle: "భారతదేశ అత్యవసర నంబర్లు",
      criticalTitle: "తక్షణ వైద్య సహాయం అవసరమైన క్లిష్ట పరిస్థితులు"
    },
    hostelKitSection: {
      badge: "హాస్టల్ సంసిద్ధత",
      title: "హాస్టల్ ప్రథమ చికిత్స కిట్ చెక్‌లిస్ట్",
      subtitle: "ప్రతి హాస్టల్ గదిలో ఉండవలసిన ముఖ్యమైన వస్తువుల జాబితా.",
      readinessScore: "మీ కిట్ స్కోరు",
      btnReset: "రీసెట్ చేయండి",
      tip: "ప్రథమ చికిత్స పెట్టెను చల్లని, పొడి ప్రదేశంలో ఉంచండి మరియు ఎప్పటికప్పుడు గడువు తేదీలను తనిఖీ చేయండి."
    }
  },

  ta: {
    langName: "தமிழ் (Tamil)",
    speechLang: "ta-IN",
    nav: {
      home: "முகப்பு",
      voiceAssistant: "குரல் உதவியாளர்",
      hospitals: "நகர வாரியான மருத்துவமனைகள்",
      firstAid: "முதலுதவி வழிகாட்டி",
      symptomChecker: "அறிகுறி சோதனையாளர்",
      aiClassifier: "AI வகைப்படுத்தி",
      emergency: "அவசர வழிகாட்டி",
      hostelKit: "விடுதி முதலுதவி பெட்டி",
      aboutUs: "எங்களை பற்றி",
      contact: "தொடர்பு",
      printGuide: "அச்சிடுக",
      sosCall: "அவசரம் (112)"
    },
    hero: {
      badge: "மாணவர்கள் & விடுதி குடியிருப்பாளர்களுக்கான சுகாதார தளம்",
      title: "அடிப்படை முதலுதவிக்கான",
      titleHighlight: "ஸ்மார்ட் வழிகாட்டி",
      subtitle: "பொதுவான உடல்நலப் பிரச்சினைகளைப் புரிந்து கொள்ளுங்கள், முதலுதவி கற்றுக்கொள்ளுங்கள், மருத்துவரை எப்போது அணுக வேண்டும் என்பதை அறியுங்கள்.",
      btnExplore: "முதலுதவி பார்க்க",
      btnCheck: "அறிகுறிகளை சரிபார்க்க",
      btnVoice: "குரல் உதவியாளர்",
      btnSos: "அவசர SOS",
      searchPlaceholder: "எந்தவொரு உடல்நலப் பிரச்சினையையும் தேடுங்கள் (எ.கா: தீக்காயம், வெட்டு, காய்ச்சல், சுளுக்கு)...",
      searchFeedback: "பொருந்தும் முடிவுகள்:",
      metric1Title: "8 பிரச்சினைகள்",
      metric1Sub: "விரிவான முதலுதவி",
      metric2Title: "முடிவு மரம்",
      metric2Sub: "ஊடாடும் வழிகாட்டுதல்",
      metric3Title: "ML மாதிரி",
      metric3Sub: "சாத்தியமான பொருத்தம் · நோயறிதல் அல்ல",
      metric4Title: "WHO & NHS",
      metric4Sub: "சான்றளிக்கப்பட்ட மருத்துவ தகவல்"
    },
    voiceSection: {
      badge: "ஹேண்ட்ஸ்-ஃப்ரீ முதலுதவி",
      title: "குரல் வழி முதலுதவி உதவியாளர்",
      subtitle: "கைகளில் காயமா? உங்கள் அறிகுறிகளை பேசவும், படிப்படியான முதலுதவி வழிகாட்டுதலை குரல் வழியே கேட்கவும்.",
      readyText: "பேச மைக்-ஐ அழுத்தவும்",
      listeningText: "கேட்கிறது... உங்கள் அறிகுறிகளை பேசுங்கள்",
      processingText: "உங்கள் குரல் ஆராயப்படுகிறது...",
      speechApiReady: "குரல் அறிதல் தயார்",
      youSaid: "நீங்கள் கூறியது:",
      initialPrompt: "மைக்-ஐ அழுத்தி பேசுங்கள்: 'சூடான நீரில் கை சுட்டுவிட்டது' அல்லது 'மூக்கிலிருந்து ரத்தம் வருவதை தடுப்பது எப்படி?'",
      btnReadAloud: "கேட்க",
      btnPause: "நிறுத்து",
      btnResume: "தொடர்க",
      btnStop: "முடிக்க",
      speedLabel: "வேகம்:",
      trySaying: "அல்லது இவற்றை பேசலாம் / அழுத்தலாம்:",
      fallbackPlaceholder: "அல்லது உங்கள் கேள்வியை தட்டச்சு செய்யவும் (எ.கா: தீக்காயம், வெட்டுக்காயம், காய்ச்சல்)...",
      btnAsk: "கேட்க"
    },
    firstAidSection: {
      badge: "அத்தியாவசிய கல்லூரி சுகாதாரம்",
      title: "முதலுதவி வழிகாட்டி: 8 பொதுவான பிரச்சினைகள்",
      subtitle: "விடுதி மற்றும் கல்லூரி வளாகங்களில் ஏற்படும் சிறு காயங்களுக்கான துல்லியமான முதலுதவி நெறிமுறைகள்.",
      btnExpand: "அனைத்தையும் விரிக்க",
      btnCollapse: "அனைத்தையும் சுருக்க",
      btnPrintAll: "அனைத்தையும் அச்சிடுக",
      symptomsTitle: "பொதுவான அறிகுறிகள்",
      immediateTitle: "உடனடி முதலுதவி படிகள்",
      avoidTitle: "தவிர்க்க வேண்டியவை",
      warningTitle: "எச்சரிக்கை அறிகுறிகள்",
      doctorTitle: "மருத்துவரை எப்போது சந்திக்க வேண்டும்",
      verifiedSources: "சான்றளிக்கப்பட்ட ஆதாரங்கள்:",
      btnShowMore: "மேலும் விபரங்கள்",
      btnShowLess: "குறைவாக காட்டுக",
      btnView: "பார்க்க",
      btnPrint: "அச்சிடுக"
    },
    symptomCheckerSection: {
      badge: "ஊடாடும் முன்கணிப்பு",
      title: "ஊடாடும் அறிகுறி சோதனையாளர்",
      subtitle: "ஆம்/இல்லை என்ற எளிய கேள்விகளுக்கு பதிலளித்து சரியான முதலுதவி ஆலோசனையைப் பெறுங்கள்.",
      step1: "படி 1 / 4: பிரச்சினையை தேர்வு செய்யவும்",
      step2: "படி 2 / 4: தீவிரத்தன்மை மதிப்பீடு",
      step3: "படி 3 / 4: நிலைமை மோசமடைகிறதா",
      step4: "படி 4 / 4: அவசர எச்சரிக்கை சோதனைகள்",
      stepComplete: "வழிகாட்டுதல் நிறைவுற்றது",
      q1Title: "கேள்வி 1: நீங்கள் சந்திக்கும் பிரச்சினை என்ன?",
      q1Sub: "கீழே உள்ளவற்றில் பொருத்தமானதை தேர்வு செய்க:",
      q2Title: "கேள்வி 2: தீவிர அறிகுறிகள் உள்ளதா?",
      q2Sub: "எடுத்துக்காட்டு: தாங்க முடியாத வலி, தொடர் ரத்தப்போக்கு, அதிக காய்ச்சல் > 102.5°F, அல்லது மயக்கம்.",
      q3Title: "கேள்வி 3: நிலைமை மோசமாகிக் கொண்டிருக்கிறதா?",
      q3Sub: "வலி, வீக்கம் அல்லது ரத்தப்போக்கு தொடர்ந்து அதிகரிக்கிறதா?",
      q4Title: "பாதுகாப்பு சோதனை: அவசர எச்சரிக்கைகள்",
      q4Sub: "கீழ்கண்ட தீவிர அறிகுறிகள் ஏதேனும் இருந்தால் தேர்வு செய்க:",
      btnYes: "ஆம் (YES)",
      btnNo: "இல்லை (NO)",
      btnGetGuidance: "வழிகாட்டுதல் பெற",
      btnBack: "பின்செல்க",
      btnStartOver: "மீண்டும் தொடங்க",
      searchProblemsPlaceholder: "பிரச்சினையை தேடவும் (எ.கா: தீக்காயம், வெட்டு, காய்ச்சல்)...",
      decisionStatements: {
        q1: "சிறிய உடல்நலப் பிரச்சினை = ஆம் மற்றும் தீவிர அறிகுறிகள் = இல்லை எனில், அடிப்படை முதலுதவி வழிகாட்டுதலைக் காட்டவும். அவசர எச்சரிக்கை அறிகுறிகள் இருந்தால், உடனடியாக அவசர மருத்துவ உதவியை பரிந்துரைக்கவும்.",
        q2: "தீவிர அறிகுறிகள் = ஆம் எனில் உடனடி மருத்துவ பரிசோதனை பரிந்துரைக்கப்படுகிறது. தீவிர அறிகுறிகள் = இல்லை எனில் நிலைமை தீவிரமடைகிறதா என சரிபார்க்கவும்.",
        q3: "நிலைமை மோசமடைகிறது = ஆம் எனில் 12-24 மணி நேரத்திற்குள் மருத்துவரை அணுகவும். நிலைமை சீராக உள்ளது = இல்லை எனில் வீட்டுப் பராமரிப்பு மற்றும் கண்காணிப்பை தொடரவும்.",
        q4: "உயிருக்கு ஆபத்தான அறிகுறிகள் இருந்தால், இந்தியாவில் உடனடியாக 112-ஐ அழைக்கவும்."
      }
    },
    emergencySection: {
      alertBadge: "அதிதீவிர எச்சரிக்கை",
      alertTitle: "உயிருக்கு ஆபத்தான அவசரநிலையா?",
      alertSub: "தீவிர அவசரநிலையில் தாமதிக்காமல் இந்தியாவில் 112-ஐ அழைக்கவும். 108 ஆம்புலன்ஸ் சேவை இடத்தைப் பொறுத்து மாறலாம்.",
      btnCall112: "112 ஐ அழைக்கவும் (தேசிய SOS)",
      btnCall108: "கிடைக்கும் இடங்களில் 108-ஐ அழைக்கவும்",
      helplineTitle: "இந்தியாவின் அவசர எண்கள்",
      criticalTitle: "உடனடி மருத்துவ கவனிப்பு தேவைப்படும் நிலைகள்"
    },
    hostelKitSection: {
      badge: "விடுதி தயார்நிலை",
      title: "விடுதி முதலுதவி பெட்டி பட்டியல்",
      subtitle: "ஒவ்வொரு மாணவர் அறையிலும் இருக்க வேண்டிய அவசியப் பொருட்கள்.",
      readinessScore: "தயார்நிலை மதிப்பெண்",
      btnReset: "மீட்டமைக்க",
      tip: "முதலுதவி பெட்டியை குளிர்ந்த, உலர்ந்த இடத்தில் வைக்கவும் மற்றும் காலாவதி தேதிகளை தவறாமல் சரிபார்க்கவும்."
    }
  },

  kn: {
    langName: "ಕನ್ನಡ (Kannada)",
    speechLang: "kn-IN",
    nav: {
      home: "ಮುಖಪುಟ",
      voiceAssistant: "ಧ್ವನಿ ಸಹಾಯಕ",
      hospitals: "ನಗರವಾರು ಆಸ್ಪತ್ರೆಗಳು",
      firstAid: "ಪ್ರಥಮ ಚಿಕಿತ್ಸೆ ಗೈಡ್",
      symptomChecker: "ರೋಗಲಕ್ಷಣ ಪರೀಕ್ಷಕ",
      aiClassifier: "AI ವರ್ಗೀಕರಣ",
      emergency: "ತುರ್ತು ಮಾರ್ಗದರ್ಶಿ",
      hostelKit: "ಹಾಸ್ಟೆಲ್ ಕಿಟ್",
      aboutUs: "ನಮ್ಮ ಬಗ್ಗೆ",
      contact: "ಸಂಪರ್ಕಿಸಿ",
      printGuide: "ಮುದ್ರಿಸಿ",
      sosCall: "ತುರ್ತು (112)"
    },
    hero: {
      badge: "ವಿದ್ಯಾರ್ಥಿಗಳು & ಹಾಸ್ಟೆಲ್ ನಿವಾಸಿಗಳ ಆರೋಗ್ಯ ವೇದಿಕೆ",
      title: "ಮೂಲ ಪ್ರಥಮ ಚಿಕಿತ್ಸೆಗೆ",
      titleHighlight: "ಸ್ಮಾರ್ಟ್ ಮಾರ್ಗದರ್ಶಿ",
      subtitle: "ಸಾಮಾನ್ಯ ಆರೋಗ್ಯ ಸಮಸ್ಯೆಗಳನ್ನು ಅರ್ಥಮಾಡಿಕೊಳ್ಳಿ, ಪ್ರಥಮ ಚಿಕಿತ್ಸೆ ಕಲಿಯಿರಿ ಮತ್ತು ವೈದ್ಯರನ್ನು ಯಾವಾಗ ಭೇಟಿ ಮಾಡಬೇಕೆಂದು ತಿಳಿಯಿರಿ.",
      btnExplore: "ಪ್ರಥಮ ಚಿಕಿತ್ಸೆ ನೋಡಿ",
      btnCheck: "ಲಕ್ಷಣಗಳನ್ನು ಪರೀಕ್ಷಿಸಿ",
      btnVoice: "ಧ್ವನಿ ಸಹಾಯಕ",
      btnSos: "ತುರ್ತು SOS",
      searchPlaceholder: "ಆರೋಗ್ಯ ಸಮಸ್ಯೆಯನ್ನು ಹುಡುಕಿ (ಉದಾ: ಸುಟ್ಟ ಗಾಯ, ಗಾಯ, ಜ್ವರ, ಉಳುಕು, ಮೂಗಿನ ರಕ್ತ)...",
      searchFeedback: "ಹೊಂದಾಣಿಕೆಯ ಫಲಿತಾಂಶಗಳು:",
      metric1Title: "8 ಸಮಸ್ಯೆಗಳು",
      metric1Sub: "ಸಮಗ್ರ ಮಾರ್ಗದರ್ಶಿಗಳು",
      metric2Title: "ನಿರ್ಧಾರ ಮರ",
      metric2Sub: "ಸಂವಾದಾತ್ಮಕ ಟ್ರಯಾಜ್",
      metric3Title: "ML ಮಾದರಿ",
      metric3Sub: "ಸಂಭಾವ್ಯ ಹೊಂದಾಣಿಕೆ · ರೋಗನಿರ್ಣಯವಲ್ಲ",
      metric4Title: "WHO & NHS",
      metric4Sub: "ದೃಢೀಕೃತ ವೈದ್ಯಕೀಯ ಮಾಹಿತಿ"
    },
    voiceSection: {
      badge: "ಹ್ಯಾಂಡ್ಸ್-ಫ್ರೀ ಪ್ರಥಮ ಚಿಕಿತ್ಸೆ",
      title: "ಧ್ವನಿ ಆಧಾರಿತ ಪ್ರಥಮ ಚಿಕಿತ್ಸಾ ಸಹಾಯಕ",
      subtitle: "ಕೈಗಳಿಗೆ ಗಾಯವಾಗಿದೆಯೇ? ನಿಮ್ಮ ಲಕ್ಷಣಗಳನ್ನು ಧ್ವನಿಯ ಮೂಲಕ ಹೇಳಿ ಮತ್ತು ಹಂತ-ಹಂತದ ಮಾರ್ಗದರ್ಶನವನ್ನು ಆಲಿಸಿ.",
      readyText: "ಮಾತನಾಡಲು ಮೈಕ್ ಕ್ಲಿಕ್ ಮಾಡಿ",
      listeningText: "ಆಲಿಸಲಾಗುತ್ತಿದೆ... ನಿಮ್ಮ ಸಮಸ್ಯೆಯನ್ನು ಮಾತನಾಡಿ",
      processingText: "ನಿಮ್ಮ ಧ್ವನಿಯನ್ನು ವಿಶ್ಲೇಷಿಸಲಾಗುತ್ತಿದೆ...",
      speechApiReady: "ಧ್ವನಿ ಗುರುತಿಸುವಿಕೆ ಸಿದ್ಧವಾಗಿದೆ",
      youSaid: "ನೀವು ಹೇಳಿದ್ದು:",
      initialPrompt: "ಮೈಕ್ ಒತ್ತಿ ಹೇಳಿ: 'ಬಿಸಿ ನೀರಿನಿಂದ ಕೈ ಸುಟ್ಟಿದೆ' ಅಥವಾ 'ಮೂಗಿನ ರಕ್ತಸ್ರಾವ ನಿಲ್ಲಿಸುವುದು ಹೇಗೆ?'",
      btnReadAloud: "ಓದಿ ಹೇಳು",
      btnPause: "ವಿರಾಮ",
      btnResume: "ಮುಂದುವರಿಸಿ",
      btnStop: "ನಿಲ್ಲಿಸು",
      speedLabel: "ವೇಗ:",
      trySaying: "ಅಥವಾ ಹೀಗೆ ಹೇಳಿ / ಟ್ಯಾಪ್ ಮಾಡಿ:",
      fallbackPlaceholder: "ಅಥವಾ ಇಲ್ಲಿ ಟೈಪ್ ಮಾಡಿ (ಉದಾ: ಕೈ ಸುಟ್ಟಿದೆ, ಮೂಗಿನ ರಕ್ತ, ಉಳುಕು)...",
      btnAsk: "ಕೇಳಿ"
    },
    firstAidSection: {
      badge: "ಕ್ಯಾಂಪಸ್ ಆರೋಗ್ಯ",
      title: "ಪ್ರಥಮ ಚಿಕಿತ್ಸೆ ಗೈಡ್: 8 ಸಾಮಾನ್ಯ ಸಮಸ್ಯೆಗಳು",
      subtitle: "ಹಾಸ್ಟೆಲ್ ಮತ್ತು ಕಾಲೇಜಿನಲ್ಲಿ ಸಂಭವಿಸುವ ಸಣ್ಣಪುಟ್ಟ ಗಾಯಗಳಿಗೆ ಹಂತ-ಹಂತದ ಅಧಿಕೃತ ಸೂಚನೆಗಳು.",
      btnExpand: "ಎಲ್ಲವನ್ನೂ ವಿಸ್ತರಿಸಿ",
      btnCollapse: "ಎಲ್ಲವನ್ನೂ ಕುಗ್ಗಿಸಿ",
      btnPrintAll: "ಎಲ್ಲವನ್ನೂ ಮುದ್ರಿಸಿ",
      symptomsTitle: "ಸಾಮಾನ್ಯ ಲಕ್ಷಣಗಳು",
      immediateTitle: "ತಕ್ಷಣದ ಪ್ರಥಮ ಚಿಕಿತ್ಸಾ ಕ್ರಮಗಳು",
      avoidTitle: "ಮಾಡಬಾರದ ವಿಷಯಗಳು (ಎಚ್ಚರಿಕೆ)",
      warningTitle: "ಅಪಾಯದ ಲಕ್ಷಣಗಳು",
      doctorTitle: "ವೈದ್ಯರನ್ನು ಯಾವಾಗ ಭೇಟಿ ಮಾಡಬೇಕು",
      verifiedSources: "ದೃಢೀಕೃತ ಮೂಲಗಳು:",
      btnShowMore: "ಹೆಚ್ಚಿನ ವಿವರ",
      btnShowLess: "ಕಡಿಮೆ ವಿವರ",
      btnView: "ನೋಡಿ",
      btnPrint: "ಮುದ್ರಿಸಿ"
    },
    symptomCheckerSection: {
      badge: "ಇಂಟರಾಕ್ಟಿವ್ ಟ್ರಯಾಜ್",
      title: "ಇಂಟರಾಕ್ಟಿವ್ ರೋಗಲಕ್ಷಣ ಪರೀಕ್ಷಕ",
      subtitle: "ಹೌದು/ಇಲ್ಲ ಎಂಬ ಸರಳ ಉತ್ತರಗಳೊಂದಿಗೆ ಸೂಕ್ತ ಪ್ರಥಮ ಚಿಕಿತ್ಸಾ ಸಲಹೆ ಪಡೆಯಿರಿ.",
      step1: "ಹಂತ 1 / 4: ಸಮಸ್ಯೆಯನ್ನು ಆರಿಸಿ",
      step2: "ಹಂತ 2 / 4: ತೀವ್ರತೆ ಮೌಲ್ಯಮಾಪನ",
      step3: "ಹಂತ 3 / 4: ಸ್ಥಿತಿ ಉಲ್ಬಣಗೊಳ್ಳುತ್ತಿದೆಯೇ",
      step4: "ಹಂತ 4 / 4: ತುರ್ತು ಅಪಾಯದ ತಪಾಸಣೆ",
      stepComplete: "ಮಾರ್ಗದರ್ಶನ ಪೂರ್ಣಗೊಂಡಿದೆ",
      q1Title: "ಪ್ರಶ್ನೆ 1: ನೀವು ಎದುರಿಸುತ್ತಿರುವ ಆರೋಗ್ಯ ಸಮಸ್ಯೆ ಯಾವುದು?",
      q1Sub: "ಕೆಳಗಿನ ಆಯ್ಕೆಗಳಲ್ಲಿ ಒಂದನ್ನು ಆರಿಸಿ:",
      q2Title: "ಪ್ರಶ್ನೆ 2: ನೀವು ತೀವ್ರವಾದ ಲಕ್ಷಣಗಳನ್ನು ಹೊಂದಿದ್ದೀರಾ?",
      q2Sub: "ಉದಾಹರಣೆ: ಅಸಹನೀಯ ನೋವು, ತೀವ್ರ ರಕ್ತಸ್ರಾವ, ಅಧಿಕ ಜ್ವರ > 102.5°F, ಅಥವಾ ತಲೆತಿರುಗುವಿಕೆ.",
      q3Title: "ಪ್ರಶ್ನೆ 3: ಪರಿಸ್ಥಿತಿ ಇನ್ನಷ್ಟು ಹದಗೆಡುತ್ತಿದೆಯೇ?",
      q3Sub: "ನೋವು, ಊತ ಅಥವಾ ರಕ್ತಸ್ರಾವ ನಿರಂತರವಾಗಿ ಹೆಚ್ಚಾಗುತ್ತಿದೆಯೇ?",
      q4Title: "ಸುರಕ್ಷತಾ ತಪಾಸಣೆ: ತುರ್ತು ಎಚ್ಚರಿಕೆಯ ಚಿಹ್ನೆಗಳು",
      q4Sub: "ಕೆಳಗಿನ ಯಾವುದೇ ತೀವ್ರ ಲಕ್ಷಣಗಳಿದ್ದರೆ ಆಯ್ಕೆಮಾಡಿ:",
      btnYes: "ಹೌದು (YES)",
      btnNo: "ಇಲ್ಲ (NO)",
      btnGetGuidance: "ಸಲಹೆ ಪಡೆಯಿರಿ",
      btnBack: "ಹಿಂದಕ್ಕೆ",
      btnStartOver: "ಮತ್ತೆ ಪ್ರಾರಂಭಿಸಿ",
      searchProblemsPlaceholder: "ಸಮಸ್ಯೆಯನ್ನು ಹುಡುಕಿ (ಉದಾ: ಸುಟ್ಟ ಗಾಯ, ಗಾಯ, ಜ್ವರ, ಉಳುಕು)...",
      decisionStatements: {
        q1: "ಸಣ್ಣ ಆರೋಗ್ಯ ಸಮಸ್ಯೆ = ಹೌದು ಮತ್ತು ತೀವ್ರ ಲಕ್ಷಣಗಳು = ಇಲ್ಲ ಎಂದಾದರೆ ಮೂಲಭೂತ ಪ್ರಥಮ ಚಿಕಿತ್ಸಾ ಮಾರ್ಗದರ್ಶನವನ್ನು ತೋರಿಸಿ. ತುರ್ತು ಎಚ್ಚರಿಕೆಯ ಚಿಹ್ನೆಗಳಿದ್ದರೆ ತಕ್ಷಣ ತುರ್ತು ವೈದ್ಯಕೀಯ ಸಹಾಯವನ್ನು ಶಿಫಾರಸು ಮಾಡಿ.",
        q2: "ತೀವ್ರವಾದ ಲಕ್ಷಣಗಳು = ಹೌದು ಎಂದಾದರೆ ತಕ್ಷಣ ವೈದ್ಯಕೀಯ ಪರೀಕ್ಷೆ ಶಿಫಾರಸು ಮಾಡಲಾಗಿದೆ. ತೀವ್ರ ಲಕ್ಷಣಗಳು = ಇಲ್ಲ ಎಂದಾದರೆ ಸ್ಥಿತಿ ಹದಗೆಡುತ್ತಿದೆಯೇ ಎಂದು ಪರಿಶೀಲಿಸಿ.",
        q3: "ಸ್ಥಿತಿ ಹದಗೆಡುತ್ತಿದೆ = ಹೌದು ಎಂದಾದರೆ 12-24 ಗಂಟೆಗಳಲ್ಲಿ ವೈದ್ಯರನ್ನು ಸಂಪರ್ಕಿಸಿ. ಸ್ಥಿತಿ ಸ್ಥಿರವಾಗಿದೆ = ಇಲ್ಲ ಎಂದಾದರೆ ಮನೆಯ ಆರೈಕೆ ಮತ್ತು ಮೇಲ್ವಿಚಾರಣೆ ಶಿಫಾರಸು ಮಾಡಿ.",
        q4: "ಜೀವಕ್ಕೆ ಅಪಾಯದ ಸೂಚನೆಗಳಿದ್ದರೆ ಭಾರತದಲ್ಲಿ ತಕ್ಷಣ 112ಕ್ಕೆ ಕರೆ ಮಾಡಿ."
      }
    },
    emergencySection: {
      alertBadge: "ತುರ್ತು ಎಚ್ಚರಿಕೆ",
      alertTitle: "ಪ್ರಾಣಾಪಾಯದ ತುರ್ತು ಪರಿಸ್ಥಿತಿಯೇ?",
      alertSub: "ತೀವ್ರ ತುರ್ತು ಪರಿಸ್ಥಿತಿಯಲ್ಲಿ ವಿಳಂಬ ಮಾಡಬೇಡಿ. ಭಾರತದಲ್ಲಿ 112ಕ್ಕೆ ಕರೆ ಮಾಡಿ. 108 ಆಂಬ್ಯುಲೆನ್ಸ್ ಸೇವೆ ಸ್ಥಳದಿಂದ ಸ್ಥಳಕ್ಕೆ ಬದಲಾಗುತ್ತದೆ.",
      btnCall112: "112 ಗೆ ಕರೆ ಮಾಡಿ (ರಾಷ್ಟ್ರೀಯ SOS)",
      btnCall108: "ಲಭ್ಯವಿದ್ದರೆ 108ಕ್ಕೆ ಕರೆ ಮಾಡಿ",
      helplineTitle: "ಭಾರತದ ತುರ್ತು ಸಂಖ್ಯೆಗಳು",
      criticalTitle: "ತಕ್ಷಣದ ತುರ್ತು ಚಿಕಿತ್ಸೆ ಅಗತ್ಯವಿರುವ ಪರಿಸ್ಥಿತಿಗಳು"
    },
    hostelKitSection: {
      badge: "ಹಾಸ್ಟೆಲ್ ಸನ್ನದ್ಧತೆ",
      title: "ಹಾಸ್ಟೆಲ್ ಪ್ರಥಮ ಚಿಕಿತ್ಸಾ ಕಿಟ್ ಪರಿಶೀಲನಾಪಟ್ಟಿ",
      subtitle: "ಪ್ರತಿ ಹಾಸ್ಟೆಲ್ ಕೋಣೆಯಲ್ಲಿ ಇರಬೇಕಾದ ಅಗತ್ಯ ವಸ್ತುಗಳ ಪಟ್ಟಿ.",
      readinessScore: "ನಿಮ್ಮ ಕಿಟ್ ಸ್ಕೋರ್",
      btnReset: "ಮರುಹೊಂದಿಸಿ",
      tip: "ಪ್ರಥಮ ಚಿಕಿತ್ಸಾ ಪೆಟ್ಟಿಗೆಯನ್ನು ತಂಪಾದ, ಒಣ ಸ್ಥಳದಲ್ಲಿ ಇರಿಸಿ ಮತ್ತು ಮುಕ್ತಾಯ ದಿನಾಂಕಗಳನ್ನು ನಿಯಮಿತವಾಗಿ ಪರಿಶೀಲಿಸಿ."
    },
    voiceKeywords: {
      burns: ["ಸುಟ್ಟಿದೆ", "ಸುಟ್ಟ ಗಾಯ", "ಬಿಸಿ ನೀರು", "ಉರಿ"],
      cuts: ["ಗಾಯ", "ರಕ್ತ", "ಕಟ್ ಆಗಿದೆ", "ಪೆಟ್ಟು"],
      nosebleed: ["ಮೂಗಿನ ರಕ್ತ", "ಮೂಗಿನಲ್ಲಿ ರಕ್ತ"],
      fever: ["ಜ್ವರ", "ಶೀತ", "ನಡುಕ"],
      headache: ["ತಲೆನೋವು", "ತಲೆ ನೋವು", "ತಲೆ"],
      sprains: ["ಉಳುಕು", "ಕಾಲು ಉಳುಕಿದೆ", "ಊತ"],
      insectBites: ["ಕೀಟ", "ಸೊಳ್ಳೆ", "ಚೇಳು", "ಕಚ್ಚಿದೆ"],
      diarrhoea: ["ಭೇದಿ", "ಹೊಟ್ಟೆ ನೋವು", "ವಾಂತಿ"],
      emergency: ["ಎದೆ ನೋವು", "ಪ್ರಜ್ಞೆ ತಪ್ಪಿದೆ", "ಉಸಿರಾಟ ತೊಂದರೆ", "ತೀವ್ರ ರಕ್ತಸ್ರಾವ"],
      helpline: ["ತುರ್ತು ಸಂಖ್ಯೆ", "ಸಹಾಯವಾಣಿ", "ಆಂಬ್ಯುಲೆನ್ಸ್ ಸಂಖ್ಯೆ", "112"]
    }
  }
};

const TRANSLATED_PROBLEMS = {
  hi: {
    "minor-burns": {
      title: "मामूली जलन (Minor Burns)",
      category: "थर्मल चोट",
      summary: "गर्म केतली, भाप, प्रेस या गर्म पानी से त्वचा की ऊपरी परत पर होने वाली मामूली जलन।",
      immediate_steps: [
        "जले हुए हिस्से को तुरंत 15 से 20 मिनट तक नल के सामान्य ठंडे बहते पानी के नीचे रखें।",
        "अंगूठी, घड़ी या तंग कपड़े सूजन आने से पहले धीरे से उतार दें।",
        "जली हुई त्वचा को साफ, मुलायम कपड़े या गॉज से धीरे-धीरे थपथपाकर सुखाएं।",
        "जले स्थान को साफ, न चिपकने वाली पट्टी या क्लीन रैप से ढीला ढकें।",
        "सूजन और दर्द कम करने के लिए प्रभावित अंग को दिल के स्तर से थोड़ा ऊपर रखें।"
      ],
      things_to_avoid: [
        "बर्फ या अत्यधिक ठंडा पानी कभी न लगाएं (यह त्वचा के ऊतकों को नुकसान पहुंचाता है)।",
        "टूथपेस्ट, मक्खन, तेल, आटा या हल्दी कभी न लगाएं।",
        "फफोले (ब्लिस्टर्स) को कभी न फोड़ें; यह संक्रमण से सुरक्षा कवच हैं।"
      ],
      warning_signs: [
        "जला हुआ हिस्सा हथेली से बड़ा हो (2-3 इंच से अधिक)",
        "चेहरे, जोड़ों, जननांगों, हाथों या पैरों पर जलन",
        "त्वचा सफेद, काली या मोम जैसी दिख रही हो (गंभीर 3rd डिग्री बर्न)"
      ],
      when_to_visit_doctor: [
        "ठंडा पानी डालने के बाद भी असहनीय दर्द बना रहे।",
        "संक्रमण के लक्षण दिखें जैसे मवाद, तेज लालिमा या बुखार।",
        "जलन किसी रासायनिक पदार्थ या बिजली के झटके से हुई हो।"
      ]
    },
    "cuts-and-wounds": {
      title: "चोट और घाव (Cuts & Wounds)",
      category: "मामूली आघात",
      summary: "कागज, चाकू, कांच या फर्श पर फिसलने से त्वचा पर लगने वाली खरोंच और कटे हुए घाव।",
      immediate_steps: [
        "घाव को छूने से पहले अपने हाथ साबुन और पानी से अच्छी तरह धोएं।",
        "रक्तस्राव रोकने के लिए साफ कपड़े या पट्टी से 3-5 मिनट तक सीधा हल्का दबाव बनाएं।",
        "गंदगी और धूल साफ करने के लिए घाव को 5 मिनट तक साफ पानी से धोएं।",
        "एंटीसेप्टिक क्रीम या पेट्रोलियम जेली की हल्की परत लगाएं।",
        "धूल और कीटाणुओं से बचाने के लिए साफ बैंड-एड या पट्टी लगाएं।"
      ],
      things_to_avoid: [
        "खुले घाव पर मुंह से फूंक न मारें (मुंह के बैक्टीरिया खून में जा सकते हैं)।",
        "घाव पर कच्ची हल्दी, राख या मिट्टी न लगाएं।",
        "घाव में फंसे शीशे या लोहे के नुकीले टुकड़े को खुद न निकालें।"
      ],
      warning_signs: [
        "10 मिनट लगातार दबाने पर भी खून न रुके",
        "घाव काफी गहरा हो और टांके (stitches) लगाने की आवश्यकता हो",
        "जंग लगे लोहे या जानवर के काटने से हुआ घाव (टिटनेस और रैबीज का खतरा)"
      ],
      when_to_visit_doctor: [
        "घाव में टांके लगाने की जरूरत हो (6-8 घंटे के भीतर)।",
        "पिछले 5 वर्षों में टिटनेस का टीका (TT) न लगा हो।",
        "घाव में सूजन, तेज दर्द, मवाद या बुखार होने लगे।"
      ]
    },
    "nosebleeds": {
      title: "नकसीर (Nosebleeds)",
      category: "नाक से रक्तस्राव",
      summary: "हॉस्टल के सूखे एसी, गर्मी या नाक में चोट के कारण नाक से अचानक खून बहना।",
      immediate_steps: [
        "सीधे बैठें और सिर को थोड़ा आगे की ओर झुकाएं (सिर पीछे बिल्कुल न करें)।",
        "अंगूठे और तर्जनी उंगली से नाक के निचले मुलायम हिस्से को मजबूती से दबाएं।",
        "बिना छोड़े लगातार 10 से 15 मिनट तक नाक को दबाकर रखें।",
        "मुंह से शांत और गहरी सांस लें।",
        "नाक की हड्डी और माथे पर ठंडे पानी की पट्टी या बर्फ का पैक रखें।",
        "मुंह में आने वाले खून को थूक दें, इसे निगलने से उल्टी हो सकती है।"
      ],
      things_to_avoid: [
        "सिर कभी भी पीछे की ओर न झुकाएं (खून गले और पेट में जाकर सांस रोक सकता है)।",
        "नाक में गंदा कपड़ा या टिशू पेपर गहराई तक न ठूंसें।",
        "खून रुकने के बाद 12-24 घंटे तक नाक को न रगड़ें और न ही जोर से छींकें।"
      ],
      warning_signs: [
        "15-20 मिनट लगातार दबाने पर भी खून बहना बंद न हो",
        "अत्यधिक तेज बहाव हो और चक्कर आने लगे या चेहरा पीला पड़ जाए",
        "सिर या चेहरे पर गंभीर चोट लगने के बाद नकसीर फूटी हो"
      ],
      when_to_visit_doctor: [
        "दबाव देने के 20 मिनट बाद भी रक्तस्राव जारी रहे।",
        "सप्ताह में कई बार बिना कारण नकसीर आती हो।",
        "खून पतला करने वाली दवाएं (blood thinners) ले रहे हों।"
      ]
    },
    "fever": {
      title: "बुखार (Fever)",
      category: "शरीर का तापमान",
      summary: "वायरल या मौसमी संक्रमण से शरीर का तापमान बढ़ना (>99.5°F या 37.5°C)।",
      immediate_steps: [
        "हवादार और आरामदायक कमरे में बिस्तर पर पूरा आराम करें।",
        "भरपूर तरल पदार्थ पिएं: साफ उबला पानी, नींबू पानी, नारियल पानी या ORS घोल।",
        "हल्के सूती कपड़े पहनें और भारी कंबल ओढ़ने से बचें।",
        "माथे और गर्दन पर सामान्य गुनगुने पानी की गीली पट्टी रखें।",
        "डिजिटल थर्मामीटर से हर 4 घंटे में तापमान मापें और नोट करें।"
      ],
      things_to_avoid: [
        "कंपकंपी होने पर भारी रजाई या स्वेटर न लादें (यह गर्मी को अंदर कैद करता है)।",
        "बर्फ का ठंडा पानी या आइस बाथ कभी न लें।",
        "बिना डॉक्टर के पर्चे के कोई भी बची हुई एंटीबायोटिक गोली न खाएं।"
      ],
      warning_signs: [
        "103°F (39.4°C) से अधिक तेज बुखार जो पट्टी से भी न उतरे",
        "गर्दन में तेज अकड़न, प्रकाश से आंखों में चुभन या अत्यधिक भ्रम",
        "लगातार उल्टियां होना जिससे पानी भी अंदर न रुके"
      ],
      when_to_visit_doctor: [
        "बुखार 48 घंटे (2 दिन) से अधिक समय तक लगातार बना रहे।",
        "पेशाब में तेज जलन या शरीर पर लाल चकत्ते दिखें।",
        "गंभीर डिहाइड्रेशन (मुंह सूखना, चक्कर आना) के लक्षण हों।"
      ]
    },
    "headache": {
      title: "सिरदर्द (Headache)",
      category: "तनाव और डिहाइड्रेशन",
      summary: "स्क्रीन पर लगातार पढ़ने, कम सोने, पानी की कमी या तनाव से होने वाला सिरदर्द।",
      immediate_steps: [
        "तुरंत 1-2 बड़े गिलास साफ पानी पिएं (पानी की कमी सिरदर्द का मुख्य कारण है)।",
        "मोबाइल और लैपटॉप स्क्रीन से तुरंत दूर हटें।",
        "शांत, अंधेरे और हवादार कमरे में 20-30 मिनट आंखें बंद करके आराम करें।",
        "माथे या गर्दन के पीछे ठंडे या हल्के गर्म पानी की पट्टी रखें।",
        "20-20-20 नियम अपनाएं: हर 20 मिनट में 20 फीट दूर 20 सेकंड तक देखें।"
      ],
      things_to_avoid: [
        "ज्यादा कैफीन या एनर्जी ड्रिंक्स न पिएं।",
        "खाना बिल्कुल न छोड़ें (कम शुगर से सिरदर्द बढ़ जाता है)।",
        "अंधेरे कमरे में तेज चमक वाली मोबाइल स्क्रीन न देखें।"
      ],
      warning_signs: [
        "अचानक बिजली की तरह तेज असहनीय दर्द ('थंडरक्लैप' हेडेक)",
        "सिरदर्द के साथ तेज बुखार, गर्दन में अकड़न या उल्टी",
        "चेहरे या शरीर के एक तरफ कमजोरी या बोलने में लड़खड़ाहट"
      ],
      when_to_visit_doctor: [
        "सिरदर्द हर दिन होने लगे और पढ़ाई में बाधा डाले।",
        "आराम और पानी पीने के 24 घंटे बाद भी आराम न मिले।",
        "नींद से सिरदर्द के कारण बार-बार आंख खुल जाए।"
      ]
    },
    "sprains": {
      title: "मोच और खिंचाव (Sprains)",
      category: "मांसपेशी और जोड़",
      summary: "सीढ़ियों से पैर फिसलने या खेलकूद में टखने/कलाई के मुड़ जाने से होने वाली मोच।",
      immediate_steps: [
        "अंतरराष्ट्रीय R.I.C.E. प्रोटोकॉल का पालन करें:",
        "1. REST (आराम): चलना-फिरना बंद करें और जोड़ पर वजन न डालें।",
        "2. ICE (बर्फ): कपड़े में लपेटा हुआ बर्फ का पैक 15-20 मिनट लगाएं।",
        "3. COMPRESSION (दबाव): क्रेप बैंडेज से जोड़ को सहारा देकर हल्के हाथ से लपेटें।",
        "4. ELEVATION (ऊंचाई): पैर को तकिए पर रखकर दिल के स्तर से ऊपर रखें।"
      ],
      things_to_avoid: [
        "शुरुआती 48 घंटे में गर्म पानी की सिकाई, मालिश या दौड़ना सख्त मना है।",
        "सीधी बर्फ नंगी त्वचा पर न लगाएं (यह स्किन बर्न कर सकती है)।",
        "पट्टी को इतना टाइट न बांधें कि उंगलियां नीली या सुन्न पड़ जाएं।"
      ],
      warning_signs: [
        "पैर पर बिल्कुल वजन न दे पाना या चार कदम भी न चल पाना",
        "जोड़ का आकार बिगड़ा हुआ दिखना या हड्डी का बाहर निकलना",
        "पैर की उंगलियों में पूरी तरह सुन्नता या ठंडापन"
      ],
      when_to_visit_doctor: [
        "चलने में पूरी तरह असमर्थ हों (फ्रैक्चर जांचने के लिए एक्स-रे आवश्यक)।",
        "48 घंटे बाद भी सूजन और दर्द में कोई कमी न आए।",
        "जोड़ पूरी तरह अस्थिर महसूस हो।"
      ]
    },
    "insect-bites": {
      title: "कीड़े का काटना (Insect Bites)",
      category: "कीट दंश",
      summary: "मच्छर, चींटी, ततैया, मधुमक्खी या खटमल के काटने से होने वाली खुजली और सूजन।",
      immediate_steps: [
        "मधुमक्खी का डंक दिख रहा हो तो कार्ड के किनारे से हल्के से खुरच कर निकालें।",
        "काटे गए स्थान को साबुन और साफ बहते पानी से अच्छी तरह धोएं।",
        "सूजन और खुजली कम करने के लिए कपड़े में लपेटकर 10-15 मिनट बर्फ लगाएं।",
        "खुजली शांत करने के लिए कैलामाइन लोशन लगाएं।",
        "नाखून छोटे रखें ताकि खरोंचने से घाव में बैक्टीरिया न फैले।"
      ],
      things_to_avoid: [
        "नाखूनों से जोर-जोर से न खरोंचें (इससे बैक्टीरियल इन्फेक्शन हो सकता है)।",
        "डंक को चिमटी से न दबाएं, इससे और जहर अंदर जा सकता है।",
        "ब्लीच, पेट्रोल या बैटरी का पानी कभी न लगाएं।"
      ],
      warning_signs: [
        "गंभीर एलर्जी (एनाफिलेक्सिस): सांस लेने में तकलीफ, होंठ या गले में सूजन",
        "चक्कर आना, बेहोशी या पूरे शरीर पर लाल चकत्ते (पित्ती)",
        "जहरीले बिच्छू या सांप के काटने का संदेह"
      ],
      when_to_visit_doctor: [
        "सांस लेने में जरा भी कठिनाई हो (तुरंत भारत में 112 पर कॉल करें)।",
        "काटने की जगह पर 48 घंटे बाद मवाद, अत्यधिक गर्मी और लाल लकीरें बनने लगें।",
        "मच्छर काटने के कुछ दिनों बाद तेज बुखार और बदन दर्द हो।"
      ]
    },
    "mild-diarrhoea": {
      title: "मामूली दस्त (Mild Diarrhoea)",
      category: "पेट की समस्या",
      summary: "हॉस्टल मेस के खाने या दूषित पानी से होने वाले पतले दस्त (दिन में 2-3 बार)।",
      immediate_steps: [
        "पानी की कमी रोकें: हर बार दस्त के बाद ORS (जीवन रक्षक घोल) का एक गिलास पिएं।",
        "ORS न हो तो घरेलू घोल बनाएं: 1 लीटर पानी में 6 चम्मच चीनी + 1/2 चम्मच नमक।",
        "नारियल पानी, छाछ, उबले चावल का पानी (कांजी) पिएं।",
        "BRAT डाइट लें: केला (Banana), चावल/खिचड़ी (Rice), दही, और सादा टोस्ट।",
        "शौच के बाद और खाना खाने से पहले 20 सेकंड साबुन से हाथ धोएं।"
      ],
      things_to_avoid: [
        "पानी पीना बिल्कुल बंद न करें (इससे डिहाइड्रेशन और किडनी पर जोर पड़ता है)।",
        "मेस का तला-भुना, मसालेदार खाना और बाहर का कटे फल न खाएं।",
        "दूध, कोल्ड ड्रिंक्स और ज्यादा चाय-कॉफ़ी से परहेज करें।"
      ],
      warning_signs: [
        "मल में खून या कालापन दिखना",
        "गंभीर पानी की कमी: धंसी हुई आंखें, 8 घंटे से पेशाब न आना, खड़े होने पर चक्कर आना",
        "लगातार उल्टी होना जिससे ORS का पानी भी पेट में न रुक पाए"
      ],
      when_to_visit_doctor: [
        "दस्त 48 घंटे (2 दिन) से अधिक समय तक लगातार बने रहें।",
        "तेज बुखार (> 102°F) और पेट में असहनीय मरोड़ हो।",
        "मरीज अत्यधिक कमजोर या सुस्त महसूस कर रहा हो।"
      ]
    }
  },

  te: {
    "minor-burns": {
      title: "చిన్నపాటి కాలిన గాయాలు (Minor Burns)",
      category: "కాలిన గాయం",
      summary: "వేడి నీటి కెటిల్, ఇస్త్రీ పెట్టె లేదా వంట పాత్రల వల్ల చర్మం ఎర్రబడటం.",
      immediate_steps: [
        "గాయంపై వెంటనే 15-20 నిమిషాలు చల్లని కుళాయి నీటిని ధారగా పోయండి.",
        "వాపు రాకముందే చేతి ఉంగరాలు, గడియారాలు సున్నితంగా తొలగించండి.",
        "పరిశుభ్రమైన క్లాత్‌తో సున్నితంగా అద్దండి.",
        "శుభ్రమైన నాన్-స్టిక్ బ్యాండేజ్ లేదా క్లింగ్ ఫిల్మ్‌తో వదులుగా కప్పండి.",
        "వాపు తగ్గడానికి గాయమైన భాగాన్ని గుండె కంటే కొద్దిగా ఎత్తులో ఉంచండి."
      ],
      things_to_avoid: [
        "మంచు గడ్డలు (Ice) నేరుగా పెట్టవద్దు (ఇది చర్మ కణాలను దెబ్బతీస్తుంది).",
        "టూత్‌పేస్ట్, నూనె, వెన్న, పసుపు ఎట్టి పరిస్థితుల్లోనూ రాయవద్దు.",
        "బొబ్బలను (Blisters) పగలగొట్టవద్దు; ఇది సహజమైన రక్షణ కవచం."
      ],
      warning_signs: ["గాయం అరచేయి కంటే పెద్దదిగా ఉండటం", "ముఖం, కీళ్ళు, మెడపై గాయాలు", "చర్మం తెల్లగా లేదా నల్లగా మారడం"],
      when_to_visit_doctor: ["విపరీతమైన నొప్పి తగ్గకపోతే", "చీము కారడం లేదా జ్వరం రావడం", "రసాయనాలు లేదా కరెంట్ షాక్ వల్ల కాలితే"]
    },
    "cuts-and-wounds": {
      title: "తెగిన గాయాలు (Cuts & Wounds)",
      category: "గాయాలు",
      summary: "కాగితం, కత్తి, గాజు లేదా పడటం వల్ల చర్మంపై రక్తం కారడం.",
      immediate_steps: [
        "గాయాన్ని తాకే ముందు మీ చేతులను సబ్బుతో శుభ్రంగా కడగాలి.",
        "రక్తం ఆగడానికి శుభ్రమైన గుడ్డతో 3-5 నిమిషాలు నెమ్మదిగా నొక్కి పట్టుకోండి.",
        "దుమ్ము తొలగించడానికి 5 నిమిషాలు మంచి నీటితో కడగండి.",
        "యాంటీసెప్టిక్ క్రీమ్ లేదా పెట్రోలియం జెల్లీని పూయండి.",
        "దుమ్ము చేరకుండా క్లీన్ బ్యాండేజ్ (Band-Aid) వేయండి."
      ],
      things_to_avoid: ["గాయంపై నోటితో ఊదవద్దు", "పసుపు, బూడిద రాయవద్దు", "లోపల ఇరుక్కున్న గాజు ముక్కలను మీరే లాగవద్దు."],
      warning_signs: ["10 నిమిషాలు నొక్కినా రక్తం ఆగకపోతే", "గాయం లోతుగా ఉండి కుట్లు వేయాల్సి వస్తే", "తుప్పు పట్టిన ఇనుము లేదా జంతువు కరిస్తే"],
      when_to_visit_doctor: ["కుట్లు వేయాల్సి వస్తే", "గత 5 ఏళ్లలో టిటానస్ (TT) ఇంజెక్షన్ తీసుకోకపోతే", "తీవ్రమైన వాపు మరియు చీము పడితే"]
    },
    "nosebleeds": {
      title: "ముక్కు నుండి రక్తం (Nosebleeds)",
      category: "ముక్కు రక్తం",
      summary: "హాస్టల్ ఏసీ గాలి, వేడి వాతావరణం వల్ల ముక్కు నుండి రక్తం కారడం.",
      immediate_steps: [
        "నిటారుగా కూర్చుని తలను కొద్దిగా ముందుకు వంచండి (వెనుకకు వంచవద్దు).",
        "ముక్కు క్రింది మెత్తని భాగాన్ని బొటనవేలు మరియు చూపుడు వేలితో గట్టిగా నొక్కండి.",
        "వదలకుండా పూర్తి 10 నుండి 15 నిమిషాలు అలాగే పట్టుకోండి.",
        "నోటి ద్వారా ప్రశాంతంగా ఊపిరి తీసుకోండి.",
        "ముక్కు పైభాగంలో చల్లటి నీటి గుడ్డ లేదా ఐస్ ప్యాక్ ఉంచండి.",
        "నోట్లోకి వచ్చే రక్తాన్ని ఉమ్మివేయండి, మింగవద్దు."
      ],
      things_to_avoid: ["తలను ఎప్పుడూ వెనుకకు వంచవద్దు", "ముక్కు లోపల టిష్యూలు లేదా దూది గట్టిగా కుక్కవద్దు", "రక్తం ఆగిన తర్వాత 12 గంటల వరకు ముక్కు చీదవద్దు."],
      warning_signs: ["15-20 నిమిషాలు నొక్కినా రక్తం ఆగకపోవడం", "విపరీతమైన రక్తం పోయి కళ్ళు తిరగడం", "తలకి బలమైన దెబ్బ తగిలిన తర్వాత రక్తం వస్తే"],
      when_to_visit_doctor: ["20 నిమిషాలైనా రక్తం ఆగకపోతే", "వారంలో పలుమార్లు ముక్కు రక్తం వస్తుంటే", "రక్తం పల్చబడే మందులు వాడుతుంటే"]
    },
    "fever": {
      title: "జ్వరం (Fever)",
      category: "శరీర ఉష్ణోగ్రత",
      summary: "శరీర ఉష్ణోగ్రత పెరగడం (>99.5°F లేదా 37.5°C), చలి మరియు ఒళ్ళు నొప్పులు.",
      immediate_steps: [
        "గాలి వెలుతురు ఉన్న గదిలో విశ్రాంతి తీసుకోండి.",
        "ద్రవపదార్థాలు పుష్కలంగా తాగండి: కాచి చల్లార్చిన నీరు, నిమ్మరసం, కొబ్బరి నీరు లేదా ORS.",
        "తేలికపాటి నూలు బట్టలు ధరించండి, భారీ దుప్పట్లు కప్పుకోవద్దు.",
        "నుదుటిపై గోరువెచ్చని నీటితో తడిపిన గుడ్డను ఉంచండి.",
        "థర్మామీటర్‌తో ప్రతి 4 గంటలకు ఒకసారి జ్వరాన్ని కొలవండి."
      ],
      things_to_avoid: ["వణుకు వచ్చినప్పుడు భారీ దుప్పట్లు కప్పవద్దు", "ఐస్ వాటర్ లేదా చన్నీటి స్నానం చేయవద్దు", "డాక్టర్ సలహా లేకుండా యాంటీబయాటిక్స్ వేసుకోవద్దు."],
      warning_signs: ["103°F కన్నా ఎక్కువ జ్వరం ఉండి తగ్గకపోవడం", "మెడ పట్టేయడం మరియు కాంతిని చూడలేకపోవడం", "నిరంతర వాంతులు మరియు మగత"],
      when_to_visit_doctor: ["జ్వరం 48 గంటలకు మించి తగ్గకపోతే", "మూత్రంలో మంట లేదా శరీరంపై దద్దుర్లు వస్తే", "తీవ్రమైన డీహైడ్రేషన్ లక్షణాలు ఉంటే"]
    },
    "headache": {
      title: "తలనొప్పి (Headache)",
      category: "ఒత్తిడి మరియు అలసట",
      summary: "ఎక్కువసేపు స్క్రీన్ చూడటం, నిద్రలేమి లేదా నీరు సరిగ్గా తాగకపోవడం వల్ల వచ్చే తలనొప్పి.",
      immediate_steps: [
        "వెంటనే 1-2 గ్లాసుల మంచినీరు తాగండి (డీహైడ్రేషన్ ప్రధాన కారణం).",
        "మొబైల్ మరియు లాప్‌టాప్ స్క్రీన్ల నుండి దూరంగా ఉండండి.",
        "చీకటిగా, ప్రశాంతంగా ఉన్న గదిలో 20-30 నిమిషాలు కళ్ళు మూసుకుని పడుకోండి.",
        "నుదుటిపై లేదా మెడ వెనుక చల్లటి తడి గుడ్డను ఉంచండి.",
        "20-20-20 నియమం పాటించండి: ప్రతి 20 నిమిషాలకు 20 అడుగుల దూరంలో ఉన్న వస్తువును 20 సెకన్లు చూడండి."
      ],
      things_to_avoid: ["ఎక్కువ కాఫీ లేదా ఎనర్జీ డ్రింక్స్ తాగవద్దు", "భోజనం మానేయవద్దు", "చీకటి గదిలో ప్రకాశవంతమైన ఫోన్ స్క్రీన్ చూడవద్దు."],
      warning_signs: ["క్షణాల్లో వచ్చే భరించలేని పిడుగులాంటి తలనొప్పి", "జ్వరం, మెడ పట్టేయడం మరియు వాంతులు", "శరీరం ఒకవైపు బలహీనత లేదా మాట తడబడటం"],
      when_to_visit_doctor: ["తలనొప్పి రోజువారీ సమస్యగా మారితే", "విశ్రాంతి తీసుకున్నా 24 గంటల్లో తగ్గకపోతే", "నిద్రలో నుండి తలనొప్పితో మెలకువ వస్తే"]
    },
    "sprains": {
      title: "బెణుకులు (Sprains)",
      category: "కీళ్ల బెణుకు",
      summary: "హాస్టల్ మెట్లపై లేదా ఆటలలో చీలమండల లేదా మణికట్టు బెణకడం.",
      immediate_steps: [
        "R.I.C.E. సూత్రాన్ని పాటించండి:",
        "1. REST: కాలుపై బరువు వేయకుండా విశ్రాంతి ఇవ్వండి.",
        "2. ICE: గుడ్డలో చుట్టిన ఐస్ ప్యాక్‌ను 15-20 నిమిషాలు ఉంచండి.",
        "3. COMPRESSION: క్రేప్ బ్యాండేజ్‌తో కీలుకు సపోర్ట్ ఇవ్వండి.",
        "4. ELEVATION: కాలును దిండుపై ఉంచి గుండె ఎత్తు కంటే పైన ఉంచండి."
      ],
      things_to_avoid: ["మొదటి 48 గంటల్లో వేడి నీళ్ల కాపడం లేదా నూనెతో గట్టిగా మర్దన చేయవద్దు", "ఐస్ ముక్కను నేరుగా చర్మంపై పెట్టవద్దు", "బ్యాండేజ్ మరీ గట్టిగా చుట్టవద్దు."],
      warning_signs: ["కాలుపై అస్సలు నిలబడలేకపోవడం లేదా నాలుగు అడుగులు వేయలేకపోవడం", "ఎముక వంకరగా కనిపించడం", "కాలి వేళ్లు చల్లగా లేదా స్పర్శ లేకుండా పోవడం"],
      when_to_visit_doctor: ["నడవలేకపోతే (ఎముక విరిగిందేమో చూడటానికి ఎక్స్-రే అవసరం)", "48 గంటలైనా వాపు తగ్గకపోతే", "కీలు స్థిరంగా లేనట్లు అనిపిస్తే"]
    },
    "insect-bites": {
      title: "కీటకాలు కుట్టడం (Insect Bites)",
      category: "కీటక కాటు",
      summary: "దోమలు, చీమలు, తేనెటీగలు లేదా బెడ్‌బగ్స్ కుట్టడం వల్ల దురద మరియు వాపు.",
      immediate_steps: [
        "తేనెటీగ ముల్లు ఉంటే కార్డు అంచుతో సున్నితంగా గీకి తీయండి.",
        "సబ్బు మరియు మంచి నీటితో కడగండి.",
        "వాపు తగ్గడానికి గుడ్డలో చుట్టిన ఐస్ ముక్కను 10-15 నిమిషాలు ఉంచండి.",
        "దురద తగ్గడానికి కాలమైన్ లోషన్ రాయండి.",
        "గోళ్లతో గట్టిగా గిల్లవద్దు."
      ],
      things_to_avoid: ["గోళ్లతో గట్టిగా గోకవద్దు (ఇన్ఫెక్షన్ అవుతుంది)", "ట్వీజర్లతో తేనెటీగ ముల్లును నొక్కవద్దు", "బ్లీచ్, పెట్రోల్ రాయవద్దు."],
      warning_signs: ["తీవ్ర అలర్జీ: శ్వాస తీసుకోవడంలో ఇబ్బంది, పెదవులు లేదా గొంతు వాపు", "కళ్ళు తిరగడం, స్పృహ కోల్పోవడం", "తేలు లేదా విషపూరిత పాము కాటు అనుమానం"],
      when_to_visit_doctor: ["శ్వాస తీసుకోవడంలో కొద్దిగా ఇబ్బంది ఉన్నా (వెంటనే 112 కి కాల్ చేయండి)", "48 గంటల తర్వాత చీము లేదా ఎర్రటి చారలు కనిపిస్తే", "దోమ కాటు తర్వాత తీవ్ర జ్వరం వస్తే"]
    },
    "mild-diarrhoea": {
      title: "తేలికపాటి విరేచనాలు (Mild Diarrhoea)",
      category: "జీర్ణకోశ సమస్య",
      summary: "హాస్టల్ మెస్ భోజనం లేదా కలుషిత నీటి వల్ల రోజుకు 2-3 సార్లు విరేచనాలు కావడం.",
      immediate_steps: [
        "డీహైడ్రేషన్ నివారించండి: ప్రతి విరేచనం తర్వాత ఒక గ్లాస్ ORS ద్రావణం తాగండి.",
        "ORS లేకపోతే: 1 లీటర్ నీటిలో 6 చెంచాల చక్కెర + 1/2 చెంచా ఉప్పు కలపండి.",
        "కొబ్బరి నీళ్ళు, పల్చటి మజ్జిగ, గంజి నీళ్ళు తాగండి.",
        "BRAT ఆహారం తీసుకోండి: అరటిపండు, పెరుగన్నం/కిచిడీ, బ్రెడ్ టోస్ట్.",
        "చేతులను 20 సెకన్ల పాటు సబ్బుతో శుభ్రంగా కడుక్కోండి."
      ],
      things_to_avoid: ["నీరు తాగడం ఆపవద్దు", "మెస్ లోని వేపుళ్ళు, కారపు పదార్థాలు తినవద్దు", "పాలు, శీతల పానీయాలు, కాఫీ తాగవద్దు."],
      warning_signs: ["మలంలో రక్తం కనిపించడం", "తీవ్రమైన డీహైడ్రేషన్: లోతుకుపోయిన కళ్ళు, 8 గంటలుగా మూత్రం రాకపోవడం", "నిరంతర వాంతులు"],
      when_to_visit_doctor: ["విరేచనాలు 48 గంటలకు మించి ఆగకపోతే", "తీవ్రమైన జ్వరం మరియు కడుపు నొప్పి ఉంటే", "రోగి చాలా నీరసంగా మారితే"]
    }
  },
  ta: {
    "minor-burns": {
      title: "தீக்காயம் (Minor Burns)",
      category: "வெப்ப காயம்",
      summary: "சூடான பாத்திரம், சுடுநீர் அல்லது தேநீர் சிந்தியதால் தோலின் மேல் அடுக்கில் ஏற்படும் தீக்காயம்.",
      immediate_steps: [
        "எரிந்த பகுதியை உடனடியாக 15 முதல் 20 நிமிடங்கள் குளிர்ந்த குழாய் நீரில் காட்டவும்.",
        "வீக்கம் ஏற்படும் முன் மோதிரம், வளையல் போன்றவற்றை மெதுவாக கழற்றவும்.",
        "சுத்தமான துணியால் மென்மையாக துடைத்து, ஒட்டாத சுத்தமான துணியால் தளர்வாக மூடவும்.",
        "கை அல்லது காலை இதய மட்டத்திற்கு மேல் உயர்த்தி வைக்கவும்."
      ],
      things_to_avoid: ["பனிக்கட்டியை நேரடியாக வைக்க வேண்டாம்", "பற்பசை, எண்ணெய், வெண்ணெய், மஞ்சள் தூள் வைக்க வேண்டாம்", "கொப்புளங்களை உடைக்க வேண்டாம்."],
      warning_signs: ["காயம் உள்ளங்கையை விட பெரியதாக இருப்பது", "முகம், மூட்டுகள் அல்லது பிறப்புறுப்புகளில் காயம்", "தோல் கறுத்து அல்லது வெள்ளையாக மாறுவது"],
      when_to_visit_doctor: ["குளிர்ந்த நீரில் வைத்த பின்னரும் தாங்க முடியாத வலி நீடித்தால்", "சீழ் அல்லது காய்ச்சல் போன்ற தொற்று அறிகுறிகள் தோன்றினால்", "ரசாயனங்கள் அல்லது மின்சாரத்தால் ஏற்பட்ட காயம்"]
    },
    "cuts-and-wounds": {
      title: "வெட்டுக்காயங்கள் (Cuts & Wounds)",
      category: "சிறு காயம்",
      summary: "காகிதம், கத்தி, கண்ணாடி அல்லது கீழே விழுந்ததால் தோலில் ஏற்படும் வெட்டு மற்றும் சிராய்ப்புகள்.",
      immediate_steps: [
        "காயத்தைத் தொடுவதற்கு முன் உங்கள் கைகளை சோப்பினால் கழுவவும்.",
        "சுத்தமான துணியால் 3-5 நிமிடங்கள் அழுத்திப் பிடித்து ரத்தப்போக்கை நிறுத்தவும்.",
        "குழாய் நீரில் 5 நிமிடங்கள் கழுவி தூசிகளை அகற்றவும்.",
        "ஆன்டிசெப்டிக் கிரீம் தடவி சுத்தமான பேண்ட்-எய்ட் ஒட்டவும்."
      ],
      things_to_avoid: ["காயத்தில் வாய் வைத்து ஊத வேண்டாம்", "மஞ்சள், சாம்பல் அல்லது மண் போட வேண்டாம்", "கண்ணாடி அல்லது துருப்பிடித்த ஆணியை தானாக பிடுங்க வேண்டாம்."],
      warning_signs: ["10 நிமிடங்கள் அழுத்தியும் ரத்தம் நிற்காவிட்டால்", "காயம் ஆழமாக இருந்து தையல் தேவைப்பட்டால்", "துருப்பிடித்த இரும்பினால் ஏற்பட்ட காயம் (டெட்டனஸ் ஆபத்து)"],
      when_to_visit_doctor: ["தையல் போட வேண்டிய ஆழமான காயம்", "கடைசி டெட்டனஸ் ஊசி போட்டு 5 வருடங்களுக்கு மேலாகியிருந்தால்", "சிவத்தல், வீக்கம் அல்லது சீழ் வடிந்தால்"]
    },
    "nosebleeds": {
      title: "மூக்கில் ரத்தப்போக்கு (Nosebleeds)",
      category: "சுவாச மண்டலம்",
      summary: "வறண்ட காற்று, அதிக வெப்பம் அல்லது மூக்கை குடைவதால் மூக்கிலிருந்து ரத்தம் வருவது.",
      immediate_steps: [
        "நேராக அமர்ந்து தலையை சற்று முன்னோக்கி சாய்க்கவும் (தலையை பின்னால் சாய்க்க வேண்டாம்).",
        "மூக்கின் மென்மையான பகுதியை பெருவிரல் மற்றும் ஆள்காட்டி விரலால் 10-15 நிமிடங்கள் தொடர்ந்து அழுத்தவும்.",
        "வாய் வழியாக சுவாசிக்கவும்.",
        "மூக்கு மற்றும் நெற்றியில் ஐஸ் ஒத்தடம் வைக்கவும்."
      ],
      things_to_avoid: ["தலையை பின்னால் சாய்க்க வேண்டாம் (ரத்தம் தொண்டைக்குள் செல்லும்)", "ரத்தம் நின்றவுடன் மூக்கை பலமாக சிந்த வேண்டாம்", "பஞ்சு அல்லது துணியை மூக்கினுள் ஆழமாக திணிக்க வேண்டாம்."],
      warning_signs: ["20 நிமிடங்களுக்கு மேலாக ரத்தம் நிற்காவிட்டால்", "தலையில் பலத்த அடிபட்ட பிறகு ரத்தம் வந்தால்", "சுவாசிப்பதில் சிரமம் ஏற்பட்டால்"],
      when_to_visit_doctor: ["20 நிமிட அழுத்தத்திற்குப் பிறகும் ரத்தப்போக்கு தொடர்ந்தால்", "அடிக்கடி ரத்தப்போக்கு ஏற்பட்டால்", "மயக்கம் அல்லது சோர்வு ஏற்பட்டால்"]
    },
    "fever": {
      title: "காய்ச்சல் (Fever)",
      category: "உடல் வெப்பநிலை",
      summary: "பருவநிலை மாற்றம், சளி அல்லது வைரஸ் தொற்று காரணமாக உடல் வெப்பநிலை 100°F க்கு மேல் உயருவது.",
      immediate_steps: [
        "நன்றாக ஓய்வெடுக்கவும்.",
        "நிறைய தண்ணீர், எலுமிச்சை சாறு, இளநீர் அல்லது ORS கரைசல் குடிக்கவும்.",
        "லேசான பருத்தி ஆடைகளை அணியவும்; தடிமனான போர்வைகளைத் தவிர்க்கவும்.",
        "நெற்றியில் சாதாரண நீரில் நனைத்த துணிப் பட்டியை வைக்கவும்.",
        "ஒவ்வொரு 4 மணி நேரத்திற்கும் வெப்பநிலையை அளந்து குறித்து வைக்கவும்."
      ],
      things_to_avoid: ["நடுக்கம் எடுக்கும்போது தடிமனான போர்வைகளை மூட வேண்டாம்", "ஐஸ் தண்ணீரில் குளிக்க வேண்டாம்", "மருத்துவரின் ஆலோசனை இன்றி பழைய ஆன்டிபயாடிக் மாத்திரைகளை சாப்பிட வேண்டாம்."],
      warning_signs: ["103°F க்கும் அதிகமான கடுமையான காய்ச்சல்", "கழுத்து விறைப்பு, கடுமையான தலைவலி அல்லது குழப்பம்", "தொடர் வாந்தி மற்றும் நீர்ச்சத்து குறைபாடு"],
      when_to_visit_doctor: ["காய்ச்சல் 48 மணி நேரத்திற்கு மேல் நீடித்தால்", "தோலில் தடிப்புகள் அல்லது சிறுநீர் கழிக்கும்போது எரிச்சல் இருந்தால்", "மயக்கம் அல்லது அதீத சோர்வு இருந்தால்"]
    },
    "headache": {
      title: "தலைவலி (Headache)",
      category: "மன அழுத்தம் & சோர்வு",
      summary: "அதிக நேரம் கணினி பார்ப்பது, தூக்கமின்மை அல்லது நீர்ச்சத்து குறைவினால் ஏற்படும் தலைவலி.",
      immediate_steps: [
        "உடனடியாக 2 டம்ளர் தண்ணீர் குடிக்கவும் (நீர்ச்சத்து குறைபாடு முக்கிய காரணம்).",
        "மொபைல் மற்றும் லேப்டாப் திரையிலிருந்து விலகவும்.",
        "அமைதியான, இருண்ட அறையில் 20-30 நிமிடங்கள் கண்களை மூடி ஓய்வெடுக்கவும்.",
        "நெற்றியில் அல்லது கழுத்தின் பின்புறம் குளிர்ந்த ஈரத்துணியை வைக்கவும்.",
        "20-20-20 விதியை பின்பற்றவும்: ஒவ்வொரு 20 நிமிடங்களுக்கும் 20 அடி தூரத்தை 20 வினாடிகள் பார்க்கவும்."
      ],
      things_to_avoid: ["அதிக காபி அல்லது எனர்ஜி பானங்கள் குடிக்க வேண்டாம்", "உணவைத் தவிர்க்க வேண்டாம்", "இருட்டு அறையில் அதிக வெளிச்சமுள்ள போனை பார்க்க வேண்டாம்."],
      warning_signs: ["திடீரென மின்னல் போல் தாக்கும் மிகக் கடுமையான தலைவலி", "காய்ச்சல், கழுத்து விறைப்பு மற்றும் வாந்தி", "உடலின் ஒரு பக்கம் பலவீனம் அல்லது தெளிவற்ற பேச்சு"],
      when_to_visit_doctor: ["தலைவலி தினசரி பிரச்சினையாக மாறினால்", "ஓய்வு எடுத்தும் 24 மணி நேரத்தில் குறையவில்லை என்றால்", "தூக்கத்திலிருந்து தலைவலியால் விழிப்பு வந்தால்"]
    },
    "sprains": {
      title: "சுளுக்கு (Sprains)",
      category: "மூட்டு சுளுக்கு",
      summary: "மாடிப்படிகளில் தடுமாறுவது அல்லது விளையாட்டுகளின் போது கணுக்கால் அல்லது மணிக்கட்டில் ஏற்படும் சுளுக்கு.",
      immediate_steps: [
        "R.I.C.E. முறையைப் பின்பற்றவும்:",
        "1. REST: காலில் சுமை வைக்காமல் ஓய்வு கொடுக்கவும்.",
        "2. ICE: துணியில் சுற்றிய ஐஸ் பையை 15-20 நிமிடங்கள் வைக்கவும்.",
        "3. COMPRESSION: எலாஸ்டிக் பேண்டேஜ் மூலம் தாங்கிக் கட்டவும்.",
        "4. ELEVATION: காலை தலையணை மேல் உயர்த்தி வைக்கவும்."
      ],
      things_to_avoid: ["முதல் 48 மணி நேரத்தில் சூடான ஒத்தடம் அல்லது மசாஜ் செய்ய வேண்டாம்", "ஐஸை நேரடியாக தோலில் வைக்க வேண்டாம்", "பேண்டேஜை மிகவும் இறுக்கமாக கட்ட வேண்டாம்."],
      warning_signs: ["காலில் கால் வைத்து நிற்கவோ 4 அடிகள் கூட எடுத்து வைக்கவோ முடியாவிட்டால்", "எலும்பு வளைந்து காணப்பட்டால்", "கால் விரல்கள் உணர்ச்சியற்றுப் போனால்"],
      when_to_visit_doctor: ["நடக்க முடியாவிட்டால் (எக்ஸ்-ரே எடுக்க வேண்டும்)", "48 மணி நேரமாகியும் வீக்கம் குறையவில்லை என்றால்", "மூட்டு தளர்வாக உணர்ந்தால்"]
    },
    "insect-bites": {
      title: "பூச்சிக் கடி (Insect Bites)",
      category: "பூச்சி தாக்கம்",
      summary: "கொசு, எறும்பு, தேனீ அல்லது பூச்சிகள் கடித்ததால் ஏற்படும் அரிப்பு மற்றும் வீக்கம்.",
      immediate_steps: [
        "தேனீயின் கொடுக்கு இருந்தால் அட்டை கொண்டு மெதுவாக கீறி அகற்றவும்.",
        "சோப்பு மற்றும் நீரினால் கழுவவும்.",
        "வீக்கத்தைக் குறைக்க ஐஸ் ஒத்தடம் 10-15 நிமிடங்கள் வைக்கவும்.",
        "அரிப்பைக் குறைக்க காலமைன் லோஷன் தடவவும்."
      ],
      things_to_avoid: ["கடித்த இடத்தை நகங்களால் கீற வேண்டாம்", "இடுக்கிகளை வைத்து கொடுக்கை அழுத்த வேண்டாம்", "ப்ளீச் அல்லது கெமிக்கல் வைக்க வேண்டாம்."],
      warning_signs: ["கடுமையான அலர்ஜி: சுவாசிப்பதில் சிரமம், உதடு அல்லது தொண்டை வீக்கம்", "மயக்கம் அல்லது தலைச்சுற்றல்", "தேள் அல்லது விஷப் பூச்சி கடி சந்தேகம்"],
      when_to_visit_doctor: ["சுவாசிப்பதில் ஏதேனும் சிரமம் இருந்தால் (உடனடியாக 112 ஐ அழைக்கவும்)", "48 மணி நேரத்திற்குப் பிறகு சீழ் அல்லது சிவத்தல் அதிகரித்தால்", "கடிக்குப் பிறகு அதிக காய்ச்சல் வந்தால்"]
    },
    "mild-diarrhoea": {
      title: "வயிற்றுப்போக்கு (Mild Diarrhoea)",
      category: "செரிமான பிரச்சினை",
      summary: "விடுதி உணவு அல்லது அசுத்தமான நீரினால் ஒரு நாளில் 2-3 முறை வயிற்றுப்போக்கு ஏற்படுவது.",
      immediate_steps: [
        "நீர்ச்சத்து குறைபாட்டைத் தடுக்க: ஒவ்வொரு முறை கழிந்த பின்னரும் ஒரு டம்ளர் ORS கரைசல் குடிக்கவும்.",
        "ORS இல்லையெனில்: 1 லிட்டர் நீரில் 6 ஸ்பூன் சர்க்கரை + 1/2 ஸ்பூன் உப்பு கலந்து குடிக்கவும்.",
        "இளநீர், மோர் மற்றும் கஞ்சி குடிக்கவும்.",
        "BRAT உணவு: வாழைப்பழம், தயிர் சாதம், பிரெட் டோஸ்ட் சாப்பிடவும்.",
        "கைகளை சோப்பினால் 20 வினாடிகள் நன்கு கழுவவும்."
      ],
      things_to_avoid: ["தண்ணீர் குடிப்பதை நிறுத்த வேண்டாம்", "எண்ணெய் மற்றும் காரமான உணவுகளைத் தவிர்க்கவும்", "பால் மற்றும் குளிர்பானங்களைத் தவிர்க்கவும்."],
      warning_signs: ["மலத்தில் ரத்தம் வெளியேறுவது", "கடுமையான நீர்ச்சத்து குறைவு: கண்கள் குழிவிழுதல், 8 மணி நேரமாக சிறுநீர் வராதிருத்தல்", "தொடர் வாந்தி"],
      when_to_visit_doctor: ["வயிற்றுப்போக்கு 48 மணி நேரத்திற்கு மேல் தொடர்ந்தால்", "கடுமையான காய்ச்சல் மற்றும் வயிற்று வலி இருந்தால்", "நோயாளி மிகவும் பலவீனமாக மாறினால்"]
    }
  },
  kn: {
    "minor-burns": {
      title: "ಸುಟ್ಟ ಗಾಯ (Minor Burns)",
      category: "ಉಷ್ಣ ಗಾಯ",
      summary: "ಬಿಸಿ ನೀರು, ಚಹಾ, ಹಬೆ ಅಥವಾ ಬಿಸಿ ಪಾತ್ರೆಯಿಂದ ಚರ್ಮದ ಮೇಲ್ಭಾಗದಲ್ಲಿ ಉಂಟಾಗುವ ಸಣ್ಣಪುಟ್ಟ ಸುಟ್ಟ ಗಾಯ.",
      immediate_steps: [
        "ಸುಟ್ಟ ಜಾಗವನ್ನು ತಕ್ಷಣವೇ 15 ರಿಂದ 20 ನಿಮಿಷಗಳ ಕಾಲ ನಲ್ಲಿಯ ತಣ್ಣೀರಿನ ಕೆಳಗೆ ಹಿಡಿಯಿರಿ.",
        "ಊತ ಬರುವ ಮುನ್ನ ಉಂಗುರ ಅಥವಾ ಬಳೆಗಳನ್ನು ನಿಧಾನವಾಗಿ ತೆಗೆಯಿರಿ.",
        "ಸ್ವಚ್ಛವಾದ ಒಣ ಬಟ್ಟೆಯಿಂದ ಮೃದುವಾಗಿ ಒರೆಸಿ, ಅಂಟದ ಬ್ಯಾಂಡೇಜ್‌ನಿಂದ ಮುಚ್ಚಿ.",
        "ಊತ ಕಡಿಮೆ ಮಾಡಲು ಕೈ ಅಥವಾ ಕಾಲನ್ನು ಎದೆಯ ಮಟ್ಟಕ್ಕಿಂತ ಮೇಲಕ್ಕೆ ಇರಿಸಿ."
      ],
      things_to_avoid: ["ನೇರವಾಗಿ ಐಸ್ ಇಡಬೇಡಿ", "ಟೂತ್‌ಪೇಸ್ಟ್, ಬೆಣ್ಣೆ, ಎಣ್ಣೆ, ಅರಿಶಿನ ಹಚ್ಚಬೇಡಿ", "ಗುಳ್ಳೆಗಳನ್ನು ಒಡೆಯಬೇಡಿ."],
      warning_signs: ["ಗಾಯವು ಅಂಗೈಗಿಂತ ದೊಡ್ಡದಾಗಿದ್ದರೆ", "ಮುಖ, ಕುತ್ತಿಗೆ ಅಥವಾ ಕೀಲುಗಳ ಮೇಲಿನ ಗಾಯ", "ಚರ್ಮವು ಕಪ್ಪಾಗಿ ಅಥವಾ ಬಿಳಿಯಾಗಿ ಕಾಣಿಸಿದರೆ"],
      when_to_visit_doctor: ["ತಣ್ಣೀರು ಹಾಕಿದ ನಂತರವೂ ಅಸಹನೀಯ ನೋವಿದ್ದರೆ", "ಸೋಂಕಿನ ಲಕ್ಷಣಗಳಾದ ಕೀವು ಅಥವಾ ಜ್ವರ ಕಾಣಿಸಿಕೊಂಡರೆ", "ರಾಸಾಯನಿಕ ಅಥವಾ ವಿದ್ಯುತ್‌ನಿಂದ ಸುಟ್ಟಿದ್ದರೆ"]
    },
    "cuts-and-wounds": {
      title: "ಗಾಯಗಳು ಮತ್ತು ಪರಚುಗಳು (Cuts & Wounds)",
      category: "ಸಣ್ಣಪುಟ್ಟ ಗಾಯ",
      summary: "ಕಾಗದ, ಚಾಕು, ಗಾಜು ಅಥವಾ ಬಿದ್ದು ಆಗುವ ಸಣ್ಣ ಗಾಯಗಳು ಮತ್ತು ಪರಚುಗಳು.",
      immediate_steps: [
        "ಗಾಯವನ್ನು ಮುಟ್ಟುವ ಮೊದಲು ನಿಮ್ಮ ಕೈಗಳನ್ನು ಸೋಪಿನಿಂದ ಚೆನ್ನಾಗಿ ತೊಳೆಯಿರಿ.",
        "ಸ್ವಚ್ಛವಾದ ಬಟ್ಟೆಯಿಂದ 3-5 ನಿಮಿಷಗಳ ಕಾಲ ಒತ್ತಿ ಹಿಡಿದು ರಕ್ತಸ್ರಾವ ನಿಲ್ಲಿಸಿ.",
        "ನಲ್ಲಿಯ ತಣ್ಣೀರಿನಿಂದ 5 ನಿಮಿಷಗಳ ಕಾಲ ತೊಳೆಯಿರಿ.",
        "ಆಂಟಿಸೆಪ್ಟಿಕ್ ಕ್ರೀಮ್ ಹಚ್ಚಿ ಸ್ವಚ್ಛವಾದ ಬ್ಯಾಂಡೇಜ್ ಹಾಕಿ."
      ],
      things_to_avoid: ["ಗಾಯದ ಮೇಲೆ ಬಾಯಿಯಿಂದ ಊದಬೇಡಿ", "ಅರಿಶಿನ, ಬೂದಿ ಅಥವಾ ಮಣ್ಣು ಹಾಕಬೇಡಿ", "ಗಾಜಿನ ಚೂರನ್ನು ತಾವೇ ತೆಗೆಯಲು ಪ್ರಯತ್ನಿಸಬೇಡಿ."],
      warning_signs: ["10 ನಿಮಿಷ ಒತ್ತಿದರೂ ರಕ್ತ ನಿಲ್ಲದಿದ್ದರೆ", "ಗಾಯವು ಆಳವಾಗಿದ್ದು ಹೊಲಿಗೆ ಬೇಕಾಗಿದ್ದರೆ", "ತುಕ್ಕು ಹಿಡಿದ ಕಬ್ಬಿಣ ಅಥವಾ ಪ್ರಾಣಿ ಕಡಿತದಿಂದಾದ ಗಾಯ"],
      when_to_visit_doctor: ["ಹೊಲಿಗೆ ಹಾಕಬೇಕಾದ ಆಳವಾದ ಗಾಯ", "ಧನುರ್ವಾಯು (Tetanus) ಚುಚ್ಚುಮದ್ದು ಪಡೆದು 5 ವರ್ಷ ಮೀರಿದ್ದರೆ", "ಕೆಂಪಾಗುವುದು ಅಥವಾ ಕೀವು ಸೋರುವುದು"]
    },
    "nosebleeds": {
      title: "ಮೂಗಿನ ರಕ್ತಸ್ರಾವ (Nosebleeds)",
      category: "ಉಸಿರಾಟ ವ್ಯವಸ್ಥೆ",
      summary: "ಒಣ ಹವೆ, ಅತಿಯಾದ ಬಿಸಿಲು ಅಥವಾ ಮೂಗನ್ನು ಕೆರೆಯುವುದರಿಂದ ಮೂಗಿನಿಂದ ರಕ್ತ ಬರುವುದು.",
      immediate_steps: [
        "ನೆಟ್ಟಗೆ ಕುಳಿತು ತಲೆಯನ್ನು ಸ್ವಲ್ಪ ಮುಂದಕ್ಕೆ ಬಾಗಿಸಿ (ಹಿಂದಕ್ಕೆ ಬಾಗಿಸಬೇಡಿ).",
        "ಮೂಗಿನ ಮೃದು ಭಾಗವನ್ನು ಹೆಬ್ಬೆರಳು ಮತ್ತು ತೋರುಬೆರಳಿನಿಂದ 10-15 ನಿಮಿಷ ಒತ್ತಿ ಹಿಡಿಯಿರಿ.",
        "ಬಾಯಿಯಿಂದ ಉಸಿರಾಡಿ.",
        "ಮೂಗು ಮತ್ತು ಹಣೆಯ ಮೇಲೆ ಐಸ್ ಬಟ್ಟೆಯನ್ನು ಇರಿಸಿ."
      ],
      things_to_avoid: ["ತಲೆಯನ್ನು ಹಿಂದಕ್ಕೆ ಬಾಗಿಸಬೇಡಿ (ರಕ್ತ ಗಂಟಲಿಗೆ ಹೋಗುತ್ತದೆ)", "ರಕ್ತ ನಿಂತ ತಕ್ಷಣ ಜೋರಾಗಿ ಮೂಗು ಸೇದಬೇಡಿ", "ಹತ್ತಿಯನ್ನು ಮೂಗಿನೊಳಗೆ ಆಳವಾಗಿ ತುರುಕಬೇಡಿ."],
      warning_signs: ["20 ನಿಮಿಷಗಳಿಗಿಂತ ಹೆಚ್ಚು ಕಾಲ ರಕ್ತ ನಿಲ್ಲದಿದ್ದರೆ", "ತಲೆಗೆ ಬಲವಾದ ಪೆಟ್ಟು ಬಿದ್ದ ನಂತರ ರಕ್ತ ಬಂದರೆ", "ಉಸಿರಾಟದಲ್ಲಿ ತೊಂದರೆ ಉಂಟಾದರೆ"],
      when_to_visit_doctor: ["20 ನಿಮಿಷ ಒತ್ತಿದ ನಂತರವೂ ರಕ್ತಸ್ರಾವ ಮುಂದುವರಿದರೆ", "ಪದೇ ಪದೇ ಮೂಗಿನಿಂದ ರಕ್ತ ಬರುತ್ತಿದ್ದರೆ", "ತಲೆತಿರುಗುವಿಕೆ ಅಥವಾ ನಿಶ್ಯಕ್ತಿ"]
    },
    "fever": {
      title: "ಜ್ವರ (Fever)",
      category: "ಜ್ವರ ಮತ್ತು ಶೀತ",
      summary: "ಹವಾಮಾನ ಬದಲಾವಣೆ, ಶೀತ ಅಥವಾ ಸೋಂಕಿನಿಂದಾಗಿ ದೇಹದ ಉಷ್ಣತೆ 100°F ಗಿಂತ ಹೆಚ್ಚಾಗುವುದು.",
      immediate_steps: [
        "ಚೆನ್ನಾಗಿ ವಿಶ್ರಾಂತಿ ತೆಗೆದುಕೊಳ್ಳಿ.",
        "ಹೆಚ್ಚು ನೀರು, ನಿಂಬೆ ನೀರು, ಎಳನೀರು ಅಥವಾ ORS ದ್ರಾವಣವನ್ನು ಕುಡಿಯಿರಿ.",
        "ಹಗುರವಾದ ಹತ್ತಿ ಬಟ್ಟೆ ಧರಿಸಿ; ದಪ್ಪ ಹೊದಿಕೆ ಬೇಡ.",
        "ಹಣೆಯ ಮೇಲೆ ತಣ್ಣನೆಯ ನೀರಿನ ಪಟ್ಟಿ ಇರಿಸಿ.",
        "ಪ್ರತಿ 4 ಗಂಟೆಗೊಮ್ಮೆ ಥರ್ಮಾಮೀಟರ್‌ನಿಂದ ತಪಾಸಣೆ ಮಾಡಿ."
      ],
      things_to_avoid: ["ಚಳಿಯಾದಾಗ ದಪ್ಪ ರಗ್ಗುಗಳನ್ನು ಹೊದಿಯಬೇಡಿ", "ಐಸ್ ನೀರಿನಲ್ಲಿ ಸ್ನಾನ ಮಾಡಬೇಡಿ", "ವೈದ್ಯರ ಸಲಹೆಯಿಲ್ಲದೆ ಯಾವುದೇ ಆಂಟಿಬಯೋಟಿಕ್ ತೆಗೆದುಕೊಳ್ಳಬೇಡಿ."],
      warning_signs: ["103°F ಗಿಂತ ಹೆಚ್ಚಿನ ತೀವ್ರ ಜ್ವರ", "ಕುತ್ತಿಗೆ ಬಿಗಿತ, ತೀವ್ರ ತಲೆನೋವು ಅಥವಾ ಗೊಂದಲ", "ನಿರಂತರ ವಾಂತಿ ಮತ್ತು ನಿರ್ಜಲೀಕರಣ"],
      when_to_visit_doctor: ["ಜ್ವರವು 48 ಗಂಟೆಗಳಿಗಿಂತ ಹೆಚ್ಚು ಕಾಲ ಮುಂದುವರಿದರೆ", "ಮೂತ್ರ ವಿಸರ್ಜನೆಯಲ್ಲಿ ಉರಿ ಅಥವಾ ಚರ್ಮದ ಮೇಲೆ ದದ್ದುಗಳು ಬಂದರೆ", "ತೀವ್ರ ನಿಶ್ಯಕ್ತಿಯಿದ್ದರೆ"]
    },
    "headache": {
      title: "ತಲೆನೋವು (Headache)",
      category: "ಒತ್ತಡ ಮತ್ತು ಆಯಾಸ",
      summary: "ಅತಿಯಾದ ಸ್ಕ್ರೀನ್ ನೋಡುವುದು, ನಿದ್ರಾಹೀನತೆ ಅಥವಾ ನಿರ್ಜಲೀಕರಣದಿಂದ ಉಂಟಾಗುವ ತಲೆನೋವು.",
      immediate_steps: [
        "ತಕ್ಷಣವೇ 2 ಲೋಟ ನೀರು ಕುಡಿಯಿರಿ (ನಿರ್ಜಲೀಕರಣವು ಮುಖ್ಯ ಕಾರಣ).",
        "ಮೊಬೈಲ್ ಮತ್ತು ಲ್ಯಾಪ್‌ಟಾಪ್ ಸ್ಕ್ರೀನ್‌ಗಳಿಂದ ದೂರವಿರಿ.",
        "ಶಾಂತವಾದ, ಕತ್ತಲೆಯ ಕೋಣೆಯಲ್ಲಿ 20-30 ನಿಮಿಷ ಕಣ್ಣು ಮುಚ್ಚಿ ವಿಶ್ರಾಂತಿ ಪಡೆಯಿರಿ.",
        "ಹಣೆ ಅಥವಾ ಕುತ್ತಿಗೆಯ ಹಿಂಭಾಗದಲ್ಲಿ ತಣ್ಣನೆಯ ಒದ್ದೆ ಬಟ್ಟೆ ಇರಿಸಿ.",
        "20-20-20 ನಿಯಮ ಪಾಲಿಸಿ: ಪ್ರತಿ 20 ನಿಮಿಷಕ್ಕೆ 20 ಅಡಿ ದೂರವನ್ನು 20 ಸೆಕೆಂಡುಗಳ ಕಾಲ ನೋಡಿ."
      ],
      things_to_avoid: ["ಅತಿಯಾದ ಕಾಫಿ ಅಥವಾ ಎನರ್ಜಿ ಡ್ರಿಂಕ್ಸ್ ಕುಡಿಯಬೇಡಿ", "ಊಟ ಬಿಡಬೇಡಿ", "ಕತ್ತಲೆಯ ಕೋಣೆಯಲ್ಲಿ ಮೊಬೈಲ್ ನೋಡಬೇಡಿ."],
      warning_signs: ["ಹಠಾತ್ ಮಿಂಚಿನಂತಹ ತೀವ್ರ ಅಸಹನೀಯ ತಲೆನೋವು", "ಜ್ವರ, ಕುತ್ತಿಗೆ ಬಿಗಿತ ಮತ್ತು ವಾಂತಿ", "ದೇಹದ ಒಂದು ಬದಿಯ ದೌರ್ಬಲ್ಯ ಅಥವಾ ಮಾತು ತೊದಲುವುದು"],
      when_to_visit_doctor: ["ತಲೆನೋವು ದೈನಂದಿನ ಸಮಸ್ಯೆಯಾದರೆ", "ವಿಶ್ರಾಂತಿಯ ನಂತರವೂ 24 ಗಂಟೆಗಳಲ್ಲಿ ಕಡಿಮೆಯಾಗದಿದ್ದರೆ", "ನಿದ್ರೆಯಿಂದ ತಲೆನೋವಿನಿಂದ ಎಚ್ಚರವಾದರೆ"]
    },
    "sprains": {
      title: "ಉಳುಕು (Sprains)",
      category: "ಕೀಲು ಉಳುಕು",
      summary: "ಮೆಟ್ಟಿಲು ಹತ್ತುವಾಗ ಅಥವಾ ಆಟವಾಡುವಾಗ ಕಣಕಾಲು ಅಥವಾ ಮಣಿಕಟ್ಟು ಉಳುಕುವುದು.",
      immediate_steps: [
        "R.I.C.E. ಸೂತ್ರವನ್ನು ಪಾಲಿಸಿ:",
        "1. REST: ಕಾಲಿನ ಮೇಲೆ ಭಾರ ಹಾಕದೆ ವಿಶ್ರಾಂತಿ ನೀಡಿ.",
        "2. ICE: ಬಟ್ಟೆಯಲ್ಲಿ ಸುತ್ತಿದ ಐಸ್ ಪ್ಯಾಕ್ ಅನ್ನು 15-20 ನಿಮಿಷ ಇರಿಸಿ.",
        "3. COMPRESSION: ಕ್ರೇಪ್ ಬ್ಯಾಂಡೇಜ್‌ನಿಂದ ಬಿಗಿಯಾಗಿ ಕಟ್ಟಿ.",
        "4. ELEVATION: ಕಾಲನ್ನು ದಿಂಬಿನ ಮೇಲೆ ಎತ್ತರಿಸಿ ಇರಿಸಿ."
      ],
      things_to_avoid: ["ಮೊದಲ 48 ಗಂಟೆಗಳಲ್ಲಿ ಬಿಸಿ ಕಾಪ ಅಥವಾ ಮಸಾಜ್ ಮಾಡಬೇಡಿ", "ಐಸ್ ಅನ್ನು ನೇರವಾಗಿ ಚರ್ಮದ ಮೇಲೆ ಇಡಬೇಡಿ", "ಬ್ಯಾಂಡೇಜ್ ಅತಿಯಾಗಿ ಬಿಗಿಯಾಗಿ ಕಟ್ಟಬೇಡಿ."],
      warning_signs: ["ಕಾಲಿನ ಮೇಲೆ ನಿಲ್ಲಲು ಅಥವಾ 4 ಹೆಜ್ಜೆ ಇಡಲು ಸಾಧ್ಯವಾಗದಿದ್ದರೆ", "ಮೂಳೆಯು ವಕ್ರವಾಗಿ ಕಾಣಿಸಿದರೆ", "ಕಾಲ್ಬೆರಳುಗಳು ಮರಗಟ್ಟಿದರೆ"],
      when_to_visit_doctor: ["ನಡೆಯಲು ಸಾಧ್ಯವಾಗದಿದ್ದರೆ (ಎಕ್ಸ್-ರೇ ಅಗತ್ಯ)", "48 ಗಂಟೆಗಳಾದರೂ ಊತ ಕಡಿಮೆಯಾಗದಿದ್ದರೆ", "ಕೀಲು ಸಡಿಲವಾದಂತೆ ಅನಿಸಿದರೆ"]
    },
    "insect-bites": {
      title: "ಕೀಟಗಳ ಕಡಿತ (Insect Bites)",
      category: "ಕೀಟದ ಕಡಿತ",
      summary: "ಸೊಳ್ಳೆ, ಇರುವೆ, ಜೇನುನೊಣ ಅಥವಾ ಕೀಟ ಕಡಿತದಿಂದ ಉಂಟಾಗುವ ತುರಿಕೆ ಮತ್ತು ಊತ.",
      immediate_steps: [
        "ಜೇನುನೊಣದ ಮುಳ್ಳು ಇದ್ದರೆ ಕಾರ್ಡ್ ಅಂಚಿನಿಂದ ನಿಧಾನವಾಗಿ ಕೆರೆದು ತೆಗೆಯಿರಿ.",
        "ಸೋಪು ಮತ್ತು ನೀರಿನಿಂದ ತೊಳೆಯಿರಿ.",
        "ಊತ ಕಡಿಮೆ ಮಾಡಲು ಐಸ್ ಪ್ಯಾಕ್ 10-15 ನಿಮಿಷ ಇರಿಸಿ.",
        "ತುರಿಕೆ ಶಮನಕ್ಕೆ ಕ್ಯಾಲಮೈನ್ ಲೋಷನ್ ಹಚ್ಚಿ."
      ],
      things_to_avoid: ["ಕಡಿದ ಜಾಗವನ್ನು ಉಗುರಿನಿಂದ ಕೆರೆಯಬೇಡಿ", "ಚಿಮುಟದಿಂದ ಮುಳ್ಳನ್ನು ಒತ್ತಬೇಡಿ", "ಬ್ಲೀಚ್ ಅಥವಾ ರಾಸಾಯನಿಕಗಳನ್ನು ಹಚ್ಚಬೇಡಿ."],
      warning_signs: ["ತೀವ್ರ ಅಲರ್ಜಿ: ಉಸಿರಾಟದಲ್ಲಿ ತೊಂದರೆ, ತುಟಿ ಅಥವಾ ಗಂಟಲು ಊತ", "ತಲೆತಿರುಗುವಿಕೆ ಅಥವಾ ಪ್ರಜ್ಞೆ ತಪ್ಪುವುದು", "ಚೇಳು ಅಥವಾ ವಿಷಪೂರಿತ ಕಡಿತದ ಅನುಮಾನ"],
      when_to_visit_doctor: ["ಉಸಿರಾಟದಲ್ಲಿ ಸ್ವಲ್ಪ ತೊಂದರೆಯಾದರೂ (ತಕ್ಷಣ 112 ಗೆ ಕರೆ ಮಾಡಿ)", "48 ಗಂಟೆಗಳ ನಂತರ ಕೀವು ಅಥವಾ ಕೆಂಪು ಗೆರೆಗಳು ಬಂದರೆ", "ಕಡಿತದ ನಂತರ ತೀವ್ರ ಜ್ವರ ಬಂದರೆ"]
    },
    "mild-diarrhoea": {
      title: "ಭೇದಿ (Mild Diarrhoea)",
      category: "ಜೀರ್ಣಾಂಗ ಸಮಸ್ಯೆ",
      summary: "ಹಾಸ್ಟೆಲ್ ಊಟ ಅಥವಾ ಕಲುಷಿತ ನೀರಿನಿಂದ ದಿನಕ್ಕೆ 2-3 ಬಾರಿ ಭೇದಿಯಾಗುವುದು.",
      immediate_steps: [
        "ನಿರ್ಜಲೀಕರಣ ತಡೆಯಲು: ಪ್ರತಿ ಬಾರಿ ಭೇದಿಯಾದ ನಂತರ ಒಂದು ಲೋಟ ORS ದ್ರಾವಣ ಕುಡಿಯಿರಿ.",
        "ORS ಇಲ್ಲದಿದ್ದರೆ: 1 ಲೀಟರ್ ನೀರಿಗೆ 6 ಚಮಚ ಸಕ್ಕರೆ + 1/2 ಚಮಚ ಉಪ್ಪು ಬೆರೆಸಿ ಕುಡಿಯಿರಿ.",
        "ಎಳನೀರು, ಮಜ್ಜಿಗೆ ಮತ್ತು ಗಂಜಿ ನೀರು ಕುಡಿಯಿರಿ.",
        "BRAT ಆಹಾರ: ಬಾಳೆಹಣ್ಣು, ಅನ್ನ-ಮೊಸರು, ಟೋಸ್ಟ್ ಬ್ರೆಡ್ ಸೇವಿಸಿ.",
        "ಕೈಗಳನ್ನು ಸೋಪಿನಿಂದ 20 ಸೆಕೆಂಡುಗಳ ಕಾಲ ಚೆನ್ನಾಗಿ ತೊಳೆಯಿರಿ."
      ],
      things_to_avoid: ["ನೀರು ಕುಡಿಯುವುದನ್ನು ನಿಲ್ಲಿಸಬೇಡಿ", "ಎಣ್ಣೆ ಮತ್ತು ಖಾರದ ಆಹಾರ ತಿನ್ನಬೇಡಿ", "ಹಾಲು ಮತ್ತು ತಂಪು ಪಾನೀಯಗಳನ್ನು ಸೇವಿಸಬೇಡಿ."],
      warning_signs: ["ಮಲದಲ್ಲಿ ರಕ್ತ ಕಾಣಿಸಿಕೊಳ್ಳುವುದು", "ತೀವ್ರ ನಿರ್ಜಲೀಕರಣ: ಕಣ್ಣುಗಳು ತಗ್ಗು ಬೀಳುವುದು, 8 ಗಂಟೆಗಳಿಂದ ಮೂತ್ರ ಬಾರದಿರುವುದು", "ನಿರಂತರ ವಾಂತಿ"],
      when_to_visit_doctor: ["ಭೇದಿಯು 48 ಗಂಟೆಗಳಿಗಿಂತ ಹೆಚ್ಚು ಮುಂದುವರಿದರೆ", "ತೀವ್ರ ಜ್ವರ ಮತ್ತು ಹೊಟ್ಟೆ ನೋವು ಇದ್ದರೆ", "ರೋಗಿಯು ತೀವ್ರ ನಿಶ್ಯಕ್ತನಾದರೆ"]
    }
  }
};

// Expose explicitly to window object for global browser access
if (typeof window !== "undefined") {
  window.TRANSLATIONS = TRANSLATIONS;
  window.TRANSLATED_PROBLEMS = TRANSLATED_PROBLEMS;
}

if (typeof module !== "undefined" && module.exports) {
  module.exports = { TRANSLATIONS, TRANSLATED_PROBLEMS };
}



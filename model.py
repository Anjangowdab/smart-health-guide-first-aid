"""
Smart Health Guide - AI Symptom Classification Model
Educational Machine Learning Demonstration for First Aid Guidance
Built with Python, Scikit-Learn, and Pandas.

IMPORTANT SAFETY NOTICE:
This classification model is an educational learning demonstration only.
It does NOT diagnose medical conditions, prescribe medicines, or replace
professional medical consultation.
"""

import os
import csv
import json
import pickle
import re
import numpy as np
import pandas as pd
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.naive_bayes import MultinomialNB
from sklearn.linear_model import LogisticRegression
from sklearn.pipeline import Pipeline
from sklearn.model_selection import train_test_split
from sklearn.metrics import accuracy_score, classification_report

DATASET_PATH = os.path.join(os.path.dirname(__file__), 'dataset.csv')
MODEL_PKL_PATH = os.path.join(os.path.dirname(__file__), 'symptom_model.pkl')
MODEL_JSON_PATH = os.path.join(os.path.dirname(__file__), 'model_weights.json')

CATEGORY_EVIDENCE = {
    "Minor Burns": ("burn", "burned", "burnt", "scald", "blister", "hot iron", "hot water", "steam burn"),
    "Cuts and Wounds": ("cut", "wound", "scrape", "scratch", "laceration", "bleeding", "puncture", "grazed"),
    "Nosebleeds": ("nosebleed", "nosebleeds", "nose bleed", "nose is bleeding", "blood from my nose", "bleeding nose", "nostril bleeding", "epistaxis"),
    "Fever": ("fever", "feverish", "temperature", "shivering", "chills", "body feels hot"),
    "Headache": ("headache", "head ache", "head hurts", "head pain", "migraine", "throbbing headache", "head is pounding", "head has been pounding", "head pounding", "pounding head", "throbbing pain in my head"),
    "Sprains": ("sprain", "sprained", "twisted", "ankle", "wrist", "joint injury", "limp"),
    "Insect Bites": ("insect bite", "bug bite", "mosquito", "bee sting", "wasp sting", "insect sting", "bite", "sting"),
    "Mild Diarrhoea": ("diarrhoea", "diarrhea", "loose motion", "loose stool", "watery stool", "frequent loose stools"),
    "Emergency / Urgent Medical Condition": (
        "chest pain", "pain in chest", "pain in my chest", "chest hurts", "chest pressure",
        "pressure in chest", "pressure in my chest", "chest tightness", "tightness in my chest",
        "crushing chest", "cannot breathe", "can't breathe",
        "unable to breathe", "difficulty breathing", "shortness of breath", "unconscious",
        "passed out", "fainted", "heavy bleeding", "gushing blood", "slurred speech",
        "blue lips", "anaphylaxis", "seizure", "104 f"
    )
}


def _normalize_classifier_text(text):
    return re.sub(r"\s+", " ", re.sub(r"[^\w\s]", " ", str(text).lower())).strip()


def _find_phrase(text, phrase):
    normalized_text = _normalize_classifier_text(text)
    normalized_phrase = _normalize_classifier_text(phrase)
    if not normalized_phrase:
        return None
    pattern = r"(?<!\w)" + re.escape(normalized_phrase) + r"(?!\w)"
    return re.search(pattern, normalized_text)


def _phrase_is_negated(text, phrase):
    match = _find_phrase(text, phrase)
    if not match:
        return False
    preceding_clause = re.split(
        r"\b(?:and|but|however|although|except|yet|just|instead|rather)\b",
        _normalize_classifier_text(text)[:match.start()]
    )[-1]
    negation = (
        r"(?:^|\s)(?:no|not|never|without|denies?|denied|don\s+t|doesn\s+t|"
        r"didn\s+t|isn\s+t|aren\s+t|wasn\s+t|weren\s+t|haven\s+t|hasn\s+t|"
        r"hadn\s+t|free of|absence of|negative for|नहीं|नही|नहीं है|नही है|"
        r"లేదు|కాదు|இல்லை|இல்ல|ಇಲ್ಲ)(?:\s+\S+){0,3}\s*$"
    )
    if re.search(negation, preceding_clause) and not re.search(r"\bnot only\s*$", preceding_clause):
        return True
    following_clause = _normalize_classifier_text(text)[match.end():]
    following_clause = re.split(r"\b(?:but|however|although|except|yet|just|instead|rather)\b", following_clause)[0]
    return bool(re.match(
        r"^\s*(?:(?:is|are)\s+)?(?:absent|not present|gone|نہیں|نہی|లేదు|లేవు|కాదు|இல்லை|இல்ல|வரவில்லை|இருக்கவில்லை|ಇಲ್ಲ|ಆಗಿಲ್ಲ)(?:\s|$)",
        following_clause
    ))


def _has_category_evidence(text, category):
    return any(
        _find_phrase(text, phrase) and not _phrase_is_negated(text, phrase)
        for phrase in CATEGORY_EVIDENCE.get(category, ())
    )


# Standard educational guidance mappings
CATEGORY_METADATA = {
    "Minor Burns": {
        "severity_default": "Mild",
        "guidance": "Cool the burn area under cool running tap water for 15-20 minutes. Do NOT use ice, butter, or toothpaste. Cover loosely with clean, non-stick dressing.",
        "icon": "fire",
        "badge": "Thermal Care",
        "color": "amber",
        "emergency": False
    },
    "Cuts and Wounds": {
        "severity_default": "Mild",
        "guidance": "Apply direct pressure with a clean cloth for 3-5 minutes to stop bleeding. Wash wound thoroughly with mild soap and clean running water. Apply antiseptic ointment and a sterile bandage.",
        "icon": "band-aid",
        "badge": "Wound Care",
        "color": "teal",
        "emergency": False
    },
    "Nosebleeds": {
        "severity_default": "Mild",
        "guidance": "Sit upright and lean slightly forward. Pinch the soft part of your nose firmly for 10-15 minutes without releasing. Breathe through your mouth. Avoid tilting your head back.",
        "icon": "tint",
        "badge": "Epistaxis Care",
        "color": "rose",
        "emergency": False
    },
    "Fever": {
        "severity_default": "Mild to Moderate",
        "guidance": "Rest in a well-ventilated room. Maintain optimal hydration with clean water, coconut water, or ORS. Wear light cotton clothing. Monitor body temperature regularly with a thermometer.",
        "icon": "thermometer-half",
        "badge": "Febrile Care",
        "color": "orange",
        "emergency": False
    },
    "Headache": {
        "severity_default": "Mild",
        "guidance": "Drink 1-2 glasses of water immediately. Rest in a dark, quiet room away from screens and bright lights. Apply a cool, damp cloth to forehead or temples. Practice gentle neck relaxation.",
        "icon": "brain",
        "badge": "Cephalea Care",
        "color": "emerald",
        "emergency": False
    },
    "Sprains": {
        "severity_default": "Mild to Moderate",
        "guidance": "Follow the R.I.C.E. protocol: Rest the injured joint, Ice (cold pack wrapped in a towel for 15-20 minutes), Compress lightly with an elastic bandage, and Elevate the limb above heart level.",
        "icon": "bone",
        "badge": "Musculoskeletal",
        "color": "emerald",
        "emergency": False
    },
    "Insect Bites": {
        "severity_default": "Mild",
        "guidance": "Wash the bite area with soap and water. Apply a cold compress or ice pack wrapped in cloth to reduce swelling and itching. Apply calamine lotion. Avoid scratching to prevent secondary infection.",
        "icon": "bug",
        "badge": "Arthropod Care",
        "color": "teal",
        "emergency": False
    },
    "Mild Diarrhoea": {
        "severity_default": "Mild",
        "guidance": "Prioritize oral rehydration! Sip Oral Rehydration Salts (ORS) solution regularly after each loose stool. Eat bland foods (khichdi, curd rice, bananas). Avoid oily, spicy food and caffeine.",
        "icon": "water",
        "badge": "Gastro Care",
        "color": "cyan",
        "emergency": False
    },
    "Emergency / Urgent Medical Condition": {
        "severity_default": "Critical",
        "guidance": "CRITICAL EMERGENCY ALERT: Immediate medical attention required. Call 112 in India now. Ambulance service 108 availability varies by location; use 112 if unsure. Notify someone nearby.",
        "icon": "exclamation-triangle",
        "badge": "Immediate ER",
        "color": "red",
        "emergency": True
    }
}

EMERGENCY_RULES = [
    {
        "issue": "Severe breathing difficulty",
        "aliases": (
            "cannot breathe", "can't breathe", "unable to breathe", "gasping for air",
            "severe difficulty breathing", "severe breathing difficulty", "difficulty breathing",
            "shortness of breath", "struggling to breathe", "breathless", "lips are blue",
            "coughing blood", "wheezing and throat swelling",
            "breathing stopped", "सांस नहीं आ रही", "सांस लेने में बहुत तकलीफ",
            "दम घुट रहा", "गंभीर सांस की तकलीफ",
            "శ్వాస తీసుకోలేక", "ఊపిరి ఆడటం లేదు", "மூச்சு விட முடியவில்லை",
            "மூச்சு திணறல்", "ಉಸಿರಾಡಲು ಆಗುತ್ತಿಲ್ಲ", "ಉಸಿರಾಟದ ತೀವ್ರ ತೊಂದರೆ",
            "saans nahi aa rahi", "oopiri aadatam ledu", "moochu vida mudiyavillai",
            "usiraadalu aaguttilla"
        ),
        "first_aid": [
            "Call 112 now and get someone nearby to stay with the person.",
            "Help them sit in the position that makes breathing easiest; use only their prescribed rescue medicine if they have one."
        ],
        "what_not_to_do": ["Do not wait for this tool, force food or drink, or leave the person alone."]
    },
    {
        "issue": "Chest pain",
        "aliases": (
            "chest pain", "pain in my chest", "chest hurts", "chest pressure",
            "crushing chest pain", "tightness in my chest", "सीने में दर्द", "छाती में दर्द",
            "ఛాతీ నొప్పి", "నెഞ്ചு வலி", "மார்பு வலி", "ಎದೆ ನೋವು",
            "seene me dard", "chaati noppi", "nenju vali", "ede novu"
        ),
        "first_aid": [
            "Call 112 now for new, severe, or persistent chest pain.",
            "Stop exertion and rest while help is arranged."
        ],
        "what_not_to_do": ["Do not drive yourself or delay care to see whether the pain passes."]
    },
    {
        "issue": "Heavy or uncontrolled bleeding",
        "aliases": (
            "heavy bleeding", "bleeding heavily", "severe bleeding", "uncontrolled bleeding",
            "bleeding will not stop", "bleeding won't stop", "blood is spurting",
            "spurting blood", "gushing blood", "blood soaking through", "arterial bleeding",
            "बहुत खून बह रहा", "खून रुक नहीं रहा", "तेज खून बह रहा",
            "చాలా రక్తం కారుతోంది", "రక్తస్రావం ఆగడం లేదు", "அதிக ரத்தம் வருகிறது",
            "ரத்தம் நிற்கவில்லை", "ತುಂಬಾ ರಕ್ತ ಬರುತ್ತಿದೆ", "ರಕ್ತಸ್ರಾವ ನಿಲ್ಲುತ್ತಿಲ್ಲ",
            "bahut khoon beh raha", "khoon ruk nahi raha", "raktam aagadam ledu",
            "ratham nirkkavillai", "rakta baruttide nilluttilla"
        ),
        "first_aid": [
            "Call 112 now or have someone call while you help.",
            "Press firmly and continuously on the wound with clean gauze or cloth; if blood comes through, add more cloth without removing the first layer."
        ],
        "what_not_to_do": ["Do not remove an embedded object, repeatedly lift the dressing to check, or delay emergency help."]
    },
    {
        "issue": "Unconsciousness, seizure, or stroke warning signs",
        "aliases": (
            "unconscious", "unresponsive", "not waking up", "passed out", "fainted and not waking",
            "seizure", "convulsion", "stroke", "stroke symptoms", "possible stroke",
            "face drooping", "face is drooping", "my face is drooping",
            "speech is slurred", "my speech is slurred", "one side weakness",
            "sudden weakness on one side", "slurred speech", "sudden trouble speaking",
            "blue lips", "lips are blue",
            "sudden confusion", "चेहरा टेढ़ा", "बोलने में अचानक दिक्कत", "बेहोश",
            "అపస్మారక", "ముఖం వంకర", "మాట్లాడలేక", "நினைவிழந்த", "முகம் கோணல்",
            "பேச முடியவில்லை", "ಪ್ರಜ್ಞೆ ತಪ್ಪಿ", "ಮುಖ ಓರೆಯಾಗಿದೆ", "ಮಾತು ತೊದಲುತ್ತಿದೆ",
            "behosh", "mukham vakranga", "mugam konal", "prajne tappi"
        ),
        "first_aid": [
            "Call 112 immediately and note when the symptoms began if known.",
            "If unconscious but breathing, place them on their side when safe and monitor breathing. For a seizure, protect from nearby hazards."
        ],
        "what_not_to_do": ["Do not give anything by mouth, restrain a seizure, or put anything in the person's mouth."]
    },
    {
        "issue": "Severe allergic reaction",
        "aliases": (
            "anaphylaxis", "severe allergic reaction", "throat closing", "throat is closing",
            "swollen throat", "throat swelling", "swelling of the throat",
            "tongue swelling and trouble breathing", "face swelling and trouble breathing",
            "swollen tongue", "tongue is swelling", "गला बंद हो रहा", "जीभ सूज रही",
            "గొంతు మూసుకుపోతోంది", "నాలుక వాపు", "தொண்டை அடைக்கிறது",
            "நாக்கு வீக்கம்", "ಗಂಟಲು ಮುಚ್ಚಿಕೊಳ್ಳುತ್ತಿದೆ", "ನಾಲಿಗೆ ಊತ"
        ),
        "first_aid": [
            "Call 112 immediately.",
            "If the person has their prescribed adrenaline auto-injector, help them use it as directed."
        ],
        "what_not_to_do": ["Do not wait to see whether throat or tongue swelling improves; do not leave the person alone."]
    },
    {
        "issue": "Very high fever with a stiff neck",
        "aliases": (
            "stiff neck with high fever", "very high fever and stiff neck",
            "temperature above 104", "104 f fever", "confused with high fever",
            "तेज बुखार और गर्दन अकड़ना", "గట్టి మెడతో అధిక జ్వరం",
            "அதிக காய்ச்சலுடன் கழுத்து விறைப்பு", "ಹೆಚ್ಚಿನ ಜ್ವರ ಮತ್ತು ಕುತ್ತಿಗೆ ಬಿಗಿತ"
        ),
        "first_aid": [
            "Get emergency medical help now; call 112 for confusion, collapse, or severe illness.",
            "Keep the person resting and monitor their breathing while help is arranged."
        ],
        "what_not_to_do": ["Do not delay assessment or give anything by mouth to someone confused or drowsy."]
    },
    {
        "issue": "Serious burn",
        "aliases": (
            "chemical burn", "electrical burn", "severe burn", "large burn",
            "deep burn", "burn covering a large area", "burn on face", "burn to the face",
            "burn on genitals", "charred burn", "बड़ा जलना", "गहरा जलना",
            "रासायनिक जलन", "विद्युत से जलना", "పెద్ద కాలిన గాయం", "లోతైన కాలిన గాయం",
            "రసాయన కాలిన గాయం", "பெரிய தீக்காயம்", "ஆழமான தீக்காயம்",
            "ரசாயன தீக்காயம்", "ದೊಡ್ಡ ಸುಟ್ಟ ಗಾಯ", "ಆಳವಾದ ಸುಟ್ಟ ಗಾಯ",
            "ರಾಸಾಯನಿಕ ಸುಟ್ಟ ಗಾಯ"
        ),
        "first_aid": [
            "Call 112 for a severe, extensive, electrical, or chemical burn.",
            "For a heat burn, cool with cool running water while help is arranged. For a chemical exposure, protect yourself and rinse with plenty of running water."
        ],
        "what_not_to_do": ["Do not use ice, creams, butter, or toothpaste; do not pull away clothing stuck to the burn."]
    },
    {
        "issue": "Severe injury or open fracture",
        "aliases": (
            "bone sticking out", "bone is visible", "open fracture", "severe head injury",
            "major injury", "serious accident", "fell from a height", "spinal injury",
            "हड्डी बाहर दिख रही", "गंभीर चोट", "తీవ్రమైన గాయం", "ఎముక బయట కనిపిస్తోంది",
            "கடுமையான காயம்", "எலும்பு வெளியே தெரிகிறது", "ಗಂಭೀರ ಗಾಯ",
            "ಮೂಳೆ ಹೊರಗೆ ಕಾಣುತ್ತಿದೆ"
        ),
        "first_aid": [
            "Call 112 for a major injury, severe head injury, or visible bone.",
            "Keep the injured person still and support the injured area in the position found."
        ],
        "what_not_to_do": ["Do not straighten a deformity, push bone back, or move someone with a possible spine injury unless there is immediate danger."]
    },
    {
        "issue": "Penetrating eye injury",
        "aliases": (
            "object stuck in eye", "object stuck in my eye", "object is stuck in my eye", "something embedded in eye", "something embedded in my eye", "something is embedded in my eye", "eye was pierced", "eye puncture",
            "கண்ணில் பொருள் குத்தியது", "கண்ணில் பொருள் சிக்கியது",
            "ಕಣ್ಣಿಗೆ ವಸ್ತು ಚುಚ್ಚಿದೆ", "ಕಣ್ಣಿನಲ್ಲಿ ವಸ್ತು ಸಿಲುಕಿದೆ",
            "आंख में वस्तु घुसी", "आंख में नुकीली वस्तु", "కంటికి వస్తువు గుచ్చుకుంది"
        ),
        "first_aid": [
            "Call 112 or get emergency medical care now for a penetrating eye injury.",
            "Protect the eye without pressing on it and keep the person still while help is arranged."
        ],
        "what_not_to_do": ["Do not rub the eye, remove an embedded object, or apply drops unless a clinician directs you."]
    },
    {
        "issue": "Severe dehydration or blood in vomit",
        "aliases": (
            "vomiting blood", "blood in vomit", "bloody vomit", "confused and dehydrated",
            "cannot keep any fluids down and fainting", "no urine all day and confused",
            "vomiting blood", "खून की उल्टी", "बहुत कम पेशाब और बेहोशी",
            "వాంతిలో రక్తం", "మూత్రం రావడం లేదు మరియు స్పృహ తప్పుతోంది",
            "வாந்தியில் ரத்தம்", "சிறுநீர் இல்லை மயக்கம்",
            "వాంతిలో రక్తం", "ಮೂತ್ರವಿಲ್ಲ ಮತ್ತು ಪ್ರಜ್ಞೆ ತಪ್ಪುತ್ತಿದೆ"
        ),
        "first_aid": [
            "Call 112 or seek emergency care now for blood in vomit, confusion, collapse, or inability to keep fluids down with severe weakness.",
            "Do not give drinks to someone drowsy, confused, or not fully alert."
        ],
        "what_not_to_do": ["Do not delay urgent assessment or force food or drink."]
    }
]

HEALTH_ISSUE_RULES = [
    {
        "issue": "Cut or wound",
        "category": "Minor Injury",
        "guide_category": "Cuts and Wounds",
        "aliases": (
            "cut", "paper cut", "cut my hand", "cut my finger", "cut on my hand",
            "finger is bleeding", "finger bleeding", "hand is bleeding", "wound", "scrape", "laceration", "puncture wound",
            "कटा हुआ", "हाथ कट गया",
            "मेरे हाथ से खून निकल रहा", "हाथ से खून आ रहा", "चोट लगी",
            "చేయి కోసుకున్న", "చేతి నుంచి రక్తం", "నా చేతి నుండి రక్తం వస్తోంది",
            "వేలు కోసుకుంది", "గాయం",
            "கையில் வெட்டு", "கையிலிருந்து ரத்தம்", "என் கையிலிருந்து ரத்தம் வருகிறது",
            "விரலில் வெட்டு", "காயம்",
            "ಕೈಗೆ ಗಾಯ", "ಕೈಯಿಂದ ರಕ್ತ ಬರುತ್ತಿದೆ", "ಬೆರಳಿಗೆ ಗಾಯ", "ಕತ್ತರಿಸಿದೆ",
            "haath kat gaya", "mere haath se khoon nikal raha", "cheyi nunchi raktam",
            "viralil vettu", "kaiyinda rakta baruttide"
        ),
        "symptoms": ["cut or broken skin", "bleeding", "scrape or puncture"],
        "first_aid": [
            "Apply firm, continuous direct pressure with clean gauze or cloth.",
            "Once bleeding is controlled, rinse a minor wound with clean running water and cover it with a clean dressing."
        ],
        "what_not_to_do": ["Do not remove a deeply embedded object or repeatedly lift the dressing while applying pressure."],
        "when_to_seek_care": [
            "Get urgent care for deep, gaping, dirty, infected, or animal-bite wounds, or if bleeding is heavy or does not stop with firm pressure.",
            "Ask a clinician about tetanus protection when the wound is dirty or vaccination status is uncertain."
        ],
        "risk_level": "Needs assessment; urgency depends on depth and bleeding.",
        "follow_up_question": "Is the bleeding heavy or spurting, and is anything deeply embedded?"
    },
    {
        "issue": "Burn or scald",
        "category": "Burn",
        "guide_category": "Minor Burns",
        "aliases": (
            "burn", "burned", "burnt", "scald", "hot water burn", "steam burn",
            "hot oil burn", "burned my hand", "जल गया", "जल गई", "गरम पानी से जल",
            "हाथ जल गया", "కాలింది", "చేయి కాలింది", "వేడి నీటితో కాలింది",
            "கை சுட்டது", "சூடான நீரால் சுட்டது", "கை தீக்காயம்",
            "ಕೈ ಸುಟ್ಟಿದೆ", "ಬಿಸಿ ನೀರಿನಿಂದ ಸುಟ್ಟಿದೆ",
            "haath jal gaya", "cheyi kaalindi", "kai suttide"
        ),
        "symptoms": ["painful, red, or blistered skin", "heat or chemical exposure"],
        "first_aid": ["Cool a heat burn under cool running water for 20 minutes if possible.", "Remove jewellery near the area before swelling develops, if it comes off easily, and cover loosely with a clean non-stick dressing."],
        "what_not_to_do": ["Do not apply ice, butter, toothpaste, or creams; do not burst blisters or remove stuck clothing."],
        "when_to_seek_care": ["Seek urgent care for deep, large, blistering, chemical, or electrical burns and burns to the face, hands, feet, or genitals."],
        "risk_level": "Needs assessment; serious burns need urgent care.",
        "follow_up_question": "How large is the burn, where is it, and was it caused by heat, a chemical, or electricity?"
    },
    {
        "issue": "Nosebleed",
        "category": "Bleeding",
        "guide_category": "Nosebleeds",
        "aliases": (
            "nosebleed", "nose bleed", "nose is bleeding", "blood from my nose",
            "bleeding nose", "नाक से खून", "नकसीर", "ముక్కు నుంచి రక్తం",
            "மூக்கில் ரத்தம்", "மூக்கிலிருந்து ரத்தம்", "ಮೂಗಿನಿಂದ ರಕ್ತ",
            "naak se khoon", "mukku nunchi raktam", "mookil ratham", "moogininda rakta"
        ),
        "symptoms": ["blood from one or both nostrils"],
        "first_aid": ["Sit upright, lean forward, and pinch the soft part of the nose continuously for 10 to 15 minutes.", "Breathe through the mouth and spit out blood rather than swallowing it."],
        "what_not_to_do": ["Do not tilt the head back, lie flat, or release pressure repeatedly to check."],
        "when_to_seek_care": ["Get urgent care if bleeding is heavy, follows a serious injury, causes faintness, or continues after firm pressure."],
        "risk_level": "Needs assessment if persistent or heavy.",
        "follow_up_question": "Is the bleeding heavy, and how long have you been holding steady pressure?"
    },
    {
        "issue": "Fever",
        "category": "General symptom",
        "guide_category": "Fever",
        "aliases": (
            "fever", "high temperature", "feverish", "hot and shivering", "chills and fever",
            "बुखार", "तेज बुखार", "शरीर गर्म", "జ్వరం", "తీవ్ర జ్వరం",
            "காய்ச்சல்", "அதிக காய்ச்சல்", "ಜ್ವರ", "ತೀವ್ರ ಜ್ವರ",
            "bukhar", "jvaram", "kaichal", "jvara"
        ),
        "symptoms": ["feeling hot or feverish", "chills or sweating"],
        "first_aid": ["Rest, drink fluids if fully alert and able to swallow, and check temperature with a thermometer.", "Wear light clothing and keep the room comfortably cool."],
        "what_not_to_do": ["Do not use ice baths or take more medicine than the label or a clinician advises."],
        "when_to_seek_care": ["Seek medical advice for a very high or persistent fever, worsening symptoms, confusion, difficulty breathing, a stiff neck, or if the person is an infant or medically vulnerable."],
        "risk_level": "Assessment needed if high, persistent, or worsening.",
        "follow_up_question": "What temperature did you measure, how long has it lasted, and are there any severe symptoms?"
    },
    {
        "issue": "Headache",
        "category": "General symptom",
        "guide_category": "Headache",
        "aliases": (
            "headache", "head ache", "head hurts", "pain in my head", "migraine",
            "सिरदर्द", "सिर दर्द", "ತಲೆನೋವು", "தலைவலி", "தலை வலி",
            "తలనొప్పి", "తల నొప్పి", "sir dard", "talanoppi", "thalai vali", "talenovu"
        ),
        "symptoms": ["head pain", "throbbing or pressure"],
        "first_aid": ["Rest somewhere quiet, sip water if safe, and avoid bright light or exertion while monitoring symptoms."],
        "what_not_to_do": ["Do not ignore a sudden, extremely severe headache, a headache after serious head injury, or a headache with neurological symptoms."],
        "when_to_seek_care": ["Get emergency help for sudden severe headache, weakness, confusion, fainting, vision loss, stiff neck with fever, or head injury; seek a clinician if persistent or worsening."],
        "risk_level": "Needs assessment if severe, sudden, or worsening.",
        "follow_up_question": "Did the headache start suddenly, follow an injury, or occur with weakness, confusion, fever, or vision changes?"
    },
    {
        "issue": "Stomach or abdominal pain",
        "category": "Digestive symptom",
        "guide_category": None,
        "aliases": (
            "stomach pain", "stomach ache", "stomach hurts", "abdominal pain", "tummy pain", "belly hurts",
            "पेट दर्द", "पेट में दर्द", "कप पेट दर्द", "కడుపు నొప్పి", "కడుపు నొప్పిగా",
            "வயிற்று வலி", "வயிறு வலி", "ಹೊಟ್ಟೆ ನೋವು", "hotte novu",
            "pet dard", "kadupu noppi", "vayitru vali"
        ),
        "symptoms": ["pain or cramps in the abdomen"],
        "first_aid": ["Rest and take small sips of water if fully alert and able to swallow.", "Note where the pain is, when it began, and whether it is changing."],
        "what_not_to_do": ["Do not take someone else's medicine or delay care for severe or worsening pain."],
        "when_to_seek_care": ["Seek urgent care for severe or worsening pain, a rigid or swollen abdomen, blood in vomit or stool, fainting, pregnancy, or inability to keep fluids down."],
        "risk_level": "Needs assessment; cause cannot be determined from text.",
        "follow_up_question": "Where is the pain, when did it start, and do you also have vomiting, fever, blood, or severe tenderness?"
    },
    {
        "issue": "Vomiting",
        "category": "Digestive symptom",
        "guide_category": None,
        "aliases": (
            "vomiting", "throwing up", "keeps vomiting", "nausea and vomiting",
            "उल्टी", "बार बार उल्टी", "వాంతులు", "వాంతి అవుతోంది",
            "வாந்தி", "வாந்தி வருகிறது", "ವಾಂತಿ", "ವಾಂತಿಯಾಗುತ್ತಿದೆ",
            "ulti", "vanti", "vaanthi", "vanti aguttide"
        ),
        "symptoms": ["nausea or vomiting", "difficulty keeping fluids down"],
        "first_aid": ["If fully alert and able to swallow, try small frequent sips of clean water or oral rehydration solution."],
        "what_not_to_do": ["Do not force food or drink, and give nothing by mouth to someone drowsy or confused."],
        "when_to_seek_care": ["Seek urgent care for blood or green vomit, severe pain, confusion, fainting, signs of dehydration, or repeated vomiting with inability to keep fluids down."],
        "risk_level": "Needs assessment if repeated or unable to keep fluids down.",
        "follow_up_question": "How long have you been vomiting, can you keep small sips down, and is there blood or severe pain?"
    },
    {
        "issue": "Diarrhoea or dehydration",
        "category": "Digestive symptom",
        "guide_category": "Mild Diarrhoea",
        "aliases": (
            "diarrhea", "diarrhoea", "loose motion", "loose stool", "loose stools", "watery stool",
            "dehydrated", "dehydration", "very thirsty and little urine", "दस्त", "पतले दस्त", "पेट खराब",
            "విరేచనాలు", "నీళ్ల విరేచనాలు", "வயிற்றுப்போக்கு", "வயிற்றுப்போக்கு",
            "அதிக தாகம் சிறுநீர் குறைவு", "ಭೇದಿ", "ಅತಿಸಾರ", "ಮೂತ್ರ ಕಡಿಮೆ",
            "dast", "loose motions", "virechanalu", "vayitruppokku", "bhedi", "atisara"
        ),
        "symptoms": ["loose or watery stools", "thirst or reduced urination"],
        "first_aid": ["If fully alert and able to swallow, take small frequent sips of correctly prepared oral rehydration solution."],
        "what_not_to_do": ["Do not force fluids if drowsy or unable to swallow; do not use an incorrectly mixed rehydration solution."],
        "when_to_seek_care": ["Seek urgent care for blood in stool, confusion, fainting, very little urine, inability to keep fluids down, or worsening dehydration."],
        "risk_level": "Needs assessment if dehydration, blood, or worsening symptoms occur.",
        "follow_up_question": "How many times have you had loose stools, can you keep fluids down, and are you urinating normally?"
    },
    {
        "issue": "Cough or cold symptoms",
        "category": "Respiratory symptom",
        "guide_category": None,
        "aliases": (
            "cough", "cold", "runny nose", "sore throat", "sneezing", "coughing",
            "खांसी", "जुकाम", "नाक बह रही", " దగ్గు", "జలుబు", "ముక్కు కారుతోంది",
            "இருமல்", "சளி", "மூக்கு ஒழுகுதல்", "ಕೆಮ್ಮು", "ಶೀತ", "ಮೂಗು ಸೋರುತ್ತಿದೆ",
            "khansi", "jukam", "daggu", "irumal", "kemmu"
        ),
        "symptoms": ["cough, runny nose, or sore throat"],
        "first_aid": ["Rest, drink fluids if safe, and use simple comfort measures such as warm drinks if tolerated."],
        "what_not_to_do": ["Do not use antibiotics or another person's medication without a clinician's advice."],
        "when_to_seek_care": ["Seek urgent help for breathing difficulty, blue lips, chest pain, confusion, or coughing blood; contact a clinician if symptoms worsen or persist."],
        "risk_level": "Needs assessment if breathing symptoms or worsening illness develop.",
        "follow_up_question": "How long have you had the cough or cold, and are you having any trouble breathing?"
    },
    {
        "issue": "Chemical exposure to eye",
        "category": "Eye injury",
        "guide_category": None,
        "aliases": (
            "chemical in eye", "chemical in my eye", "chemical splashed in eye", "cleaner in eye", "cleaner in my eye", "got cleaner in my eye", "cleaner got in my eye", "bleach in eye",
            "கண்ணில் ரசாயனம்", "கண்ணில் வேதிப்பொருள்",
            "ಕಣ್ಣಿಗೆ ರಾಸಾಯನಿಕ", "ಕಣ್ಣಿಗೆ ರಾಸಾಯನಿಕ ಬಿದ್ದಿದೆ",
            "आंख में रसायन", "आंख में केमिकल", "కంట్లో రసాయనం", "కంట్లో కెమికల్"
        ),
        "symptoms": ["chemical splash or exposure to the eye"],
        "first_aid": ["Immediately rinse the eye with clean, lukewarm running water for at least 15 to 20 minutes and arrange urgent medical care."],
        "what_not_to_do": ["Do not rub the eye, try to neutralize the chemical, or delay rinsing while seeking help."],
        "when_to_seek_care": ["Get urgent medical assessment after any chemical exposure to the eye, especially if pain or vision changes continue."],
        "risk_level": "Urgent eye assessment needed.",
        "follow_up_question": "What substance got into the eye, and have you started rinsing it?"
    },
    {
        "issue": "Eye irritation or injury",
        "category": "Eye concern",
        "guide_category": None,
        "aliases": (
            "eye irritation", "eye hurts", "eye pain", "eye irritated", "eye is irritated",
            "my eye is irritated", "red eye", "something in my eye",
            "itchy eye", "eye injury", "आंख में जलन", "आंख में दर्द", "आंख में कुछ गया",
            "కంట్లో మంట", "కంటి నొప్పి", "కంట్లో ఏదో పడింది",
            "கண் எரிச்சல்", "கண் வலி", "கண்ணில் ஏதோ விழுந்தது",
            "ಕಣ್ಣಿನಲ್ಲಿ ಉರಿ", "ಕಣ್ಣಿನ ನೋವು", "ಕಣ್ಣಿಗೆ ಏನೋ ಬಿದ್ದಿದೆ"
        ),
        "symptoms": ["eye pain, redness, irritation, or foreign-body sensation"],
        "first_aid": ["For loose dust, rinse gently with clean water and avoid rubbing the eye."],
        "what_not_to_do": ["Do not rub, press on, or try to remove an embedded object from the eye."],
        "when_to_seek_care": ["Get urgent medical help for vision changes, severe pain, chemical exposure, penetrating injury, or persistent symptoms."],
        "risk_level": "Needs assessment if painful, persistent, or vision is affected.",
        "follow_up_question": "Is vision affected, was a chemical or sharp object involved, or is there severe pain?"
    },
    {
        "issue": "Ear pain",
        "category": "Ear concern",
        "guide_category": None,
        "aliases": (
            "ear pain", "earache", "ear hurts", "pain in my ear",
            "कान में दर्द", "कान दर्द", "చెవి నొప్పి", "காது வலி", "காதில் வலி",
            "ಕಿವಿ ನೋವು", "ಕಿವಿಯಲ್ಲಿ ನೋವು", "kaan dard", "chevi noppi", "kaadhu vali", "kivi novu"
        ),
        "symptoms": ["ear pain or pressure"],
        "first_aid": ["Rest and arrange clinical advice if pain persists; keep the ear dry."],
        "what_not_to_do": ["Do not put objects, oils, or unprescribed drops into the ear."],
        "when_to_seek_care": ["Seek prompt care for severe pain, fever, discharge, hearing loss, swelling behind the ear, or symptoms after an injury."],
        "risk_level": "Needs assessment if severe or persistent.",
        "follow_up_question": "Is there fever, fluid from the ear, hearing change, or swelling around it?"
    },
    {
        "issue": "Toothache",
        "category": "Dental concern",
        "guide_category": None,
        "aliases": (
            "toothache", "tooth pain", "tooth hurts", "pain in my tooth", "dental pain",
            "दांत दर्द", "दांत में दर्द", "పంటి నొప్పి", "பல் வலி", "பல்லில் வலி",
            "ಹಲ್ಲು ನೋವು", "ಹಲ್ಲಿನಲ್ಲಿ ನೋವು", "daant dard", "panti noppi", "pal vali", "hallu novu"
        ),
        "symptoms": ["tooth or gum pain"],
        "first_aid": ["Rinse gently with clean warm water and arrange dental care."],
        "what_not_to_do": ["Do not place aspirin or other tablets directly on the tooth or gum."],
        "when_to_seek_care": ["Seek urgent care for facial swelling with fever, trouble swallowing or breathing, or rapidly worsening pain."],
        "risk_level": "Dental assessment advised.",
        "follow_up_question": "Is there facial swelling, fever, or difficulty swallowing?"
    },
    {
        "issue": "Skin rash, itching, or allergy",
        "category": "Skin concern",
        "guide_category": None,
        "aliases": (
            "rash", "skin rash", "itchy skin", "itching", "hives", "skin allergy",
            "eruptions on skin", "खुजली", "त्वचा पर दाने", "एलर्जी", "చర్మంపై దద్దుర్లు",
            "దురద", "అలర్జీ", "தோல் அரிப்பு", "சொறி", "ஒவ்வாமை",
            "ಚರ್ಮದ ತುರಿಕೆ", "ದದ್ದು", "ಅಲರ್ಜಿ", "khujli", "daad", "durada", "arippu"
        ),
        "symptoms": ["rash, itching, or raised skin patches"],
        "first_aid": ["Avoid a suspected new irritant and gently rinse the skin with clean water."],
        "what_not_to_do": ["Do not scratch open the skin or apply unknown products; do not ignore face, tongue, or throat swelling."],
        "when_to_seek_care": ["Call 112 for rash with breathing difficulty, faintness, or swelling of the tongue or throat; seek medical advice for painful, spreading, infected, or persistent rash."],
        "risk_level": "Needs assessment if spreading or accompanied by swelling or breathing symptoms.",
        "follow_up_question": "When did the rash start, is it spreading, and is there any face or throat swelling or breathing trouble?"
    },
    {
        "issue": "Sprain or joint swelling",
        "category": "Musculoskeletal injury",
        "guide_category": "Sprains",
        "aliases": (
            "sprain", "sprained ankle", "twisted ankle", "twisted my ankle", "twisted wrist", "joint swelling",
            "ankle swelling", "मोच", "टखना मुड़ गया", "सूजा हुआ टखना",
            "బెణుకు", "చీలమండ వాపు", "கணுக்கால் சுளுக்கு", "மூட்டு வீக்கம்",
            "ಉಳುಕು", "ಕಣಕಾಲು ಊತ", "moch", "kaalu benikindi", "kaal suluku", "kaalu ulukide"
        ),
        "symptoms": ["joint pain or swelling after a twist"],
        "first_aid": ["Rest and protect the area; apply a cold pack wrapped in cloth for short periods and elevate if comfortable."],
        "what_not_to_do": ["Do not put ice directly on skin or tightly wrap an area that becomes numb, pale, or more painful."],
        "when_to_seek_care": ["Seek assessment if unable to bear weight, there is severe swelling or deformity, numbness, or symptoms worsen."],
        "risk_level": "Needs assessment if function is limited or swelling is severe.",
        "follow_up_question": "Can you move and use the joint, and is there severe swelling, deformity, or numbness?"
    },
    {
        "issue": "Possible fracture or bone injury",
        "category": "Bone injury",
        "guide_category": None,
        "aliases": (
            "possible fracture", "fractured bone", "broken bone", "bone injury",
            "think my bone is broken", "हड्डी टूट गई", "फ्रैक्चर", "ఎముక విరిగింది",
            "ఎముకకు గాయం", "எலும்பு முறிவு", "எலும்பு உடைந்தது",
            "ಮೂಳೆ ಮುರಿದಿದೆ", "ಮೂಳೆ ಮುರಿತ", "haddi toot gayi", "emuka virigindi",
            "elumbu murivu", "moole muridide"
        ),
        "symptoms": ["pain, swelling, or difficulty using an injured limb"],
        "first_aid": ["Keep the injured area still and supported in the position found; seek prompt medical assessment."],
        "what_not_to_do": ["Do not try to straighten the limb, push bone back, or test whether it can bear weight."],
        "when_to_seek_care": ["Get urgent care for suspected fracture; call 112 for visible bone, severe injury, numbness, or loss of circulation."],
        "risk_level": "Prompt medical assessment advised.",
        "follow_up_question": "What part is injured, and is there deformity, numbness, severe pain, or visible bone?"
    },
    {
        "issue": "Dizziness or fainting",
        "category": "General symptom",
        "guide_category": None,
        "aliases": (
            "dizzy", "dizziness", "lightheaded", "feeling faint", "fainted", "fainting",
            "बेहोशी", "चक्कर", "चक्कर आना", "తల తిరగడం", "మూర్ఛ",
            "தலைச்சுற்றல்", "மயக்கம்", "ತಲೆ ಸುತ್ತುವುದು", "ಮೂರ್ಛೆ",
            "chakkar", "tal tirugutondi", "mayakkam", "tale suttuvudu"
        ),
        "symptoms": ["dizziness, lightheadedness, or a fainting episode"],
        "first_aid": ["Sit or lie down somewhere safe to reduce the risk of falling; get help from someone nearby."],
        "what_not_to_do": ["Do not stand suddenly, drive, or give food or drink to someone who is not fully alert."],
        "when_to_seek_care": ["Seek urgent care after fainting, for repeated episodes, chest pain, breathing difficulty, injury, confusion, severe headache, or weakness."],
        "risk_level": "Needs assessment, especially after fainting or with other symptoms.",
        "follow_up_question": "Did you lose consciousness, are you injured, and do you have chest pain, breathing difficulty, or weakness?"
    },
    {
        "issue": "Animal bite or scratch",
        "category": "Bite injury",
        "guide_category": "Insect Bites",
        "aliases": (
            "dog bite", "dog bit me", "animal bite", "cat bite", "animal scratch", "monkey bite",
            "कुत्ते ने काटा", "जानवर ने काटा", "కుక్క కాటు", "జంతువు కరిచింది",
            "நாய் கடி", "விலங்கு கடித்தது", "ನಾಯಿ ಕಚ್ಚಿದೆ", "ಪ್ರಾಣಿ ಕಚ್ಚಿದೆ",
            "kutta ne kata", "kukka kaatu", "naai kadithathu", "naayi kachide"
        ),
        "symptoms": ["animal bite or scratch that may break the skin"],
        "first_aid": ["Move to safety, wash the wound with soap and running water for 15 minutes, and cover it loosely with a clean dressing."],
        "what_not_to_do": ["Do not dismiss a bite because it looks small or delay medical assessment."],
        "when_to_seek_care": ["Get prompt same-day medical care for any bite that breaks skin to assess infection, rabies prevention, and tetanus needs; call 112 for severe bleeding or major injury."],
        "risk_level": "Prompt medical assessment advised.",
        "follow_up_question": "What animal was involved, did the bite break the skin, and when did it happen?"
    },
    {
        "issue": "Insect bite or sting",
        "category": "Bite or sting",
        "guide_category": "Insect Bites",
        "aliases": (
            "insect bite", "bug bite", "mosquito bite", "mosquito bit me", "bee sting", "wasp sting",
            "insect sting", "मच्छर ने काटा", "कीड़े ने काटा", "मधुमक्खी ने डंक मारा",
            "దోమ కాటు", "పురుగు కాటు", "తేనెటీగ కుట్టింది",
            "கொசு கடி", "பூச்சி கடி", "தேனீ கொட்டியது",
            "ಸೊಳ್ಳೆ ಕಚ್ಚಿದೆ", "ಕೀಟ ಕಚ್ಚಿದೆ", "ಜೇನುನೊಣ ಕಚ್ಚಿದೆ",
            "machhar ne kata", "doma kaatu", "kosu kadi", "solle kachide"
        ),
        "symptoms": ["localized redness, itching, pain, or swelling after a bite or sting"],
        "first_aid": ["Wash the area and apply a cool compress wrapped in cloth."],
        "what_not_to_do": ["Do not scratch the skin or squeeze a retained stinger with bare fingers."],
        "when_to_seek_care": ["Call 112 for breathing difficulty, faintness, or swelling of the face, tongue, or throat; seek care for worsening pain, spreading redness, or infection."],
        "risk_level": "Usually needs assessment if symptoms spread or worsen.",
        "follow_up_question": "Where is the bite, is swelling spreading, and do you have breathing trouble or face/throat swelling?"
    },
    {
        "issue": "Other minor injury",
        "category": "Injury",
        "guide_category": None,
        "aliases": (
            "minor injury", "small injury", "bumped myself", "hurt my arm", "hurt my leg",
            "my hand is injured", "my hand injured", "hand is injured", "hand injury",
            "हाथ में चोट", "पैर में चोट", "చేతికి గాయం", "కాలికి గాయం",
            "கையில் காயம்", "காலில் காயம்", "ಕೈಗೆ ಪೆಟ್ಟು", "ಕಾಲಿಗೆ ಪೆಟ್ಟು"
        ),
        "symptoms": ["localized pain or swelling after an injury"],
        "first_aid": ["Stop the activity, protect the injured area, and use a clean cold pack wrapped in cloth if swollen."],
        "what_not_to_do": ["Do not continue activity through severe pain or ignore deformity, numbness, or heavy bleeding."],
        "when_to_seek_care": ["Seek medical assessment for severe or worsening pain, deformity, inability to use the area, numbness, or any emergency warning sign."],
        "risk_level": "Needs assessment; describe the affected area and what happened.",
        "follow_up_question": "Which part is injured, what happened, and is there severe pain, bleeding, deformity, or numbness?"
    }
]

def _confidence_label(score):
    if score >= 90:
        return "High classification confidence"
    if score >= 70:
        return "Good classification confidence"
    if score >= 40:
        return "Uncertain classification"
    return "Insufficient information"


def _matched_aliases(text, aliases, allow_fuzzy=True):
    exact_matches = [
        alias for alias in aliases
        if _find_phrase(text, alias) and not _phrase_is_negated(text, alias)
    ]
    if exact_matches:
        return exact_matches

    if not allow_fuzzy:
        return []

    words = _normalize_classifier_text(text).split()
    for alias in aliases:
        alias_words = _normalize_classifier_text(alias).split()
        for alias_word in alias_words:
            min_length = 4 if allow_fuzzy == "emergency" else 5
            if len(alias_word) < min_length or not re.fullmatch(r"[a-z]+", alias_word):
                continue
            for word in words:
                if not re.fullmatch(r"[a-z]+", word) or len(word) < 4:
                    continue
                if word == alias_word:
                    continue
                if _edit_distance_at_most_one(word, alias_word) and not _phrase_is_negated(text, word):
                    if allow_fuzzy == "emergency":
                        critical_single_terms = {"anaphylaxis", "seizure", "stroke", "unconscious", "unresponsive"}
                        has_exact_context = any(
                            other != alias_word
                            and len(other) >= 4
                            and _find_phrase(text, other)
                            and not _phrase_is_negated(text, other)
                            for other in alias_words
                        )
                        if not has_exact_context and alias_word not in critical_single_terms:
                            continue
                    return [word]
    return []


def _edit_distance_at_most_one(first, second):
    if abs(len(first) - len(second)) > 1:
        return False
    first_index = 0
    second_index = 0
    edits = 0
    while first_index < len(first) and second_index < len(second):
        if first[first_index] == second[second_index]:
            first_index += 1
            second_index += 1
            continue
        edits += 1
        if edits > 1:
            return False
        if len(first) > len(second):
            first_index += 1
        elif len(second) > len(first):
            second_index += 1
        else:
            first_index += 1
            second_index += 1
    return edits + int(first_index < len(first) or second_index < len(second)) <= 1


def _structured_issue_result(text, rule, matched, score, method="multilingual symptom matching"):
    return {
        "success": True,
        "issue": rule["issue"],
        "predicted_category": rule.get("guide_category") or rule["category"],
        "category": rule["category"],
        "confidence_score": score,
        "confidence_raw": None,
        "confidence_label": _confidence_label(score),
        "classification_method": method,
        "low_confidence": score < 70,
        "is_emergency": False,
        "risk_level": rule["risk_level"],
        "recognized_symptoms": matched[:4] or rule["symptoms"][:2],
        "educational_guidance": " ".join(rule["first_aid"]),
        "first_aid": rule["first_aid"],
        "what_not_to_do": rule["what_not_to_do"],
        "when_to_seek_care": rule["when_to_seek_care"],
        "emergency_warning": None,
        "follow_up_question": rule["follow_up_question"],
        "disclaimer": "Educational classification and first-aid information only. Not a diagnosis, clinical probability, or substitute for professional care."
    }


def classify_health_issue(text):
    """Return a conservative, multilingual educational match before the legacy model."""
    emergency_matches = []
    for rule in EMERGENCY_RULES:
        matches = _matched_aliases(text, rule["aliases"], allow_fuzzy="emergency")
        if matches:
            emergency_matches.append((rule, matches))

    if emergency_matches:
        rule, matched = emergency_matches[0]
        score = 96 if len(matched) > 1 or len(matched[0].split()) > 2 else 92
        result = _structured_issue_result(
            text,
            {
                "issue": rule["issue"],
                "category": "Emergency concern",
                "risk_level": "Emergency — call 112 now",
                "symptoms": matched,
                "first_aid": rule["first_aid"],
                "what_not_to_do": rule["what_not_to_do"],
                "when_to_seek_care": ["Get immediate professional emergency medical assistance; do not wait for a classification."],
                "follow_up_question": ""
            },
            matched,
            score,
            method="emergency red-flag recognition"
        )
        result["is_emergency"] = True
        result["low_confidence"] = False
        result["emergency_warning"] = "Possible life-threatening warning sign. Call India's emergency number 112 now; do not wait for this tool."
        result["follow_up_question"] = None
        return result

    matched_rule = None
    matched_aliases = []
    matched_rules = []
    for rule in HEALTH_ISSUE_RULES:
        matches = _matched_aliases(text, rule["aliases"], allow_fuzzy=False)
        if matches:
            if matched_rule is None:
                matched_rule = rule
                matched_aliases = matches
            matched_rules.append((rule, matches))

    if matched_rule is None:
        for rule in HEALTH_ISSUE_RULES:
            matches = _matched_aliases(text, rule["aliases"])
            if matches:
                matched_rule = rule
                matched_aliases = matches
                matched_rules.append((rule, matches))
                break

    if matched_rule:
        longest_match = max(len(_normalize_classifier_text(alias).split()) for alias in matched_aliases)
        score = min(97, 86 + min(max(longest_match - 1, 0), 4) * 2 + min(len(matched_aliases) - 1, 2) * 2)
        if matched_rule["issue"] == "Other minor injury":
            score = min(score, 68)
        result = _structured_issue_result(text, matched_rule, matched_aliases, score)
        recognized = []
        for _, aliases in matched_rules:
            for alias in aliases:
                if alias not in recognized:
                    recognized.append(alias)
        result["recognized_symptoms"] = recognized[:5] or result["recognized_symptoms"]
        return result

    return None


class SymptomClassifier:
    """
    Educational Symptom Classifier using Scikit-Learn TF-IDF + Multinomial Logistic/Bayes.
    Outputs educational category matches and uncalibrated model scores.
    """
    def __init__(self):
        self.pipeline = None
        self.categories = []
        self.is_trained = False
        self.model_score_threshold = 0.45

    def train(self, dataset_path=DATASET_PATH):
        if not os.path.exists(dataset_path):
            raise FileNotFoundError(f"Dataset not found at {dataset_path}")

        df = pd.read_csv(dataset_path)
        X = df['symptom_description'].astype(str)
        y = df['category'].astype(str)
        self.categories = sorted(list(df['category'].unique()))

        # Pipeline: TF-IDF with n-grams + Logistic Regression with probability estimation
        self.pipeline = Pipeline([
            ('tfidf', TfidfVectorizer(
                ngram_range=(1, 3),
                max_features=2400,
                strip_accents='unicode',
                sublinear_tf=True
            )),
            ('clf', LogisticRegression(C=1.0, max_iter=1000, class_weight='balanced'))
        ])

        self.pipeline.fit(X, y)
        self.is_trained = True

        # Quick evaluation
        y_pred = self.pipeline.predict(X)
        acc = accuracy_score(y, y_pred)
        print(f"[Model Training] Successfully trained on {len(df)} samples across {len(self.categories)} categories.")
        print(f"[Model Training] In-sample training accuracy: {acc * 100:.2f}%")

        # Save model pickle
        with open(MODEL_PKL_PATH, 'wb') as f:
            pickle.dump(self.pipeline, f)

        # Export lightweight vocabulary & weights for browser/standalone execution
        self._export_json_weights()
        return acc

    def _export_json_weights(self):
        """Export lightweight vocabulary & class weights for direct browser JS engine."""
        try:
            tfidf = self.pipeline.named_steps['tfidf']
            clf = self.pipeline.named_steps['clf']
            vocab = tfidf.vocabulary_
            classes = list(clf.classes_)
            
            # Serialize for instant client-side prediction as well
            export_data = {
                "classes": classes,
                "categories": self.categories,
                "metadata": CATEGORY_METADATA
            }
            with open(MODEL_JSON_PATH, 'w', encoding='utf-8') as f:
                json.dump(export_data, f, indent=2)
        except Exception as e:
            print(f"[Model Export Warning] Could not export weights json: {e}")

    def load(self):
        if os.path.exists(MODEL_PKL_PATH):
            with open(MODEL_PKL_PATH, 'rb') as f:
                self.pipeline = pickle.load(f)
            self.categories = list(self.pipeline.classes_)
            self.is_trained = True
            return True
        return False

    def predict(self, text):
        """
        Classifies symptom text for educational guidance; scores are not clinical probabilities.
        """
        clean_text = str(text).strip()
        if not clean_text:
            return {
                "success": False,
                "error": "Empty symptom description provided."
            }

        issue_result = classify_health_issue(clean_text)
        if issue_result:
            return issue_result

        if not self.is_trained:
            if not self.load():
                self.train()

        # Check explicit emergency red flag keywords first for student safety
        emergency_keywords = CATEGORY_EVIDENCE["Emergency / Urgent Medical Condition"] + (
            "unresponsive", "arterial bleeding", "coughing blood", "gasping for air",
            "swollen throat", "throat closing", "severe head injury",
            "charred burn", "stiff neck with high fever", "temperature above 104"
        )
        contains_red_flag = any(
            _find_phrase(clean_text, keyword) and not _phrase_is_negated(clean_text, keyword)
            for keyword in emergency_keywords
        )
        if contains_red_flag:
            matched_flags = [
                keyword for keyword in emergency_keywords
                if _find_phrase(clean_text, keyword) and not _phrase_is_negated(clean_text, keyword)
            ]
            bleeding = any(word in " ".join(matched_flags) for word in ("bleeding", "blood", "gushing", "arterial"))
            first_aid = [
                "Call India's emergency number 112 now; do not wait for this tool.",
                "Get someone nearby to stay with the person and monitor their breathing."
            ]
            if bleeding:
                first_aid.append("Apply firm, continuous direct pressure to the wound with clean cloth or gauze.")
            result = _structured_issue_result(
                clean_text,
                {
                    "issue": "Possible emergency warning sign",
                    "category": "Emergency concern",
                    "risk_level": "Emergency — call 112 now",
                    "symptoms": matched_flags,
                    "first_aid": first_aid,
                    "what_not_to_do": ["Do not delay professional emergency care or give anything by mouth to someone who is drowsy or unconscious."],
                    "when_to_seek_care": ["Get immediate professional emergency medical assistance now."],
                    "follow_up_question": ""
                },
                matched_flags,
                95,
                method="emergency red-flag recognition"
            )
            result.update({
                "is_emergency": True,
                "low_confidence": False,
                "emergency_warning": "Possible life-threatening warning sign. Call India's emergency number 112 now; do not wait for this tool.",
                "follow_up_question": None
            })
            return result

        # Calculate prediction & probabilities
        probs = self.pipeline.predict_proba([clean_text])[0]
        classes = self.pipeline.classes_
        top_idx = int(np.argmax(probs))
        model_score = float(probs[top_idx])
        predicted_category = str(classes[top_idx])

        # If emergency keyword present, override to Emergency category
        if contains_red_flag:
            predicted_category = "Emergency / Urgent Medical Condition"

        if not contains_red_flag and not _has_category_evidence(clean_text, predicted_category):
            clarification_score = 20
            return {
                "success": True,
                "issue": "More information needed",
                "predicted_category": "Inconclusive / Low Confidence",
                "category": "Unclear health concern",
                "confidence_score": clarification_score,
                "confidence_raw": None,
                "confidence_label": _confidence_label(clarification_score),
                "classification_method": "clarification fallback",
                "low_confidence": True,
                "is_emergency": False,
                "risk_level": "Unable to assess from the description",
                "recognized_symptoms": [],
                "first_aid": [],
                "what_not_to_do": [],
                "when_to_seek_care": ["Seek urgent medical help for severe symptoms or any emergency warning sign."],
                "follow_up_question": "What is the main symptom, where do you feel it, and when did it start?",
                "message": "Please add a little more detail so this tool can select relevant educational guidance.",
                "disclaimer": "Educational classification only. Not a diagnosis or substitute for professional care."
            }

        # A weak model match should not be used to select educational guidance.
        if model_score < self.model_score_threshold and not contains_red_flag:
            clarification_score = min(39, max(5, round(model_score * 100)))
            return {
                "success": True,
                "issue": "More information needed",
                "predicted_category": "Inconclusive / Low Confidence",
                "category": "Unclear health concern",
                "confidence_score": clarification_score,
                "confidence_raw": None,
                "confidence_label": _confidence_label(clarification_score),
                "classification_method": "clarification fallback",
                "low_confidence": True,
                "is_emergency": False,
                "risk_level": "Unable to assess from the description",
                "recognized_symptoms": [],
                "first_aid": [],
                "what_not_to_do": [],
                "when_to_seek_care": ["Seek urgent medical help for severe symptoms or any emergency warning sign."],
                "follow_up_question": "What is the main symptom, where do you feel it, and when did it start?",
                "message": "Please add a little more detail so this tool can select relevant educational guidance.",
                "disclaimer": "Educational classification only. Not a diagnosis or substitute for professional care."
            }

        meta = CATEGORY_METADATA.get(predicted_category, {
            "severity_default": "Moderate",
            "guidance": "Monitor symptoms closely and consult campus medical doctor.",
            "emergency": False
        })

        # Top 3 alternative predictions for transparency
        ranked_indices = np.argsort(probs)[::-1]
        top_alternatives = []
        for idx in ranked_indices[:3]:
            c_name = str(classes[idx])
            c_prob = float(probs[idx])
            if c_name != predicted_category and c_prob > 0.05:
                top_alternatives.append({
                    "category": c_name,
                    "confidence": round(c_prob * 100, 1)
                })

        confidence_score = round(model_score * 100, 1)
        issue_labels = {
            "Minor Burns": ("Burn or scald", "Burn"),
            "Cuts and Wounds": ("Cut or wound", "Minor injury"),
            "Nosebleeds": ("Nosebleed", "Bleeding"),
            "Fever": ("Fever", "General symptom"),
            "Headache": ("Headache", "General symptom"),
            "Sprains": ("Sprain or joint swelling", "Musculoskeletal injury"),
            "Insect Bites": ("Insect bite or sting", "Bite or sting"),
            "Mild Diarrhoea": ("Diarrhoea or dehydration", "Digestive symptom"),
        }
        issue, category = issue_labels.get(predicted_category, (predicted_category, "Health concern"))
        matched_evidence = [
            phrase for phrase in CATEGORY_EVIDENCE.get(predicted_category, ())
            if _find_phrase(clean_text, phrase) and not _phrase_is_negated(clean_text, phrase)
        ]
        return {
            "success": True,
            "issue": issue,
            "predicted_category": predicted_category,
            "category": category,
            "confidence_score": confidence_score,
            "confidence_raw": model_score,
            "confidence_label": _confidence_label(confidence_score),
            "classification_method": "TF-IDF model with symptom evidence checks",
            "low_confidence": False,
            "is_emergency": False,
            "severity": meta.get("severity_default", "Mild"),
            "risk_level": "Needs assessment; this score does not assess clinical risk or severity.",
            "recognized_symptoms": matched_evidence[:4],
            "first_aid": [meta.get("guidance", "")],
            "what_not_to_do": ["Do not delay professional care if symptoms are severe or worsening."],
            "when_to_seek_care": ["Seek medical advice if symptoms are severe, persistent, or getting worse. Call 112 in an emergency."],
            "follow_up_question": "Are symptoms severe, getting worse, or accompanied by any emergency warning signs?",
            "educational_guidance": meta.get("guidance", ""),
            "metadata": meta,
            "alternatives": top_alternatives,
            "disclaimer": "Educational classification only. Not a diagnosis, clinical probability, or measure of injury severity."
        }

if __name__ == '__main__':
    clf = SymptomClassifier()
    print("Training model from dataset.csv...")
    clf.train()

    test_queries = [
        "I burned my finger on a hot kettle while making coffee in hostel",
        "Sliced my finger on paper in library, small cut bleeding slightly",
        "Crushing chest pain radiating to my left arm and feeling breathless",
        "Twisted ankle during football match on campus ground, swelling",
        "Random gibberish xyz abc 123"
    ]

    print("\n--- Model Test Predictions ---")
    for q in test_queries:
        res = clf.predict(q)
        print(f"\nQuery: '{q}'")
        if res.get("low_confidence"):
            print(f" -> Output: {res['message']} (Model score: {res['confidence_score']})")
        else:
            print(f" -> Category: {res['predicted_category']} (Model score: {res['confidence_score']})")
            print(f" -> Guidance: {res['educational_guidance']}")

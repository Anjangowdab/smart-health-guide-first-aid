"""
Smart Health Guide - First Aid and Doctor Assistance System
Flask Backend Application
Serving API endpoints for First-Aid Guides, Decision Trees, ML Symptom Classification, and Emergency Care.
"""

import os
import json
import sqlite3
from flask import Flask, jsonify, request, send_from_directory
from model import SymptomClassifier, CATEGORY_METADATA

PROJECT_ROOT = os.path.dirname(os.path.abspath(__file__))
app = Flask(__name__, static_folder=None)
DATABASE_PATH = os.path.join(app.instance_path, 'smart_health.db')
PUBLIC_ASSETS = {
    'favicon.svg',
    'style.css',
    'script.js',
    'translations.js',
    'presentation.html',
}

# Initialize ML Classifier
classifier = SymptomClassifier()
try:
    classifier.train()
except Exception as e:
    print(f"[Backend Warning] Could not pre-train model on startup: {e}")

# Detailed First-Aid Data for 8 Common Problems based on WHO, NHS, and MedlinePlus guidelines
FIRST_AID_PROBLEMS = [
    {
        "id": "minor-burns",
        "title": "Minor Burns",
        "category": "Thermal Injury",
        "icon": "fa-fire-flame-curved",
        "color": "amber",
        "summary": "Superficial first-degree burns affecting only the outer skin layer (e.g., from hot kettles, irons, hot water, or pans).",
        "common_symptoms": [
            "Localized redness and warmth on the skin",
            "Mild stinging, throbbing, or burning sensation",
            "Minor localized swelling",
            "Skin remains intact (no large open blisters)"
        ],
        "immediate_steps": [
            "Immediately cool the burn under cool or lukewarm running tap water for at least 15 to 20 minutes.",
            "Remove rings, tight bracelets, or clothing around the affected limb before swelling begins.",
            "Gently pat the skin dry with a clean, lint-free cloth or sterile gauze.",
            "Cover the burned area loosely with a sterile, non-adherent dressing or clean plastic wrap (cling film).",
            "Elevate the burned limb above heart level to reduce swelling and throbbing."
        ],
        "things_to_avoid": [
            "NEVER apply ice or ice-cold water (causes further tissue vasoconstriction and thermal necrosis).",
            "NEVER apply toothpaste, butter, raw egg, turmeric, oil, or flour.",
            "NEVER burst or puncture blisters; this exposes vulnerable tissue to bacterial infection.",
            "Do NOT use fluffy cotton wool directly on the burn, as loose fibres stick to raw skin."
        ],
        "warning_signs": [
            "Burn area larger than the palm of your hand (approx. 2-3 inches across)",
            "Burns located on face, neck, groin, joints, hands, or feet",
            "Skin looks leathery, white, waxy, or blackened (third-degree full-thickness burn)",
            "Severe blister formation or leaking yellowish purulent fluid"
        ],
        "when_to_visit_doctor": [
            "Pain becomes severe or unmanageable with standard rest.",
            "Signs of infection appear after 24-48 hours (increasing redness, pus, foul smell, fever).",
            "The burn was caused by chemical splash, electrical shock, or fire explosion.",
            "The victim is diabetic or has a compromised immune system."
        ],
        "references": [
            {"source": "WHO", "title": "World Health Organization - Burns Prevention & Management (Fact Sheet)", "url": "https://www.who.int/news-room/fact-sheets/detail/burns"},
            {"source": "NHS", "title": "National Health Service UK - Burns and Scalds Treatment", "url": "https://www.nhs.uk/conditions/burns-and-scalds/"},
            {"source": "MedlinePlus", "title": "U.S. National Library of Medicine - Burns First Aid", "url": "https://medlineplus.gov/ency/article/000030.htm"}
        ]
    },
    {
        "id": "cuts-and-wounds",
        "title": "Cuts and Wounds",
        "category": "Minor Trauma",
        "icon": "fa-bandage",
        "color": "teal",
        "summary": "Minor skin lacerations, scrapes, paper cuts, or shallow incisions commonly sustained in dorms or study halls.",
        "common_symptoms": [
            "Superficial break in the skin surface",
            "Mild to moderate oozing of red blood",
            "Sharp localized stinging pain",
            "Surrounding skin appears healthy with no deep tissue exposure"
        ],
        "immediate_steps": [
            "Wash your own hands thoroughly with soap and water before touching the wound.",
            "Apply gentle, firm direct pressure using a clean cloth, tissue, or sterile gauze pad for 3-5 continuous minutes to stop bleeding.",
            "Rinse the wound gently under cool or lukewarm running tap water for 5 minutes to flush out dirt and debris.",
            "Wash surrounding skin gently with mild soap (avoid getting harsh soap directly inside deep tissue).",
            "Apply a thin layer of antiseptic cream or petroleum jelly to keep the surface moist and prevent scarring.",
            "Apply a clean adhesive bandage (Band-Aid) or sterile dressing to protect against dormitory dust."
        ],
        "things_to_avoid": [
            "Do NOT blow on the open wound (introduces airborne oral bacteria).",
            "Do NOT apply raw turmeric, mud, ink, or unsterilized powders.",
            "Do NOT scrub deep cuts aggressively; flush gently with water instead.",
            "Do NOT remove deeply embedded glass shards or metal objects yourself; seek a clinic."
        ],
        "warning_signs": [
            "Bleeding pulses rhythmically or does not stop after 10 minutes of direct pressure",
            "Wound is deep, gaping, or edges cannot stay closed (requires surgical stitches)",
            "Caused by a rusty iron nail, dirty animal bite, or contaminated soil",
            "Numbness, tingling, or loss of sensation distal to the cut"
        ],
        "when_to_visit_doctor": [
            "Wound requires stitches or glue within 6-8 hours of injury.",
            "Your last tetanus toxoid (TT) vaccination was more than 5-10 years ago.",
            "Signs of infection develop: spreading red streaks, throbbing pain, warmth, swelling, or yellow pus.",
            "Fever develops alongside the wound."
        ],
        "references": [
            {"source": "NHS", "title": "National Health Service UK - Cuts and Grazes First Aid", "url": "https://www.nhs.uk/conditions/cuts-and-grazes/"},
            {"source": "MedlinePlus", "title": "MedlinePlus - Minor Cuts and Scrapes Care", "url": "https://medlineplus.gov/ency/patientinstructions/000040.htm"},
            {"source": "Red Cross", "title": "American Red Cross - First Aid for Bleeding & Wounds", "url": "https://www.redcross.org/take-a-class/first-aid"}
        ]
    },
    {
        "id": "nosebleeds",
        "title": "Nosebleeds",
        "category": "Epistaxis",
        "icon": "fa-droplet",
        "color": "rose",
        "summary": "Anterior nasal bleeding often triggered by dry hostel air conditioning, minor trauma, hot weather, or nasal dryness.",
        "common_symptoms": [
            "Blood trickling or flowing from one or both nostrils",
            "Sensation of warm liquid in the nasal cavity",
            "Mild taste of iron/blood in the back of the throat",
            "Absence of severe head or facial impact"
        ],
        "immediate_steps": [
            "Sit completely upright and lean slightly forward (do NOT lean back).",
            "Using thumb and index finger, firmly pinch the soft, fleshy lower portion of your nose (just below the bony bridge).",
            "Hold the continuous pinch without letting go to check for a full 10 to 15 minutes.",
            "Breathe calmly and slowly through your open mouth.",
            "Apply an ice pack or cool damp washcloth across the bridge of your nose and forehead to induce vasoconstriction.",
            "Spit out any blood that trickles into your mouth to avoid stomach irritation and nausea."
        ],
        "things_to_avoid": [
            "NEVER tilt your head backward; this causes blood to flow down the pharynx, triggering coughing, vomiting, or airway aspiration.",
            "Do NOT pack unsterile tissue paper or cotton deep into the nostrils (can get stuck or dislodge new clot upon removal).",
            "Do NOT blow, pick, or rub your nose for at least 12-24 hours after the bleeding stops.",
            "Avoid strenuous physical lifting or bending down for several hours."
        ],
        "warning_signs": [
            "Bleeding continues persistently for longer than 20 minutes despite continuous firm pressure",
            "Blood flow is extremely rapid, heavy, or dripping from both nostrils and into mouth",
            "Feeling faint, lightheaded, pale, or short of breath",
            "Nosebleed occurred after a significant blow to the head, face, or road accident"
        ],
        "when_to_visit_doctor": [
            "Nosebleed does not halt within 20 minutes of continuous pinching.",
            "Frequent recurrent nosebleeds occur multiple times a week without clear cause.",
            "You are taking blood-thinning medications (anticoagulants).",
            "Accompanied by unusual bruising or bleeding from gums."
        ],
        "references": [
            {"source": "NHS", "title": "National Health Service UK - Nosebleed (Epistaxis) Management", "url": "https://www.nhs.uk/conditions/nosebleeds/"},
            {"source": "MedlinePlus", "title": "MedlinePlus Medical Encyclopedia - Nosebleeds First Aid", "url": "https://medlineplus.gov/ency/article/003106.htm"},
            {"source": "WHO", "title": "WHO Clinical Guidelines - Epistaxis First Care", "url": "https://www.who.int"}
        ]
    },
    {
        "id": "fever",
        "title": "Fever",
        "category": "Febrile State",
        "icon": "fa-temperature-high",
        "color": "orange",
        "summary": "Elevated oral body temperature (>37.5°C or 99.5°F) indicating an active immune response to viral or bacterial exposure.",
        "common_symptoms": [
            "Body temperature reading between 99.5°F and 102°F (37.5°C - 38.9°C)",
            "Chills, shivering, or episodes of sweating",
            "Generalized body fatigue and muscle aches",
            "Mild headache and decreased appetite"
        ],
        "immediate_steps": [
            "Rest quietly in bed in a well-ventilated, moderately cool room (keep fan on low or open windows).",
            "Drink plenty of fluids: clean boiled water, lemon water, tender coconut water, or clear broth to prevent dehydration.",
            "Wear lightweight, breathable cotton clothing and use a light bedsheet rather than heavy blankets.",
            "Place a damp washcloth with lukewarm (NOT cold) water on the forehead, neck, or wrists if feeling overly hot.",
            "Accurately measure and record oral temperature every 4-6 hours using a digital thermometer."
        ],
        "things_to_avoid": [
            "NEVER bundle up in heavy blankets, sweaters, or jackets when shivering (traps internal body heat).",
            "NEVER use ice-cold water, alcohol rubs, or ice baths (triggers violent shivering and spikes core temperature).",
            "NEVER take leftover prescription antibiotics without a doctor's examination.",
            "Avoid skipping meals completely; consume light, easy-to-digest foods like khichdi or vegetable soups."
        ],
        "warning_signs": [
            "High fever exceeding 103°F (39.4°C) that fails to come down with sponge baths and rest",
            "Stiff neck, inability to touch chin to chest, extreme light sensitivity (photophobia)",
            "Confusion, excessive drowsiness, slurred speech, or hallucinations",
            "Persistent vomiting preventing fluid intake, or dark concentrated urine"
        ],
        "when_to_visit_doctor": [
            "Fever persists for more than 48-72 hours without reduction.",
            "Accompanied by a new spreading skin rash, shortness of breath, or sharp chest pain.",
            "Accompanied by severe burning sensation during urination.",
            "Signs of dehydration: dry mouth, dizziness upon standing, minimal urination."
        ],
        "references": [
            {"source": "WHO", "title": "WHO Guidelines - Acute Febrile Illnesses in Young Adults", "url": "https://www.who.int"},
            {"source": "NHS", "title": "National Health Service UK - High Temperature (Fever) Care", "url": "https://www.nhs.uk/conditions/fever-in-adults/"},
            {"source": "MedlinePlus", "title": "MedlinePlus - Fever Causes and Home Management", "url": "https://medlineplus.gov/ency/article/003090.htm"}
        ]
    },
    {
        "id": "headache",
        "title": "Headache",
        "category": "Cephalea",
        "icon": "fa-brain",
        "color": "emerald",
        "summary": "Common tension-type, dehydration, or eye-strain headaches prevalent among students studying long hours.",
        "common_symptoms": [
            "Dull, steady band-like tightness around forehead or temples",
            "Aching sensation at the back of the head or neck muscles",
            "Heavy or tired eyes after extended screen work",
            "No aura, no sudden explosive onset, no neurological weakness"
        ],
        "immediate_steps": [
            "Drink 500 ml (1-2 tall glasses) of clean water immediately to address dehydration.",
            "Step away from computer screens, smartphone displays, and fluorescent study lights.",
            "Rest in a quiet, dark, well-ventilated hostel room with eyes closed for 20-30 minutes.",
            "Apply a cool or warm damp compress across forehead, temples, or base of the skull.",
            "Gently massage tense neck, shoulder, and temple muscles with clean fingertips.",
            "Practice the 20-20-20 rule during study sessions (look 20 feet away for 20 seconds every 20 minutes)."
        ],
        "things_to_avoid": [
            "Avoid chugging excessive caffeine or energy drinks (causes rebound dehydration headaches).",
            "Avoid skipping regular meals (hypoglycemia triggers headaches).",
            "Do NOT stare at high-contrast screens in a completely dark room.",
            "Do NOT overuse over-the-counter painkillers repeatedly, which leads to medication-overuse headaches."
        ],
        "warning_signs": [
            "'Thunderclap' headache: sudden, explosive, severe pain reaching peak within 60 seconds",
            "Headache accompanied by fever, stiff neck, vomiting, or confusion",
            "Weakness or numbness on one side of face/body, slurred speech, or visual loss",
            "Headache following recent head trauma or fall"
        ],
        "when_to_visit_doctor": [
            "Headaches become increasingly frequent, severe, or interfere with daily classes.",
            "Standard resting and hydration do not provide relief after 24 hours.",
            "Headache wakes you from deep sleep repeatedly.",
            "Accompanied by red eye, halos around lights, or facial drooping."
        ],
        "references": [
            {"source": "WHO", "title": "World Health Organization - Headache Disorders Overview", "url": "https://www.who.int/news-room/fact-sheets/detail/headache-disorders"},
            {"source": "NHS", "title": "National Health Service UK - Headaches Diagnosis and Care", "url": "https://www.nhs.uk/conditions/headaches/"},
            {"source": "MedlinePlus", "title": "MedlinePlus - Tension Headache First Steps", "url": "https://medlineplus.gov/ency/article/000797.htm"}
        ]
    },
    {
        "id": "sprains",
        "title": "Sprains",
        "category": "Musculoskeletal",
        "icon": "fa-bone",
        "color": "emerald",
        "summary": "Stretched or partially torn ligaments from rolling an ankle on stairs, sports injuries, or twisting joints.",
        "common_symptoms": [
            "Mild to moderate swelling around ankle, wrist, or knee",
            "Tenderness to the touch around the joint",
            "Bruising or discoloration appearing after a few hours",
            "Able to bear weight or limp cautiously (no visible bone deformity)"
        ],
        "immediate_steps": [
            "Follow the internationally verified R.I.C.E. Protocol immediately:",
            "1. REST: Stop the physical activity immediately; protect the injured joint from further stress.",
            "2. ICE: Apply an ice pack wrapped in a clean dish towel or cloth for 15-20 minutes every 2-3 hours (never direct bare ice).",
            "3. COMPRESSION: Wrap the joint firmly (not overly tight) with an elastic crepe bandage to limit swelling.",
            "4. ELEVATION: Prop the injured limb up on pillows above the level of your heart whenever seated or lying down."
        ],
        "things_to_avoid": [
            "Avoid H.A.R.M. for the first 48 hours: Heat (hot baths, heat rubs), Alcohol, Running/exercise, and deep Massage.",
            "NEVER apply ice directly against bare skin (causes frostbite/cryo-injury).",
            "Do NOT wrap the bandage so tightly that toes or fingers turn pale, cold, or numb.",
            "Do NOT try to 'walk it off' immediately after an ankle twist."
        ],
        "warning_signs": [
            "Completely unable to bear any weight on the foot or take four steps",
            "Visible bone deformity, unnatural joint angle, or bone protruding through skin",
            "Severe numbness, loss of pulse, or coldness in the foot/fingers",
            "Heard a distinct loud 'pop' or snap sound accompanied by immediate severe swelling"
        ],
        "when_to_visit_doctor": [
            "Inability to walk or bear weight (requires X-ray to rule out fracture).",
            "Pain and swelling do not begin improving after 48-72 hours of RICE.",
            "The joint feels completely unstable or 'gives way'.",
            "Severe tenderness located directly over bony prominences."
        ],
        "references": [
            {"source": "NHS", "title": "National Health Service UK - Sprains and Strains Management", "url": "https://www.nhs.uk/conditions/sports-injuries/treatment/"},
            {"source": "MedlinePlus", "title": "MedlinePlus - Sprains First Aid (R.I.C.E. Protocol)", "url": "https://medlineplus.gov/ency/article/000041.htm"},
            {"source": "WHO", "title": "WHO Guidelines - Physical Injury Management", "url": "https://www.who.int"}
        ]
    },
    {
        "id": "insect-bites",
        "title": "Insect Bites",
        "category": "Arthropod Bite/Sting",
        "icon": "fa-bug",
        "color": "teal",
        "summary": "Localized reactions from mosquitoes, ants, bees, wasps, or hostel bed insects.",
        "common_symptoms": [
            "Small red raised bump or welt on skin",
            "Mild localized stinging, prickling, or intense itchiness",
            "Minor swelling surrounding the bite site (under 2-3 cm)",
            "Normal breathing and clear airway"
        ],
        "immediate_steps": [
            "If a bee or wasp stinger is still in the skin, gently scrape it off horizontally with the edge of an ID card or fingernail (do not squeeze with tweezers).",
            "Wash the bite area thoroughly with mild soap and clean running water.",
            "Apply an ice pack or cold damp towel wrapped in cloth for 10-15 minutes to reduce swelling and numb pain.",
            "Apply calamine lotion or 1% hydrocortisone cream (if available) to soothe the itch.",
            "Keep the bite area clean and keep fingernails trimmed short to prevent scratch trauma."
        ],
        "things_to_avoid": [
            "NEVER scratch the bite vigorously with sharp fingernails (introduces Staph/Strep bacteria and causes cellulitis).",
            "Do NOT squeeze, pop, or scratch open bite blisters.",
            "Avoid applying unverified home substances like bleach, petroleum petrol, or battery fluid.",
            "Do NOT squeeze bee stingers with tweezers, as this injects more venom into the skin."
        ],
        "warning_signs": [
            "Signs of Anaphylaxis: Difficulty breathing, wheezing, swelling of lips, tongue, throat, or face",
            "Dizziness, feeling faint, collapse, or widespread hives across the body",
            "Bite from a venomous scorpion, centipede, or snake",
            "Rapidly expanding redness (>10 cm), skin hot to touch, red streaks tracking up the arm/leg"
        ],
        "when_to_visit_doctor": [
            "Any difficulty breathing or facial swelling (Call 112 / Emergency immediately).",
            "Bite site becomes increasingly swollen, painful, warm, or starts oozing yellow pus after 48h.",
            "You develop fever, swollen lymph nodes, or flu-like aches a few days after mosquito bites.",
            "The bite is inside the mouth, throat, or close to the eye."
        ],
        "references": [
            {"source": "NHS", "title": "National Health Service UK - Insect Bites and Stings Care", "url": "https://www.nhs.uk/conditions/insect-bites-and-stings/"},
            {"source": "MedlinePlus", "title": "MedlinePlus - Insect Bites and Stings First Aid", "url": "https://medlineplus.gov/ency/article/000033.htm"},
            {"source": "WHO", "title": "WHO - Vector-Borne Diseases Prevention & Care", "url": "https://www.who.int/news-room/fact-sheets/detail/vector-borne-diseases"}
        ]
    },
    {
        "id": "mild-diarrhoea",
        "title": "Mild Diarrhoea",
        "category": "Gastroenteritis",
        "icon": "fa-bottle-water",
        "color": "cyan",
        "summary": "Frequent loose or watery bowel movements (2-3 times/day) often caused by hostel mess food, water change, or viral gastroenteritis.",
        "common_symptoms": [
            "Loose, watery stools passing 2 to 3 times in 24 hours",
            "Mild abdominal rumbling, cramping, or bloating",
            "Increased thirst, dry mouth",
            "No high fever, no blood or mucus in stool"
        ],
        "immediate_steps": [
            "PREVENT DEHYDRATION: Sip Oral Rehydration Salts (ORS) solution regularly. Mix 1 packet in 1 litre of clean boiled and cooled water. Sip 200-300 ml after every loose stool.",
            "If standard ORS is unavailable, prepare home rehydration fluid: 6 level teaspoons of sugar + 1/2 level teaspoon of salt dissolved in 1 litre of clean drinking water.",
            "Drink tender coconut water, diluted buttermilk (chaas), salted rice congee (kanji), or clear vegetable broth.",
            "Follow the BRAT diet: Bananas, Rice (curd rice/khichdi), Applesauce, and plain Toast.",
            "Maintain strict hand hygiene: wash hands with soap for 20 seconds after using the bathroom and before eating."
        ],
        "things_to_avoid": [
            "NEVER skip fluid intake thinking it will 'dry up' the diarrhoea (leads directly to acute kidney stress).",
            "AVOID oily, spicy, deep-fried hostel canteen food, raw street salads, and unpeeled fruits.",
            "AVOID dairy products (except curd/buttermilk with natural probiotics) during acute recovery.",
            "AVOID caffeinated drinks, energy drinks, and sodas (caffeine stimulates gut motility).",
            "Do NOT self-medicate with anti-motility pills (like loperamide) if there is fever or bloody stool."
        ],
        "warning_signs": [
            "Stools contain visible blood, black tarry appearance, or thick pus",
            "Signs of severe dehydration: dark sunken eyes, extreme lethargy, inability to urinate for >8 hours, fainting upon standing",
            "Persistent vomiting that prevents keeping any fluids or ORS down for 12+ hours",
            "High fever exceeding 102°F (38.9°C) with severe rigid abdominal pain"
        ],
        "when_to_visit_doctor": [
            "Diarrhoea persists for more than 48 hours without improvement.",
            "Unable to maintain oral hydration due to severe nausea/vomiting (requires IV fluids).",
            "Recent travel history with sudden severe watery diarrhoea ('rice-water' stool).",
            "Patient feels extremely weak, confused, or has a racing heartbeat."
        ],
        "references": [
            {"source": "WHO", "title": "World Health Organization - Diarrhoeal Disease Management & ORS Guidelines", "url": "https://www.who.int/news-room/fact-sheets/detail/diarrhoeal-disease"},
            {"source": "NHS", "title": "National Health Service UK - Diarrhoea and Vomiting First Steps", "url": "https://www.nhs.uk/conditions/diarrhoea-and-vomiting/"},
            {"source": "MedlinePlus", "title": "MedlinePlus - Diarrhea Home Treatment & ORS", "url": "https://medlineplus.gov/ency/patientinstructions/000121.htm"}
        ]
    }
]

# Emergency Assistance Guidelines for India
EMERGENCY_DATA = {
    "helpline_numbers": [
        {"service": "National Emergency", "number": "112", "desc": "India's emergency response number for urgent police, fire, or medical assistance."},
        {"service": "Ambulance", "number": "108", "desc": "Availability varies by location. Call 112 if 108 is unavailable or you are unsure."}
    ],
    "critical_conditions": [
        {
            "name": "Severe Arterial Bleeding",
            "alert": "Blood spurting, pulsing, or soaking through pads rapidly.",
            "actions": "Apply firm direct pressure with clean thick cloth. Do NOT release pressure to check. Elevate if possible. Call 112 immediately."
        },
        {
            "name": "Difficulty Breathing / Choking",
            "alert": "Gasping for air, blue tint on lips/fingers, unable to speak 2 words.",
            "actions": "Sit patient upright. Loosen collar and tight clothing. If choking, administer abdominal thrusts (Heimlich). Call 112."
        },
        {
            "name": "Unconsciousness / Collapse",
            "alert": "Person unresponsive to loud voice, pinching, or gentle shoulder shaking.",
            "actions": "Check breathing. If breathing, place in recovery position (on their side) to keep airway clear. If not breathing, start CPR. Call 112."
        },
        {
            "name": "Severe Burns (2nd/3rd Degree)",
            "alert": "Charred white or blackened skin, extensive blisters covering chest/face.",
            "actions": "Do NOT remove clothing stuck to burned skin. Do NOT apply cold ice. Cover loosely with sterile dry sheet. Call 112."
        },
        {
            "name": "Crushing Chest Pain",
            "alert": "Heavy squeezing pressure on chest radiating to left arm, neck, or jaw, cold sweat.",
            "actions": "Keep person comfortably seated. Restrict all physical effort. Never leave alone. Call 112 immediately."
        },
        {
            "name": "Serious Allergic Reaction (Anaphylaxis)",
            "alert": "Swelling of tongue, lips, throat tightness, severe wheezing, hives.",
            "actions": "Use prescribed Epinephrine auto-injector (EpiPen) if available. Keep lying flat with legs raised (or seated if breathing difficult). Call 112."
        }
    ],
    "exposure_protocols": [
        {
            "name": "Snakebite",
            "alert": "Any suspected snakebite needs urgent medical assessment.",
            "actions": "Move away from the snake if safe. Keep the person calm, still, and lying down; gently immobilize the bitten limb and remove rings or tight items. Do not cut or suck the wound, apply ice or a tourniquet, use herbs or chemicals, or try to catch the snake. Call 112 and arrange urgent hospital care. Do not give food or drink while waiting."
        },
        {
            "name": "Animal Bite or Scratch",
            "alert": "A bite or scratch from a potentially rabid animal needs prompt assessment, even if it looks minor.",
            "actions": "Get to safety. Wash the wound with soap and running water for 15 minutes and cover loosely with a clean dressing. Seek urgent medical care for rabies prevention and tetanus assessment. Call 112 for heavy bleeding or serious injury."
        },
        {
            "name": "Possible Poisoning",
            "alert": "Possible harmful substance swallowed, inhaled, or touched; symptoms may be delayed.",
            "actions": "Call 112 or seek emergency care now. Do not induce vomiting or give food, drink, milk, or medication unless emergency professionals direct you. Keep the package or a photo for clinicians, monitor breathing, and give nothing by mouth."
        },
        {
            "name": "Vomiting or Diarrhoea After Food",
            "alert": "Confusion, fainting, blood in vomit or stool, severe pain, inability to keep fluids down, or very little urine.",
            "actions": "If fully awake, swallowing normally, and not suspected of swallowing a toxin, offer small frequent sips of ORS or clean fluids; do not force food or drink. Seek urgent medical assessment for warning signs and call 112 for collapse, confusion, or breathing problems."
        }
    ]
}

def initialize_database():
    """Create and seed the local SQLite catalogue from the maintained guide data."""
    os.makedirs(app.instance_path, exist_ok=True)
    with sqlite3.connect(DATABASE_PATH) as connection:
        connection.execute("""
            CREATE TABLE IF NOT EXISTS first_aid_guides (
                id TEXT PRIMARY KEY,
                position INTEGER NOT NULL,
                payload TEXT NOT NULL
            )
        """)
        connection.executemany(
            "INSERT OR REPLACE INTO first_aid_guides (id, position, payload) VALUES (?, ?, ?)",
            [
                (guide['id'], position, json.dumps(guide, ensure_ascii=False))
                for position, guide in enumerate(FIRST_AID_PROBLEMS)
            ]
        )


def load_first_aid_guides():
    with sqlite3.connect(DATABASE_PATH) as connection:
        rows = connection.execute(
            "SELECT payload FROM first_aid_guides ORDER BY position"
        ).fetchall()
    return [json.loads(row[0]) for row in rows]


initialize_database()


# API Endpoints
@app.route('/')
def serve_index():
    return send_from_directory(PROJECT_ROOT, 'index.html')

@app.route('/<path:path>')
def serve_static(path):
    if path == 'instance' or path.startswith('instance/'):
        return jsonify({"status": "error", "message": "Not found"}), 404
    if path == 'api' or path.startswith('api/'):
        return jsonify({"status": "error", "message": "API endpoint not found"}), 404
    if path in PUBLIC_ASSETS:
        return send_from_directory(PROJECT_ROOT, path)
    if os.path.splitext(path)[1] or any(part.startswith('.') for part in path.split('/')):
        return jsonify({"status": "error", "message": "Not found"}), 404
    return send_from_directory(PROJECT_ROOT, 'index.html')

@app.route('/api/firstaid', methods=['GET'])
def get_firstaid():
    """Returns first-aid guides from the local SQLite catalogue."""
    guides = load_first_aid_guides()
    return jsonify({
        "status": "success",
        "count": len(guides),
        "data": guides
    })

@app.route('/api/firstaid/<problem_id>', methods=['GET'])
def get_firstaid_single(problem_id):
    """Returns a guide from the local SQLite catalogue."""
    with sqlite3.connect(DATABASE_PATH) as connection:
        row = connection.execute(
            "SELECT payload FROM first_aid_guides WHERE id = ?",
            (problem_id,)
        ).fetchone()
    item = json.loads(row[0]) if row else None
    if item:
        return jsonify({"status": "success", "data": item})
    return jsonify({"status": "error", "message": "Problem not found"}), 404

@app.route('/api/classify', methods=['POST'])
def classify_symptoms():
    """
    ML Endpoint: Accepts text description or symptom tags, returns predicted category,
    uncalibrated model score, educational guidance, or low-score fallback.
    """
    data = request.get_json(silent=True) or {}
    text = data.get('symptoms', '').strip()
    if not text:
        return jsonify({
            "status": "error",
            "message": "Please provide a symptom description."
        }), 400

    result = classifier.predict(text)
    return jsonify(result)

@app.route('/api/triage', methods=['POST'])
def decision_tree_triage():
    """
    Decision-Tree Triage Endpoint:
    Uses structured IF-ELSE logic based on problem selection, severity, worsening status, and red flags.
    """
    data = request.get_json(silent=True) or {}
    problem_id = data.get('problem', '')
    is_severe = data.get('severe', False)
    is_worsening = data.get('worsening', False)
    has_red_flags = data.get('red_flags', False)
    red_flag_notes = data.get('red_flag_notes', '')

    # Find matching first aid data
    with sqlite3.connect(DATABASE_PATH) as connection:
        row = connection.execute(
            "SELECT payload FROM first_aid_guides WHERE id = ?",
            (problem_id,)
        ).fetchone()
    problem_item = json.loads(row[0]) if row else None
    title = problem_item['title'] if problem_item else "General Health Concern"

    # IF serious warning signs are present, immediately recommend emergency medical attention
    if has_red_flags:
        return jsonify({
            "status": "success",
            "triage_level": "EMERGENCY",
            "badge_color": "red",
            "title": f"URGENT: Immediate Medical Attention Required ({title})",
            "recommendation": "Red flag symptoms detected. Seek emergency medical attention now and call 112 in India. Ambulance service 108 availability varies by location; use 112 if unsure. Notify someone nearby.",
            "action_steps": [
                "Stop all activity and sit or lie down in a safe, supported position.",
                "Call 112 now. Ambulance service 108 may be available locally; use 112 if unsure.",
                "Do NOT attempt to drive or walk to the hospital alone.",
                "Keep your college ID and any prescribed emergency medications (e.g., inhaler, auto-injector) within reach."
            ],
            "is_emergency": True,
            "disclaimer": "Educational triage logic only. Not a medical diagnosis."
        })

    # IF severe symptoms = YES OR condition getting worse = YES
    if is_severe or is_worsening:
        return jsonify({
            "status": "success",
            "triage_level": "CLINICAL_EVALUATION",
            "badge_color": "amber",
            "title": f"Medical Evaluation Recommended ({title})",
            "recommendation": "Your symptoms are moderate, severe, or progressively worsening. While initiating basic first aid, schedule a visit to the campus health centre or local doctor within 12-24 hours.",
            "action_steps": [
                "Initiate basic first-aid protocol immediately (see guide below).",
                "Rest in your hostel room and inform your roommate or hostel warden.",
                "Visit your campus health clinic if symptoms do not begin to resolve within 12 hours.",
                "If breathing difficulty, chest pain, or high fever develops, treat as an emergency."
            ],
            "first_aid": problem_item['immediate_steps'] if problem_item else [],
            "things_to_avoid": problem_item['things_to_avoid'] if problem_item else [],
            "is_emergency": False,
            "disclaimer": "Educational triage logic only. Not a medical diagnosis."
        })

    # IF minor = YES AND severe = NO AND worsening = NO
    return jsonify({
        "status": "success",
        "triage_level": "SELF_CARE",
        "badge_color": "emerald",
        "title": f"Safe for First-Aid & Self-Care ({title})",
        "recommendation": "Your condition appears mild and suitable for standard educational first-aid self-care. Follow verified first-aid instructions, keep hydrated, and monitor progress.",
        "action_steps": problem_item['immediate_steps'] if problem_item else [
            "Rest and stay adequately hydrated.",
            "Keep the affected area clean and protected.",
            "Monitor symptoms over the next 24 hours."
        ],
        "things_to_avoid": problem_item['things_to_avoid'] if problem_item else [],
        "when_to_recheck": "If symptoms worsen, persist beyond 48 hours, or new red flags develop, visit your campus doctor.",
        "is_emergency": False,
        "disclaimer": "Educational triage logic only. Not a medical diagnosis."
    })

@app.route('/api/emergency', methods=['GET'])
def get_emergency():
    """Returns emergency contact information and safety protocols."""
    return jsonify({
        "status": "success",
        "data": EMERGENCY_DATA
    })

@app.route('/api/health', methods=['GET'])
def health_check():
    with sqlite3.connect(DATABASE_PATH) as connection:
        database_ready = connection.execute(
            "SELECT 1 FROM first_aid_guides LIMIT 1"
        ).fetchone() is not None
    return jsonify({
        "status": "online",
        "service": "Smart Health Guide API",
        "classifier_ready": classifier.is_trained,
        "database_ready": database_ready
    })

if __name__ == '__main__':
    port = int(os.environ.get("PORT", "5000"))
    print(f"[Starting Server] Smart Health Guide Backend running on port {port}")
    app.run(host="0.0.0.0", port=port, debug=False)

/**
 * Smart Health Guide – First Aid and Doctor Assistance System
 * Client-Side Controller, Decision-Tree Triage, and ML Symptom Classification
 * Designed for Student Health Centers, Hostels, and Hackathon Demos
 */

// ==========================================
// 1. Eight Common Minor Health Problems Data
// (Verified via WHO, NHS, and MedlinePlus)
// ==========================================
let FIRST_AID_DATA = [
  {
    id: "minor-burns",
    title: "Minor Burns",
    category: "Thermal Injury",
    icon: "fa-fire-flame-curved",
    iconColor: "text-amber-500",
    bgIcon: "bg-amber-50",
    summary: "Superficial 1st-degree burns affecting only the outer skin layer (from kettles, irons, tea spills, or pans).",
    common_symptoms: [
      "Skin redness and mild localized swelling",
      "Immediate stinging, throbbing, or burning sensation",
      "Skin remains unbroken (no large open blisters)",
      "Mild tenderness upon touching"
    ],
    immediate_steps: [
      "Immediately cool the burn under cool or lukewarm running tap water for 15 to 20 minutes.",
      "Gently remove rings, bracelets, or tight clothing around the burn before swelling sets in.",
      "Gently pat the area dry with clean sterile gauze or a fresh lint-free towel.",
      "Cover the burned area loosely with a sterile, non-stick dressing or clean cling wrap.",
      "Elevate the burned arm or leg above heart level to reduce throbbing and swelling."
    ],
    things_to_avoid: [
      "NEVER apply ice or ice water directly (causes cryo-tissue necrosis and frostbite).",
      "NEVER apply toothpaste, raw butter, oils, flour, or turmeric.",
      "NEVER burst, prick, or puncture small blisters (natural bacterial barrier).",
      "Do NOT use fluffy cotton wool directly on burned skin (fibres stick to wound)."
    ],
    warning_signs: [
      "Burn is larger than the palm of your hand (approx. 2-3 inches across)",
      "Burn is located on the face, neck, groin, joints, hands, or feet",
      "Skin looks leathery, blackened, waxy, or bone-white (3rd-degree burn)",
      "Leaking thick yellow pus or foul odour after 24-48 hours"
    ],
    when_to_visit_doctor: [
      "Pain continues to worsen or is unmanageable after basic cooling.",
      "Signs of infection appear (increasing heat, red streaks, fever, pus).",
      "The burn was caused by chemical splash, electrical arc, or gas explosion.",
      "The victim is diabetic or has an existing immune condition."
    ],
    references: [
      { source: "WHO", title: "World Health Organization - Burns Prevention & Management", url: "https://www.who.int/news-room/fact-sheets/detail/burns" },
      { source: "NHS", title: "National Health Service UK - Burns and Scalds Treatment", url: "https://www.nhs.uk/conditions/burns-and-scalds/" },
      { source: "MedlinePlus", title: "MedlinePlus - Minor Burns First Aid", url: "https://medlineplus.gov/ency/article/000030.htm" }
    ]
  },
  {
    id: "cuts-and-wounds",
    title: "Cuts and Wounds",
    category: "Minor Trauma",
    icon: "fa-bandage",
    iconColor: "text-teal-400",
    bgIcon: "bg-teal-950",
    summary: "Superficial skin lacerations, scrapes, paper cuts, and minor incisions common in dorms or libraries.",
    common_symptoms: [
      "Break in the skin surface with minor to moderate oozing of red blood",
      "Sharp localized stinging pain",
      "Clean skin margins without underlying muscle or bone exposure",
      "Normal sensation in surrounding fingertips or toes"
    ],
    immediate_steps: [
      "Wash your own hands thoroughly with soap and clean water before touching the cut.",
      "Apply gentle, firm direct pressure using sterile gauze or clean cloth for 3-5 continuous minutes to stop bleeding.",
      "Rinse the wound thoroughly under clean running tap water for 5 minutes to flush out dirt particles.",
      "Wash surrounding skin with mild soap (avoid harsh chemicals inside deep tissue).",
      "Apply a thin layer of antiseptic ointment or petroleum jelly to promote moist wound healing.",
      "Cover with a sterile adhesive bandage (Band-Aid) to protect against dust."
    ],
    things_to_avoid: [
      "Do NOT blow on the cut (spreads oral bacteria straight into the bloodstream).",
      "Do NOT apply raw turmeric, mud, unsterilized powders, or alcohol rubs into deep cuts.",
      "Do NOT vigorously scrub the open wound; flush gently with water instead.",
      "Do NOT remove deeply embedded metal shards or glass yourself; visit a clinic."
    ],
    warning_signs: [
      "Bleeding pulses rhythmically or does not stop after 10 minutes of direct pressure",
      "Wound edges gape open and cannot be held together (requires medical stitches)",
      "Cut was caused by a rusty nail, animal bite, or contaminated soil (tetanus risk)",
      "Numbness, tingling, or weakness past the wound site"
    ],
    when_to_visit_doctor: [
      "The wound requires surgical stitches or medical adhesive within 6-8 hours.",
      "Your last Tetanus Toxoid (TT) booster was more than 5 years ago.",
      "Signs of infection emerge: spreading red streaks, swelling, warmth, or pus.",
      "A foreign object (glass fragment, metal splinter) remains embedded."
    ],
    references: [
      { source: "NHS", title: "National Health Service UK - Cuts and Grazes First Aid", url: "https://www.nhs.uk/conditions/cuts-and-grazes/" },
      { source: "MedlinePlus", title: "MedlinePlus - Minor Cuts and Scrapes Care", url: "https://medlineplus.gov/ency/patientinstructions/000040.htm" },
      { source: "Red Cross", title: "American Red Cross - Bleeding & Wound Protocols", url: "https://www.redcross.org/take-a-class/first-aid" }
    ]
  },
  {
    id: "nosebleeds",
    title: "Nosebleeds",
    category: "Epistaxis",
    icon: "fa-droplet",
    iconColor: "text-rose-500",
    bgIcon: "bg-rose-50",
    summary: "Anterior nasal bleeding often triggered by dry hostel air conditioning, minor trauma, hot weather, or nasal dryness.",
    common_symptoms: [
      "Blood flowing or trickling from one or both nostrils",
      "Sensation of warm fluid in the nose",
      "Mild metallic taste of blood if draining to back of throat",
      "No severe skull trauma or facial fracture"
    ],
    immediate_steps: [
      "Sit completely upright and lean your head slightly forward (do NOT lean backward).",
      "Firmly pinch the soft, fleshy lower portion of your nose (just below the nasal bone bridge).",
      "Maintain continuous, steady pinching for a full 10 to 15 minutes without releasing to check.",
      "Breathe steadily and calmly through your open mouth.",
      "Apply an ice pack or cold damp towel across the bridge of your nose and forehead.",
      "Spit out any blood that trickles into your mouth into a basin (swallowing triggers nausea)."
    ],
    things_to_avoid: [
      "NEVER tilt your head backward; this causes blood to flow down the throat into the lungs or stomach.",
      "Do NOT stuff unsterile dry cotton or rolled tissues deeply inside the nostrils.",
      "Do NOT blow, pick, or rub your nose for 12 to 24 hours after bleeding halts.",
      "Avoid heavy gym lifting, bending downward, or hot showers for several hours."
    ],
    warning_signs: [
      "Bleeding continues continuously for longer than 20 minutes despite firm pinching",
      "Blood flow is extremely rapid, heavy, or coming out of both nose and mouth",
      "Feeling faint, dizzy, unusually pale, or struggling to breathe",
      "The nosebleed started immediately after a significant head impact or road accident"
    ],
    when_to_visit_doctor: [
      "Nosebleed does not resolve within 20 minutes of continuous pressure.",
      "Recurrent nosebleeds occur multiple times a week without clear reason.",
      "You take prescription blood-thinning medicines (anticoagulants).",
      "Accompanied by unusual bruising across the body or bleeding gums."
    ],
    references: [
      { source: "NHS", title: "National Health Service UK - Nosebleeds (Epistaxis)", url: "https://www.nhs.uk/conditions/nosebleeds/" },
      { source: "MedlinePlus", title: "MedlinePlus Medical Encyclopedia - Nosebleeds First Aid", url: "https://medlineplus.gov/ency/article/003106.htm" },
      { source: "WHO", title: "WHO Clinical Guidelines - Emergency Epistaxis Management", url: "https://www.who.int" }
    ]
  },
  {
    id: "fever",
    title: "Fever",
    category: "Febrile State",
    icon: "fa-temperature-high",
    iconColor: "text-orange-500",
    bgIcon: "bg-orange-50",
    summary: "Elevated oral temperature (>99.5°F or 37.5°C) indicating the body's natural immune response to a pathogen.",
    common_symptoms: [
      "Body temperature measured between 99.5°F and 102°F (37.5°C - 38.9°C)",
      "Chills, shivering episodes, or bouts of sweating",
      "General fatigue, muscle aches, and heavy limbs",
      "Mild headache and reduced appetite"
    ],
    immediate_steps: [
      "Rest quietly in bed in a well-ventilated hostel room with good air circulation.",
      "Drink plenty of fluids: clean boiled water, lemon water, tender coconut water, or ORS.",
      "Wear loose, lightweight cotton clothing; use a light bedsheet instead of heavy quilts.",
      "Apply a damp washcloth with lukewarm (NOT cold) water to the forehead or neck if uncomfortable.",
      "Accurately record your body temperature every 4 hours using a digital thermometer."
    ],
    things_to_avoid: [
      "NEVER bundle yourself in heavy blankets, thick jackets, or sweaters when shivering (spikes internal heat).",
      "NEVER use ice baths, cold showers, or alcohol rubs (triggers violent shivering and heat retention).",
      "NEVER self-prescribe leftover antibiotics from your hostel drawer.",
      "Avoid skipping hydration even if you have no appetite."
    ],
    warning_signs: [
      "High fever exceeding 103°F (39.4°C) that does not come down with lukewarm sponge baths",
      "Stiff neck (inability to touch chin to chest), confusion, or extreme sensitivity to light",
      "New purple or red non-blanching skin rash, or persistent vomiting preventing fluids",
      "Shortness of breath, chest pain, or coughing up yellowish/greenish phlegm"
    ],
    when_to_visit_doctor: [
      "Fever persists for more than 48-72 hours without improvement.",
      "Accompanied by intense burning sensation while urinating.",
      "Signs of dehydration: very dry mouth, dark urine, or dizziness upon standing.",
      "Fever rises rapidly after returning from rural or malaria/dengue-endemic travel."
    ],
    references: [
      { source: "WHO", title: "World Health Organization - Acute Febrile Illness Management", url: "https://www.who.int" },
      { source: "NHS", title: "National Health Service UK - High Temperature (Fever) in Adults", url: "https://www.nhs.uk/conditions/fever-in-adults/" },
      { source: "MedlinePlus", title: "MedlinePlus - Fever Causes and Home First Aid", url: "https://medlineplus.gov/ency/article/003090.htm" }
    ]
  },
  {
    id: "headache",
    title: "Headache",
    category: "Cephalea",
    icon: "fa-brain",
    iconColor: "text-indigo-500",
    bgIcon: "bg-indigo-50",
    summary: "Common tension, eye strain, or dehydration headaches frequent during exam preparation and late-night coding.",
    common_symptoms: [
      "Dull, steady band-like tightness or pressure across forehead or temples",
      "Aching at the back of the neck and base of skull",
      "Eye fatigue after long screen exposure",
      "No sudden explosive onset, no visual loss, no paralysis"
    ],
    immediate_steps: [
      "Drink 500 ml (2 tall glasses) of clean water immediately to treat dehydration.",
      "Step away from laptop screens, mobile phones, and fluorescent library lighting.",
      "Rest in a quiet, darkened hostel room with eyes closed for 20-30 minutes.",
      "Place a cool or warm damp cloth across your forehead or back of the neck.",
      "Perform gentle neck and shoulder rotations to relieve tension.",
      "Follow the 20-20-20 rule during studying: every 20 minutes, look 20 feet away for 20 seconds."
    ],
    things_to_avoid: [
      "Avoid consuming excessive energy drinks or caffeine shots (causes severe rebound headaches).",
      "Avoid skipping meals (low blood sugar quickly triggers headaches).",
      "Do NOT stare at high-brightness screens in a pitch-black room.",
      "Do NOT overuse over-the-counter painkillers on a daily basis (leads to medication-overuse headaches)."
    ],
    warning_signs: [
      "'Thunderclap' headache: instantaneous, excruciating pain peaking within 60 seconds",
      "Headache accompanied by high fever, stiff neck, vomiting, or confusion",
      "Weakness on one side of face/body, slurred speech, or blurred vision",
      "Headache occurring immediately following head trauma or a sports collision"
    ],
    when_to_visit_doctor: [
      "Headaches become progressively more frequent, intense, or interfere with coursework.",
      "Standard resting and hydration do not provide relief after 24 hours.",
      "Headache regularly wakes you up from deep sleep.",
      "Accompanied by red eye, haloes around lights, or persistent nausea."
    ],
    references: [
      { source: "WHO", title: "World Health Organization - Headache Disorders Overview", url: "https://www.who.int/news-room/fact-sheets/detail/headache-disorders" },
      { source: "NHS", title: "National Health Service UK - Headaches Diagnosis and Care", url: "https://www.nhs.uk/conditions/headaches/" },
      { source: "MedlinePlus", title: "MedlinePlus - Tension Headache Treatment", url: "https://medlineplus.gov/ency/article/000797.htm" }
    ]
  },
  {
    id: "sprains",
    title: "Sprains",
    category: "Musculoskeletal",
    icon: "fa-bone",
    iconColor: "text-emerald-500",
    bgIcon: "bg-emerald-50",
    summary: "Stretched or partially torn joint ligaments from missed steps on hostel stairs, running, or football.",
    common_symptoms: [
      "Mild to moderate swelling around the ankle, wrist, or knee",
      "Tenderness upon pressing the soft tissue around the joint",
      "Bruising appearing within a few hours of the twist",
      "Able to bear weight or limp cautiously (no visible bone distortion)"
    ],
    immediate_steps: [
      "Follow the internationally verified R.I.C.E. protocol immediately:",
      "1. REST: Stop physical activity immediately; protect the joint from further strain.",
      "2. ICE: Apply an ice pack wrapped in a cloth for 15-20 minutes every 2-3 hours (never bare ice).",
      "3. COMPRESSION: Wrap the joint snugly (not too tight) with an elastic crepe bandage.",
      "4. ELEVATION: Prop the injured limb up on pillows above the level of your heart."
    ],
    things_to_avoid: [
      "Avoid H.A.R.M. for the first 48 hours: Heat (hot baths/heat balms), Alcohol, Running, and deep Massage.",
      "NEVER apply ice directly onto bare skin (causes cold burns/frostbite).",
      "Do NOT wrap the bandage so tightly that toes turn cold, blue, or numb.",
      "Do NOT attempt to 'walk it off' immediately after an ankle twist."
    ],
    warning_signs: [
      "Completely unable to bear any weight on the foot or take four steps",
      "Visible bone deformity, unnatural joint angle, or bone breaking skin",
      "Severe numbness, loss of pulse, or coldness in foot or fingers",
      "Heard a loud 'pop' or snap sound accompanied by rapid severe ballooning swelling"
    ],
    when_to_visit_doctor: [
      "Total inability to walk or bear weight (requires X-ray to rule out fracture).",
      "Pain and swelling fail to improve after 48-72 hours of RICE.",
      "The joint feels completely unstable, loose, or 'gives way'.",
      "Severe point tenderness directly over the bony protrusions of the ankle."
    ],
    references: [
      { source: "NHS", title: "National Health Service UK - Sprains and Strains Management", url: "https://www.nhs.uk/conditions/sports-injuries/treatment/" },
      { source: "MedlinePlus", title: "MedlinePlus - Sprains First Aid (R.I.C.E.)", url: "https://medlineplus.gov/ency/article/000041.htm" },
      { source: "WHO", title: "WHO Guidelines - Physical Injury and Trauma Care", url: "https://www.who.int" }
    ]
  },
  {
    id: "insect-bites",
    title: "Insect Bites",
    category: "Arthropod Reaction",
    icon: "fa-bug",
    iconColor: "text-teal-500",
    bgIcon: "bg-teal-50",
    summary: "Localized allergic reactions from mosquitoes, ants, bees, wasps, or hostel mattress bugs.",
    common_symptoms: [
      "Small raised red bump, welt, or papule on the skin",
      "Localized itching, stinging, or mild throbbing",
      "Minor swelling confined to a small area (< 3 cm)",
      "Normal breathing and clear throat/airway"
    ],
    immediate_steps: [
      "If a bee or wasp stinger is visible, scrape it off horizontally with the edge of an ID card or fingernail (do not squeeze).",
      "Wash the bite area thoroughly with mild soap and clean running water.",
      "Apply a cold compress or ice pack wrapped in a cloth for 10-15 minutes to reduce swelling and numb the itch.",
      "Apply soothing calamine lotion or an over-the-counter anti-itch cream.",
      "Keep fingernails clean and trimmed short to avoid scratch trauma."
    ],
    things_to_avoid: [
      "NEVER scratch the bite vigorously (breaks skin and introduces bacterial cellulitis).",
      "Do NOT squeeze, pinch, or pop fluid-filled bite blisters.",
      "Avoid applying toxic home concoctions like battery fluid, petrol, or bleach.",
      "Do NOT use tweezers to squeeze a bee stinger, as this injects residual venom."
    ],
    warning_signs: [
      "Signs of Anaphylaxis: Difficulty breathing, wheezing, swelling of tongue, lips, throat, or face",
      "Dizziness, feeling faint, collapse, or widespread hives across the whole body",
      "Bite from a venomous scorpion, centipede, or suspected snake",
      "Rapidly spreading redness (> 10 cm), skin hot to touch, or red streaks extending up limb"
    ],
    when_to_visit_doctor: [
      "Any breathing trouble, lip swelling, or throat tightness (Call 112 / Emergency immediately).",
      "Bite becomes increasingly swollen, painful, warm, or starts oozing yellow pus after 48h.",
      "Fever, chills, or body aches develop days after mosquito bites (check for dengue/malaria).",
      "Bite is located inside the mouth, throat, or very close to the eye."
    ],
    references: [
      { source: "NHS", title: "National Health Service UK - Insect Bites and Stings Care", url: "https://www.nhs.uk/conditions/insect-bites-and-stings/" },
      { source: "MedlinePlus", title: "MedlinePlus - Insect Bites and Stings First Aid", url: "https://medlineplus.gov/ency/article/000033.htm" },
      { source: "WHO", title: "WHO - Vector-Borne Diseases Prevention & Care", url: "https://www.who.int/news-room/fact-sheets/detail/vector-borne-diseases" }
    ]
  },
  {
    id: "mild-diarrhoea",
    title: "Mild Diarrhoea",
    category: "Gastroenteritis",
    icon: "fa-bottle-water",
    iconColor: "text-cyan-500",
    bgIcon: "bg-cyan-50",
    summary: "Frequent loose or watery stools (2-3 times/day) commonly caused by hostel mess food, water change, or viral stomach upset.",
    common_symptoms: [
      "Loose, watery bowel movements 2 to 3 times in 24 hours",
      "Mild abdominal cramping, rumbling, or bloating",
      "Increased thirst and mild dry mouth",
      "No high fever, no visible blood in stool, good alertness"
    ],
    immediate_steps: [
      "PRIORITIZE REHYDRATION: Sip Oral Rehydration Salts (ORS) solution regularly. Mix 1 packet in 1 litre of clean boiled water. Sip 200-300 ml after every loose stool.",
      "If ORS packets are unavailable, prepare home solution: 6 level teaspoons of sugar + 1/2 level teaspoon of salt in 1 litre clean drinking water.",
      "Drink tender coconut water, diluted salted buttermilk (chaas), or clear vegetable broth.",
      "Follow the BRAT diet: Bananas, Rice (curd rice/khichdi), Applesauce, and plain Toast.",
      "Wash hands with soap for 20 seconds after using the toilet and before preparing food."
    ],
    things_to_avoid: [
      "NEVER stop drinking fluids thinking it will 'dry up' the diarrhoea (causes acute kidney dehydration).",
      "AVOID oily, spicy hostel canteen food, raw street salads, and unpeeled fruits.",
      "AVOID milk and heavy dairy products (except curd/buttermilk with natural probiotics) during acute recovery.",
      "AVOID sodas, commercial juices, and energy drinks (excess sugar and caffeine worsen diarrhea).",
      "Do NOT self-medicate with anti-diarrhoeal pills (like loperamide) if there is fever or bloody stool."
    ],
    warning_signs: [
      "Stools contain visible red blood, black tarry appearance, or thick pus",
      "Signs of severe dehydration: dark sunken eyes, extreme lethargy, inability to urinate for >8 hours, fainting upon standing",
      "Inability to keep any fluids or ORS down due to nonstop vomiting for over 12 hours",
      "High fever exceeding 102°F (38.9°C) with severe rigid abdominal pain"
    ],
    when_to_visit_doctor: [
      "Diarrhoea persists for more than 48 hours without improvement.",
      "Unable to maintain oral hydration due to severe vomiting (requires hospital IV fluids).",
      "Recent travel history with sudden severe watery diarrhoea ('rice-water' stool).",
      "Patient feels extremely weak, confused, or has a racing heartbeat."
    ],
    references: [
      { source: "WHO", title: "World Health Organization - Diarrhoeal Disease Management & ORS Guidelines", url: "https://www.who.int/news-room/fact-sheets/detail/diarrhoeal-disease" },
      { source: "NHS", title: "National Health Service UK - Diarrhoea and Vomiting First Steps", url: "https://www.nhs.uk/conditions/diarrhoea-and-vomiting/" },
      { source: "MedlinePlus", title: "MedlinePlus - Diarrhea Home Treatment & ORS", url: "https://medlineplus.gov/ency/patientinstructions/000121.htm" }
    ]
  }
];

// ==========================================
// 2. Render Problem Cards in DOM (with Multilingual Support)
// ==========================================
function getLocalizedProblems(lang = currentLang) {
  if (lang === 'en' || !window.TRANSLATED_PROBLEMS || !window.TRANSLATED_PROBLEMS[lang]) {
    return FIRST_AID_DATA;
  }
  const transMap = window.TRANSLATED_PROBLEMS[lang];
  return FIRST_AID_DATA.map(item => {
    const t = transMap[item.id];
    if (!t) return item;
    return {
      ...item,
      title: t.title || item.title,
      category: t.category || item.category,
      summary: t.summary || item.summary,
      immediate_steps: t.immediate_steps || item.immediate_steps,
      things_to_avoid: t.things_to_avoid || item.things_to_avoid,
      warning_signs: t.warning_signs || item.warning_signs,
      when_to_visit_doctor: t.when_to_visit_doctor || item.when_to_visit_doctor
    };
  });
}

function renderFirstAidCards(problems = null, lang = currentLang) {
  const container = document.getElementById("first-aid-cards-container");
  if (!container) return;

  const dataList = problems !== null ? problems : getLocalizedProblems(lang);
  const t = (window.TRANSLATIONS && window.TRANSLATIONS[lang]) ? window.TRANSLATIONS[lang].firstAidSection : null;

  const symptomsLabel = t ? t.symptomsTitle : "Common Symptoms";
  const immediateLabel = t ? t.immediateTitle : "Immediate First-Aid Steps";
  const avoidLabel = t ? t.avoidTitle : "Things to AVOID";
  const warningLabel = t ? t.warningTitle : "Warning Signs";
  const doctorLabel = t ? t.doctorTitle : "When to Visit a Doctor / Clinic";
  const sourcesLabel = t ? t.verifiedSources : "Verified Sources:";
  const showMoreLabel = t ? t.btnShowMore : "Show More Details";
  const viewLabel = t ? t.btnView : "View";
  const printLabel = t ? t.btnPrint : "Print";
  const classifierCopy = getClassifierCopy(lang);

  if (dataList.length === 0) {
    container.innerHTML = `
      <div class="col-span-full py-12 text-center bg-slate-50 rounded-3xl border border-dashed border-slate-300">
        <i class="fa-solid fa-magnifying-glass text-3xl text-slate-400 mb-3"></i>
        <h4 class="text-lg font-bold text-slate-700">${escapeHtml(classifierCopy.inconclusiveTitle)}</h4>
        <p class="text-xs text-slate-500 mt-1">${escapeHtml(classifierCopy.inconclusiveBody)}</p>
        <button onclick="clearSearch()" class="mt-4 px-4 py-2 text-xs font-semibold text-brand-700 bg-brand-50 hover:bg-brand-100 rounded-xl transition">
          ${escapeHtml(classifierCopy.clearFilter)}
        </button>
      </div>
    `;
    return;
  }

  container.innerHTML = dataList.map((p, idx) => `
    <div class="health-card rounded-3xl p-6 sm:p-7 shadow-sm transition-all duration-300 flex flex-col justify-between" id="card-${p.id}">
      
      <!-- Card Header -->
      <div>
        <div class="flex items-start justify-between gap-4 mb-4">
          <div class="flex items-center gap-3.5">
            <div class="w-12 h-12 rounded-2xl ${p.bgIcon} ${p.iconColor} flex items-center justify-center text-xl flex-shrink-0 shadow-sm">
              <i class="fa-solid ${p.icon}"></i>
            </div>
            <div>
              <span class="text-[11px] font-bold uppercase tracking-wider text-slate-500">${p.category}</span>
              <h3 class="text-xl sm:text-2xl font-extrabold text-slate-900">${p.title}</h3>
            </div>
          </div>
          <span class="text-xs font-extrabold px-3 py-1 rounded-full bg-slate-100 text-slate-600">
            #${idx + 1}
          </span>
        </div>

        <p class="text-xs sm:text-sm text-slate-600 mb-5 leading-relaxed">
          ${p.summary}
        </p>

        <!-- Common Symptoms Accordion / Pill List -->
        <div class="mb-5 bg-slate-50 p-4 rounded-2xl border border-slate-200/70">
          <h4 class="text-xs font-bold text-slate-800 uppercase tracking-wide mb-2 flex items-center gap-1.5">
            <i class="fa-solid fa-clipboard-list text-brand-600"></i> ${symptomsLabel}
          </h4>
          <ul class="space-y-1.5 text-xs text-slate-600">
            ${p.common_symptoms.map(s => `
              <li class="flex items-start gap-2">
                <span class="text-brand-500 font-bold mt-0.5">•</span>
                <span>${s}</span>
              </li>
            `).join('')}
          </ul>
        </div>

        <!-- Immediate First-Aid Steps (Step-by-Step with Badges) -->
        <div class="mb-5">
          <h4 class="text-xs font-bold text-emerald-800 uppercase tracking-wide mb-2.5 flex items-center gap-1.5">
            <i class="fa-solid fa-circle-check text-emerald-600"></i> ${immediateLabel}
          </h4>
          <div class="space-y-2">
            ${p.immediate_steps.map((step, sIdx) => `
              <div class="flex items-start gap-2.5 p-2.5 rounded-xl bg-emerald-50/70 border border-emerald-100 text-xs text-slate-800">
                <span class="w-5 h-5 rounded-full bg-emerald-600 text-white font-bold text-[11px] flex items-center justify-center flex-shrink-0 mt-0.5">
                  ${sIdx + 1}
                </span>
                <span class="leading-relaxed">${step}</span>
              </div>
            `).join('')}
          </div>
        </div>

        <!-- Collapsible Extended Section (Things to Avoid, Warning Signs, When to Visit Doctor) -->
        <div id="extra-${p.id}" class="space-y-4 pt-2 border-t border-slate-100 hidden">
          
          <!-- Things to Avoid (Red Alert) -->
          <div class="p-4 rounded-2xl bg-red-50 border border-red-200 text-xs">
            <h4 class="font-bold text-red-800 uppercase tracking-wide mb-2 flex items-center gap-1.5">
              <i class="fa-solid fa-ban text-red-600"></i> ${avoidLabel}
            </h4>
            <ul class="space-y-1.5 text-red-700">
              ${p.things_to_avoid.map(item => `
                <li class="flex items-start gap-2">
                  <span class="font-bold">✕</span>
                  <span>${item}</span>
                </li>
              `).join('')}
            </ul>
          </div>

          <!-- Warning Signs (Amber Alert) -->
          <div class="p-4 rounded-2xl bg-amber-50 border border-amber-200 text-xs">
            <h4 class="font-bold text-amber-900 uppercase tracking-wide mb-2 flex items-center gap-1.5">
              <i class="fa-solid fa-triangle-exclamation text-amber-600"></i> ${warningLabel}
            </h4>
            <ul class="space-y-1.5 text-amber-800">
              ${p.warning_signs.map(sign => `
                <li class="flex items-start gap-2">
                  <span class="font-bold">⚠</span>
                  <span>${sign}</span>
                </li>
              `).join('')}
            </ul>
          </div>

          <!-- When to Visit a Doctor -->
          <div class="p-4 rounded-2xl bg-blue-50 border border-blue-200 text-xs">
            <h4 class="font-bold text-blue-900 uppercase tracking-wide mb-2 flex items-center gap-1.5">
              <i class="fa-solid fa-user-doctor text-blue-600"></i> ${doctorLabel}
            </h4>
            <ul class="space-y-1.5 text-blue-800">
              ${p.when_to_visit_doctor.map(item => `
                <li class="flex items-start gap-2">
                  <span class="font-bold">➔</span>
                  <span>${item}</span>
                </li>
              `).join('')}
            </ul>
          </div>

          <!-- References -->
          <div class="pt-2 text-[11px] text-slate-500">
            <span class="font-bold text-slate-700">${sourcesLabel} </span>
            ${p.references.map(r => `
              <a href="${r.url}" target="_blank" rel="noopener noreferrer" class="text-brand-600 hover:underline mr-2">
                [${r.source}]
              </a>
            `).join('')}
          </div>

        </div>

      </div>

      <!-- Card Action Footer -->
      <div class="pt-5 mt-4 border-t border-slate-100 flex items-center justify-between gap-2 no-print">
        <button onclick="toggleCardDetails('${p.id}')" id="btn-toggle-${p.id}" class="text-xs font-bold text-brand-600 hover:text-brand-800 flex items-center gap-1">
          <span>${showMoreLabel}</span>
          <i class="fa-solid fa-chevron-down text-[10px]" id="arrow-${p.id}"></i>
        </button>

        <div class="flex items-center gap-2">
          <button onclick="openFirstAidModal('${p.id}')" class="px-3 py-1.5 text-xs font-semibold text-slate-600 hover:text-brand-600 bg-slate-100 hover:bg-slate-200 rounded-xl transition" title="View formatted sheet">
            <i class="fa-solid fa-expand mr-1"></i> ${viewLabel}
          </button>
          <button onclick="printSingleCard('${p.id}')" class="px-3 py-1.5 text-xs font-bold text-slate-700 bg-slate-100 hover:bg-brand-50 hover:text-brand-700 rounded-xl border border-slate-200 transition" title="Print this specific guide">
            <i class="fa-solid fa-print mr-1"></i> ${printLabel}
          </button>
        </div>
      </div>

    </div>
  `).join('');
}

// Toggle accordion within card
function toggleCardDetails(id) {
  const extra = document.getElementById(`extra-${id}`);
  const btn = document.getElementById(`btn-toggle-${id}`);
  const arrow = document.getElementById(`arrow-${id}`);
  if (!extra || !btn || !arrow) return;

  const isHidden = extra.classList.contains("hidden");
  if (isHidden) {
    extra.classList.remove("hidden");
    btn.querySelector("span").textContent = "Show Less";
    arrow.classList.remove("fa-chevron-down");
    arrow.classList.add("fa-chevron-up");
  } else {
    extra.classList.add("hidden");
    btn.querySelector("span").textContent = "Show More Details";
    arrow.classList.remove("fa-chevron-up");
    arrow.classList.add("fa-chevron-down");
  }
}

function expandAllFirstAidCards() {
  FIRST_AID_DATA.forEach(p => {
    const extra = document.getElementById(`extra-${p.id}`);
    const btn = document.getElementById(`btn-toggle-${p.id}`);
    const arrow = document.getElementById(`arrow-${p.id}`);
    if (extra && btn && arrow) {
      extra.classList.remove("hidden");
      btn.querySelector("span").textContent = "Show Less";
      arrow.classList.remove("fa-chevron-down");
      arrow.classList.add("fa-chevron-up");
    }
  });
}

function collapseAllFirstAidCards() {
  FIRST_AID_DATA.forEach(p => {
    const extra = document.getElementById(`extra-${p.id}`);
    const btn = document.getElementById(`btn-toggle-${p.id}`);
    const arrow = document.getElementById(`arrow-${p.id}`);
    if (extra && btn && arrow) {
      extra.classList.add("hidden");
      btn.querySelector("span").textContent = "Show More Details";
      arrow.classList.remove("fa-chevron-up");
      arrow.classList.add("fa-chevron-down");
    }
  });
}

function printAllFirstAidGuides() {
  expandAllFirstAidCards();
  setTimeout(() => {
    window.print();
  }, 200);
}

function printSingleCard(id) {
  const problem = FIRST_AID_DATA.find(p => p.id === id);
  if (!problem) return;
  openFirstAidModal(id);
  setTimeout(() => {
    window.print();
  }, 300);
}

// Modal View for Single Problem
let searchResultLanguage = "en";

function openFirstAidModal(id) {
  const p = getLocalizedProblems(searchResultLanguage).find(item => item.id === id);
  if (!p) return;
  const modal = document.getElementById("firstaid-detail-modal");
  const content = document.getElementById("modal-content");
  if (!modal || !content) return;

  content.innerHTML = `
    <div class="mb-4 flex items-center justify-between border-b pb-3">
      <div class="flex items-center gap-3">
        <div class="w-10 h-10 rounded-xl ${p.bgIcon} ${p.iconColor} flex items-center justify-center text-lg">
          <i class="fa-solid ${p.icon}"></i>
        </div>
        <div>
          <span class="text-xs uppercase font-bold text-slate-400">${p.category}</span>
          <h2 class="text-2xl font-black text-slate-900">${p.title}</h2>
        </div>
      </div>
      <button onclick="window.print()" class="px-3 py-1.5 text-xs font-bold text-white bg-brand-600 rounded-xl">
        <i class="fa-solid fa-print mr-1"></i> Print
      </button>
    </div>

    <p class="text-sm text-slate-600 mb-4">${p.summary}</p>

    <div class="mb-4">
      <h4 class="text-xs font-bold text-slate-800 uppercase mb-2">Immediate First-Aid Instructions</h4>
      <ol class="space-y-1.5 text-xs text-slate-700 pl-4 list-decimal">
        ${p.immediate_steps.map(s => `<li class="pl-1">${s}</li>`).join('')}
      </ol>
    </div>

    <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-4">
      <div class="p-3 bg-red-50 rounded-xl text-xs text-red-800">
        <h5 class="font-bold mb-1">Things to AVOID:</h5>
        <ul class="space-y-1 list-disc pl-4">
          ${p.things_to_avoid.map(a => `<li>${a}</li>`).join('')}
        </ul>
      </div>
      <div class="p-3 bg-amber-50 rounded-xl text-xs text-amber-800">
        <h5 class="font-bold mb-1">Warning Signs:</h5>
        <ul class="space-y-1 list-disc pl-4">
          ${p.warning_signs.map(w => `<li>${w}</li>`).join('')}
        </ul>
      </div>
    </div>

    <div class="p-3 bg-blue-50 rounded-xl text-xs text-blue-900 mb-4">
      <h5 class="font-bold mb-1">When to Visit a Doctor / Clinic:</h5>
      <ul class="space-y-1 list-disc pl-4">
        ${p.when_to_visit_doctor.map(d => `<li>${d}</li>`).join('')}
      </ul>
    </div>

    <div class="text-[11px] text-slate-400">
      Verified from: ${p.references.map(r => `${r.source} (${r.title})`).join(' • ')}
    </div>
  `;

  modal.classList.remove("hidden");
}

function closeFirstAidModal() {
  const modal = document.getElementById("firstaid-detail-modal");
  if (modal) modal.classList.add("hidden");
}

// ==========================================
// 3. Live Search Bar
// ==========================================
const searchInput = document.getElementById("search-input");
const searchClearBtn = document.getElementById("search-clear-btn");
const searchFeedback = document.getElementById("search-feedback");

if (searchInput) {
  searchInput.addEventListener("input", (e) => {
    const query = e.target.value.trim().toLowerCase();
    if (query.length > 0) {
      searchClearBtn.classList.remove("hidden");
    } else {
      searchClearBtn.classList.add("hidden");
    }
    filterFirstAidCards(query);
  });

  searchInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      triggerHeroSearch();
    } else if (e.key === "Escape") {
      clearSearch();
    }
  });
}

if (searchClearBtn) {
  searchClearBtn.addEventListener("click", () => {
    clearSearch();
  });
}

if (searchFeedback) {
  searchFeedback.addEventListener("click", (e) => {
    const result = e.target.closest("[data-search-result]");
    if (result) openFirstAidModal(result.dataset.searchResult);
  });
}

function clearSearch() {
  if (searchInput) {
    searchInput.value = "";
    if (searchClearBtn) searchClearBtn.classList.add("hidden");
  }
  if (searchFeedback) {
    searchFeedback.classList.add("hidden");
    searchFeedback.innerHTML = "";
  }
  if (searchInput) searchInput.setAttribute("aria-expanded", "false");
  searchResultLanguage = currentLang;
  renderFirstAidCards(getLocalizedProblems(currentLang));
}

function filterFirstAidCards(query) {
  const normalizedQuery = normalizeSymptomText(query);
  if (!normalizedQuery) {
    if (searchFeedback) {
      searchFeedback.classList.add("hidden");
      searchFeedback.innerHTML = "";
    }
    if (searchInput) searchInput.setAttribute("aria-expanded", "false");
    searchResultLanguage = currentLang;
    renderFirstAidCards(getLocalizedProblems(currentLang));
    return;
  }

  const analysis = analyzeSymptomDescription(query);
  const language = analysis.language || currentLang;
  searchResultLanguage = language;
  const supportedProblemIds = new Set(analysis.matchedCategories.map(category => SYMPTOM_CATEGORY_IDS[category]).filter(Boolean));
  const localizedProblems = getLocalizedProblems(language);
  const filtered = analysis.emergency
    ? []
    : supportedProblemIds.size
      ? localizedProblems.filter(item => supportedProblemIds.has(item.id))
      : localizedProblems.filter(item => {
        const textCorpus = normalizeSymptomText([
          item.title,
          item.category,
          item.summary,
          ...item.common_symptoms,
          ...item.immediate_steps,
          ...item.things_to_avoid,
          ...item.warning_signs,
          ...item.when_to_visit_doctor
        ].join(" "));
        return textCorpus.includes(normalizedQuery);
      });

  renderFirstAidCards(filtered, language);

  if (searchFeedback) {
    searchFeedback.classList.remove("hidden");
    if (searchInput) searchInput.setAttribute("aria-expanded", "true");
    const copy = getClassifierCopy(language);
    const resultsMarkup = analysis.emergency
      ? `<a href="#emergency" class="search-result-button text-red-700"><span class="block text-sm font-bold">${escapeHtml(copy.emergencyTitle)}</span><span class="block text-xs mt-0.5">${escapeHtml(copy.emergencyBody)}</span></a>`
      : filtered.length
        ? filtered.map((item) => `
            <button type="button" class="search-result-button" data-search-result="${escapeHtml(item.id)}">
              <span class="block text-sm font-bold text-slate-900">${escapeHtml(item.title)}</span>
              <span class="block text-xs text-slate-500 mt-0.5">${escapeHtml(item.summary)}</span>
            </button>
          `).join("")
        : `<p class="px-4 py-3 text-sm text-slate-600">${escapeHtml(copy.inconclusiveBody)}</p>`;

    searchFeedback.innerHTML = `
      <div class="search-results-panel">
        <p class="px-4 py-2.5 text-xs font-semibold text-slate-500 bg-slate-50 border-b border-slate-200">
          ${analysis.emergency ? escapeHtml(copy.emergencyTitle) : `${filtered.length} guide${filtered.length === 1 ? "" : "s"} matching “${escapeHtml(query)}”`}
        </p>
        ${resultsMarkup}
      </div>
    `;
  }
}

// ==========================================
// 4. Interactive Symptom Checker (Decision-Tree Engine)
// ==========================================
let wizardState = {
  step: 1,
  problemId: null,
  problemTitle: "",
  isSevere: false,
  isWorsening: false,
  redFlags: []
};

// Dynamically render the 8 problem selection cards in Question 1
function renderProblemSelectorGrid(filterQuery = "") {
  const grid = document.getElementById("problem-selector-grid");
  if (!grid) return;

  const problems = getLocalizedProblems(currentLang);
  const q = (filterQuery || "").trim().toLowerCase();

  const filtered = q ? problems.filter(p => {
    return p.title.toLowerCase().includes(q) ||
           p.category.toLowerCase().includes(q) ||
           p.summary.toLowerCase().includes(q) ||
           (p.common_symptoms && p.common_symptoms.some(s => s.toLowerCase().includes(q)));
  }) : problems;

  if (filtered.length === 0) {
    grid.innerHTML = `
      <div class="col-span-full py-6 text-center bg-slate-50 rounded-2xl border border-dashed border-slate-300">
        <i class="fa-solid fa-magnifying-glass text-xl text-slate-400 mb-2"></i>
        <p class="text-xs text-slate-600 font-semibold">No problem matches "${escapeHtml(filterQuery)}"</p>
        <button type="button" onclick="clearWizardProblemSearch()" class="mt-2 text-xs text-brand-600 font-bold underline">Show all 8 problems</button>
      </div>
    `;
    return;
  }

  grid.innerHTML = filtered.map(p => {
    const isSelected = wizardState.problemId === p.id;
    const selectedClasses = isSelected 
      ? "border-brand-600 bg-brand-50 ring-2 ring-brand-200" 
      : "border-slate-200 hover:border-brand-500 hover:bg-brand-50";
    return `
      <button type="button" 
              data-problem-id="${p.id}"
              onclick="selectProblem('${p.id}', '${escapeHtml(p.title)}', this)" 
              class="problem-opt-btn p-4 rounded-2xl border-2 ${selectedClasses} text-left transition flex flex-col items-center text-center group">
        <div class="w-12 h-12 rounded-xl ${p.bgIcon} ${p.iconColor} flex items-center justify-center text-xl mb-2 group-hover:scale-110 transition">
          <i class="fa-solid ${p.icon}"></i>
        </div>
        <span class="text-xs sm:text-sm font-bold text-slate-800 line-clamp-2">${p.title}</span>
      </button>
    `;
  }).join("");
}

function filterWizardProblems(query) {
  const clearBtn = document.getElementById("wizard-search-clear");
  if (clearBtn) {
    if (query && query.trim().length > 0) {
      clearBtn.classList.remove("hidden");
    } else {
      clearBtn.classList.add("hidden");
    }
  }
  renderProblemSelectorGrid(query);
}

function clearWizardProblemSearch() {
  const input = document.getElementById("wizard-problem-search");
  if (input) input.value = "";
  const clearBtn = document.getElementById("wizard-search-clear");
  if (clearBtn) clearBtn.classList.add("hidden");
  renderProblemSelectorGrid("");
}

function triggerHeroSearch() {
  const input = document.getElementById("search-input");
  const query = input ? input.value.trim() : "";
  if (query) {
    filterFirstAidCards(query);
    const targetSection = analyzeSymptomDescription(query).emergency
      ? document.getElementById("emergency")
      : document.getElementById("first-aid");
    if (targetSection) targetSection.scrollIntoView({ behavior: "smooth" });
    return;
  }

  const firstAidSection = document.getElementById("first-aid");
  if (firstAidSection) firstAidSection.scrollIntoView({ behavior: "smooth" });
}

function selectProblem(problemId, problemTitle, btnEl = null) {
  wizardState.problemId = problemId;
  wizardState.problemTitle = problemTitle;

  // Visual selection styling
  document.querySelectorAll(".problem-opt-btn").forEach(btn => {
    btn.classList.remove("border-brand-600", "bg-brand-50", "ring-2", "ring-brand-200");
  });
  const target = btnEl || (window.event ? window.event.currentTarget : null) || document.querySelector(`[data-problem-id="${problemId}"]`);
  if (target) {
    target.classList.add("border-brand-600", "bg-brand-50", "ring-2", "ring-brand-200");
  }

  const badge = document.getElementById("selected-problem-badge");
  if (badge) badge.textContent = `Selected: ${problemTitle}`;
  const warn = document.getElementById("step-1-warning");
  if (warn) warn.classList.add("hidden");

  // Move to Step 2 smoothly
  setTimeout(() => {
    goToStep(2);
  }, 220);
}

function selectSevere(val) {
  wizardState.isSevere = val;
  // If severe is true, advance to progression check or straight to red flags
  goToStep(3);
}

function selectWorsening(val) {
  wizardState.isWorsening = val;
  goToStep(4);
}

function goToStep(stepNum) {
  wizardState.step = stepNum;

  // Hide all steps
  document.getElementById("wizard-step-1").classList.add("hidden");
  document.getElementById("wizard-step-2").classList.add("hidden");
  document.getElementById("wizard-step-3").classList.add("hidden");
  document.getElementById("wizard-step-4").classList.add("hidden");
  document.getElementById("wizard-step-result").classList.add("hidden");

  // Update back button
  const backBtn = document.getElementById("wizard-back-btn");
  if (stepNum > 1 && stepNum <= 4) {
    backBtn.classList.remove("hidden");
  } else {
    backBtn.classList.add("hidden");
  }

  // Update Progress Bar
  const fill = document.getElementById("wizard-progress-fill");
  const percentText = document.getElementById("wizard-progress-percent");
  const label = document.getElementById("wizard-step-label");

  if (stepNum === 1) {
    document.getElementById("wizard-step-1").classList.remove("hidden");
    fill.style.width = "25%";
    percentText.textContent = "25%";
    label.textContent = "Step 1 of 4: Select Condition";
  } else if (stepNum === 2) {
    document.getElementById("wizard-step-2").classList.remove("hidden");
    fill.style.width = "50%";
    percentText.textContent = "50%";
    label.textContent = "Step 2 of 4: Severity Assessment";
  } else if (stepNum === 3) {
    document.getElementById("wizard-step-3").classList.remove("hidden");
    fill.style.width = "75%";
    percentText.textContent = "75%";
    label.textContent = "Step 3 of 4: Progression Check";
  } else if (stepNum === 4) {
    document.getElementById("wizard-step-4").classList.remove("hidden");
    fill.style.width = "90%";
    percentText.textContent = "90%";
    label.textContent = "Step 4 of 4: Red Flag Screen";
  } else if (stepNum === 5) {
    document.getElementById("wizard-step-result").classList.remove("hidden");
    fill.style.width = "100%";
    percentText.textContent = "100%";
    label.textContent = "Decision-Tree Guidance Complete";
  }
}

function wizardGoBack() {
  if (wizardState.step > 1) {
    goToStep(wizardState.step - 1);
  }
}

function resetWizard() {
  wizardState = {
    step: 1,
    problemId: null,
    problemTitle: "",
    isSevere: false,
    isWorsening: false,
    redFlags: []
  };

  // Reset checkboxes
  document.querySelectorAll(".rf-check").forEach(c => c.checked = false);
  document.querySelectorAll(".problem-opt-btn").forEach(btn => {
    btn.classList.remove("border-brand-600", "bg-brand-50", "ring-2", "ring-brand-200");
  });

  goToStep(1);
}

// Decision-Tree Evaluation Logic (IF-ELSE Tree)
function evaluateDecisionTree() {
  const checkedBoxes = Array.from(document.querySelectorAll(".rf-check:checked")).map(c => c.value);
  wizardState.redFlags = checkedBoxes;
  const hasRedFlags = checkedBoxes.length > 0;

  const resultContainer = document.getElementById("wizard-step-result");
  const localizedList = getLocalizedProblems(currentLang);
  const problemItem = localizedList.find(p => p.id === wizardState.problemId) || FIRST_AID_DATA.find(p => p.id === wizardState.problemId);
  const pTitle = problemItem ? problemItem.title : "Reported Problem";

  // Branch 1: IF serious warning signs are present -> IMMEDIATE EMERGENCY
  if (hasRedFlags) {
    resultContainer.innerHTML = `
      <div class="p-6 rounded-3xl bg-red-50 border-2 border-red-300">
        <div class="flex items-start gap-4 mb-4">
          <div class="w-14 h-14 rounded-2xl bg-red-600 text-white flex items-center justify-center text-2xl flex-shrink-0 animate-pulse">
            <i class="fa-solid fa-triangle-exclamation"></i>
          </div>
          <div>
            <span class="text-xs uppercase font-extrabold px-3 py-1 rounded-full bg-red-200 text-red-900 tracking-wider">
              Emergency Triage Alert
            </span>
            <h3 class="text-2xl font-black text-red-950 mt-1">
              Immediate Medical Attention Required
            </h3>
            <p class="text-xs text-red-700 mt-1">
              One or more critical red flags were identified for <strong>${pTitle}</strong>.
            </p>
          </div>
        </div>

        <div class="bg-white p-5 rounded-2xl border border-red-200 mb-5">
          <h4 class="text-sm font-bold text-red-900 mb-2">Immediate Safety Protocol:</h4>
          <ul class="space-y-2 text-xs sm:text-sm text-slate-700">
            <li class="flex items-start gap-2">
              <span class="text-red-600 font-bold">1.</span>
              <span><strong>Call 112 in India now.</strong> Ambulance service 108 varies by location; use 112 if unsure. Do not attempt to drive or walk alone.</span>
            </li>
            <li class="flex items-start gap-2">
              <span class="text-red-600 font-bold">2.</span>
              <span>Notify your <strong>Hostel Warden</strong>, Resident Assistant (RA), or roommate to assist you immediately.</span>
            </li>
            <li class="flex items-start gap-2">
              <span class="text-red-600 font-bold">3.</span>
              <span>Sit or lie comfortably in a supported position. Loosen any tight clothing around the neck and chest.</span>
            </li>
            <li class="flex items-start gap-2">
              <span class="text-red-600 font-bold">4.</span>
              <span>Keep your college identification card, medical records, or prescription inhalers/pens right beside you.</span>
            </li>
          </ul>
        </div>

        <div class="flex flex-wrap items-center gap-3">
          <a href="tel:112" class="px-6 py-3 rounded-xl bg-red-600 hover:bg-red-700 text-white font-bold text-sm shadow-md transition flex items-center gap-2">
            <i class="fa-solid fa-phone"></i> Dial 112 Now
          </a>
          <a href="tel:108" class="px-6 py-3 rounded-xl bg-red-800 hover:bg-red-900 text-white font-bold text-sm shadow-md transition flex items-center gap-2">
            <i class="fa-solid fa-ambulance"></i> Call 108 where available
          </a>
          <button onclick="resetWizard()" class="px-4 py-3 rounded-xl bg-white hover:bg-slate-100 text-slate-700 font-bold text-xs border border-slate-200 transition">
            Check Another Symptom
          </button>
        </div>
      </div>
    `;
    goToStep(5);
    return;
  }

  // Branch 2: IF severe = YES OR worsening = YES -> Medical Evaluation Recommended within 12-24h
  if (wizardState.isSevere || wizardState.isWorsening) {
    resultContainer.innerHTML = `
      <div class="p-6 rounded-3xl bg-amber-50 border-2 border-amber-300">
        <div class="flex items-start gap-4 mb-4">
          <div class="w-14 h-14 rounded-2xl bg-amber-500 text-white flex items-center justify-center text-2xl flex-shrink-0">
            <i class="fa-solid fa-user-doctor"></i>
          </div>
          <div>
            <span class="text-xs uppercase font-extrabold px-3 py-1 rounded-full bg-amber-200 text-amber-900 tracking-wider">
              Clinical Review Recommended
            </span>
            <h3 class="text-2xl font-black text-amber-950 mt-1">
              Visit Campus Health Clinic Within 12-24 Hours
            </h3>
            <p class="text-xs text-amber-800 mt-1">
              Symptoms for <strong>${pTitle}</strong> are reported as ${wizardState.isSevere ? 'severe' : ''} ${wizardState.isSevere && wizardState.isWorsening ? 'and' : ''} ${wizardState.isWorsening ? 'progressively worsening' : ''}.
            </p>
          </div>
        </div>

        <div class="bg-white p-5 rounded-2xl border border-amber-200 mb-5">
          <h4 class="text-sm font-bold text-slate-800 mb-2">Recommended Actions:</h4>
          <ul class="space-y-2 text-xs sm:text-sm text-slate-700">
            <li class="flex items-start gap-2">
              <span class="text-amber-600 font-bold">✓</span>
              <span>Apply basic first-aid protocol now to minimize discomfort.</span>
            </li>
            <li class="flex items-start gap-2">
              <span class="text-amber-600 font-bold">✓</span>
              <span>Inform your hostel roommate so someone is aware and checking on you.</span>
            </li>
            <li class="flex items-start gap-2">
              <span class="text-amber-600 font-bold">✓</span>
              <span>Visit your student health post or college doctor for examination.</span>
            </li>
            <li class="flex items-start gap-2">
              <span class="text-amber-600 font-bold">⚠</span>
              <span>If symptoms escalate suddenly (breathing difficulty, high fever > 103°F), treat as an emergency.</span>
            </li>
          </ul>
        </div>

        ${problemItem ? `
          <div class="mb-5 bg-white p-5 rounded-2xl border border-slate-200">
            <h4 class="text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">Initial First-Aid Steps:</h4>
            <ol class="space-y-1 text-xs text-slate-600 pl-4 list-decimal">
              ${problemItem.immediate_steps.map(s => `<li>${s}</li>`).join('')}
            </ol>
          </div>
        ` : ''}

        <div class="flex flex-wrap items-center gap-3">
          <a href="#first-aid" class="px-5 py-2.5 rounded-xl bg-amber-600 hover:bg-amber-700 text-white font-bold text-xs shadow-md transition">
            View Complete First Aid Guide
          </a>
          <button onclick="resetWizard()" class="px-4 py-2.5 rounded-xl bg-white hover:bg-slate-100 text-slate-700 font-bold text-xs border border-slate-200 transition">
            Check Another Symptom
          </button>
        </div>
      </div>
    `;
    goToStep(5);
    return;
  }

  // Branch 3: IF severe = NO AND worsening = NO -> Self-Care & Standard First Aid
  resultContainer.innerHTML = `
    <div class="p-6 rounded-3xl bg-emerald-50 border-2 border-emerald-300">
      <div class="flex items-start gap-4 mb-4">
        <div class="w-14 h-14 rounded-2xl bg-emerald-600 text-white flex items-center justify-center text-2xl flex-shrink-0">
          <i class="fa-solid fa-circle-check"></i>
        </div>
        <div>
          <span class="text-xs uppercase font-extrabold px-3 py-1 rounded-full bg-emerald-200 text-emerald-900 tracking-wider">
            Safe for First Aid & Self-Care
          </span>
          <h3 class="text-2xl font-black text-emerald-950 mt-1">
            Mild Condition – Follow Basic First Aid
          </h3>
          <p class="text-xs text-emerald-800 mt-1">
            Your condition for <strong>${pTitle}</strong> is mild and stable. Follow verified standard self-care.
          </p>
        </div>
      </div>

      <div class="bg-white p-5 rounded-2xl border border-emerald-200 mb-5">
        <h4 class="text-sm font-bold text-slate-900 mb-3 flex items-center gap-1.5">
          <i class="fa-solid fa-heart-pulse text-emerald-600"></i> Immediate Steps to Take:
        </h4>
        <div class="space-y-2">
          ${problemItem ? problemItem.immediate_steps.map((s, idx) => `
            <div class="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700">
              <span class="w-5 h-5 rounded-full bg-emerald-100 text-emerald-700 font-bold text-xs flex items-center justify-center flex-shrink-0 mt-0.5">
                ${idx + 1}
              </span>
              <span>${s}</span>
            </div>
          `).join('') : '<p class="text-xs text-slate-500">Rest, hydrate, and monitor your symptoms.</p>'}
        </div>
      </div>

      <div class="p-4 bg-white/80 rounded-2xl border border-emerald-100 text-xs text-emerald-900 mb-5">
        <strong>Monitoring Window:</strong> If condition does not begin improving within 24 to 48 hours or if new warning signs emerge, consult your campus clinic.
      </div>

      <div class="flex flex-wrap items-center gap-3">
        <button onclick="openFirstAidModal('${problemItem ? problemItem.id : ''}')" class="px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs shadow-md transition">
          <i class="fa-solid fa-print mr-1"></i> Print Instructions
        </button>
        <button onclick="resetWizard()" class="px-4 py-2.5 rounded-xl bg-white hover:bg-slate-100 text-slate-700 font-bold text-xs border border-slate-200 transition">
          Start New Check
        </button>
      </div>
    </div>
  `;
  goToStep(5);
}

// ==========================================
// 5. Machine Learning Symptom Classifier
// (Weighted client-side fallback + Flask model API)
// ==========================================

const MULTILINGUAL_SYMPTOM_ALIASES = {
  en: {
    "Minor Burns": ["burn", "burned", "burnt", "scald", "scalded", "kettle burn", "hot water burn", "skin is burning", "burning skin", "touched something hot"],
    "Cuts and Wounds": ["cut", "paper cut", "scrape", "scratch", "wound", "cut my finger", "bleeding from a cut", "got hurt"],
    Nosebleeds: ["nosebleed", "nose bleed", "nose is bleeding", "blood from my nose", "bleeding nose"],
    Fever: ["fever", "feverish", "temperature", "hot body", "body feels hot", "shivering with chills"],
    Headache: ["headache", "head ache", "head hurts", "head pain", "head is aching", "head paining", "head is pounding", "head has been pounding", "head pounding", "pounding head", "pounding headache", "throbbing pain in my head", "migraine"],
    Sprains: ["sprain", "sprained", "twisted ankle", "ankle twisted", "twisted my ankle", "wrist twisted", "joint swollen"],
    "Insect Bites": ["insect bite", "bug bite", "mosquito bite", "mosquito", "bee sting", "bee stung", "wasp sting", "wasp stung", "insect sting", "itching after a bite"],
    "Mild Diarrhoea": ["diarrhoea", "diarrhea", "loose motion", "loose motions", "loose stools", "watery stool", "watery stools", "frequent loose stools", "stomach upset and loose motion"]
  },
  hi: {
    "Minor Burns": ["जल गया", "जल गई", "जलन", "गरम पानी से जल", "हाथ जल गया", "jal gaya", "jal gayi", "haath jal gaya", "garam pani se jal"],
    "Cuts and Wounds": ["चोट लगी", "कट गया", "कट गई", "खून बह रहा", "चोट लग गई", "chot lagi", "kat gaya", "kat gayi", "khoon beh raha", "khoon nikal raha"],
    Nosebleeds: ["नकसीर", "नाक से खून", "नाक से खून बह", "naak se khoon", "naak se khun", "naak se khoon aa"],
    Fever: ["बुखार", "तेज बुखार", "शरीर गर्म", "बदन गरम", "ठंड लग रही", "bukhar", "tez bukhar", "badan garam", "shareer garam", "thand lag rahi"],
    Headache: ["सिरदर्द", "सिर दर्द", "सर दर्द", "माथे में दर्द", "sir dard", "sar dard", "matha dard"],
    Sprains: ["मोच", "पैर मुड़ गया", "पैर मुड़ गई", "टखना मुड़", "moch", "pair mud gaya", "pair mud gayi", "takna mud"],
    "Insect Bites": ["मच्छर ने काटा", "मच्छर का काटना", "कीड़े ने काटा", "कीड़े का काटना", "machhar ne kata", "machchar ne kata", "keede ne kata", "machhar ka kata"],
    "Mild Diarrhoea": ["दस्त", "दस्त लग", "पतले दस्त", "पेट खराब", "पेट चल रहा", "dast", "patle dast", "pet kharab", "pet chal raha", "loose motion"]
  },
  te: {
    "Minor Burns": ["కాలింది", "కాలిపోయింది", "చేయి కాలింది", "వేడి నీటితో కాలింది", "మంటగా ఉంది", "kaalindi", "cheyi kaalindi", "vedi neetito kaalindi"],
    "Cuts and Wounds": ["గాయం", "కోత", "కట్ అయింది", "రక్తం కారుతోంది", "చిన్న గాయం", "gaayam", "kotha", "cut ayindi", "raktam karutondi"],
    Nosebleeds: ["ముక్కు నుంచి రక్తం", "ముక్కు రక్తం", "ముక్కులో నుంచి రక్తం", "mukku nunchi raktam", "mukku raktham"],
    Fever: ["జ్వరం", "తీవ్ర జ్వరం", "ఒళ్ళు వేడిగా", "శరీరం వేడిగా", "చలి వణుకు", "jvaram", "teevra jvaram", "ollu vediga", "shareeram vediga"],
    Headache: ["తలనొప్పి", "తల నొప్పి", "తల నొప్పిగా", "నుదుటి నొప్పి", "talanoppi", "tala noppi", "tala noppiga"],
    Sprains: ["బెణుకు", "కాలు మడత", "చీలమండ మడత", "కాలు బెణికింది", "benuku", "kaalu madatha", "kaalu benikindi"],
    "Insect Bites": ["దోమ కాటు", "పురుగు కాటు", "తేనెటీగ కుట్టింది", "దోమ కుట్టింది", "doma kaatu", "purugu kaatu", "tenetiga kuttindi"],
    "Mild Diarrhoea": ["విరేచనాలు", "నీళ్ల విరేచనాలు", "కడుపు చెడింది", "లూజ్ మోషన్స్", "virechanalu", "neella virechanalu", "kadupu chedindi", "loose motions"]
  },
  ta: {
    "Minor Burns": ["சுட்டுவிட்டது", "கை சுட்டது", "சூடான நீரால் சுட்டது", "எரிச்சல்", "suttuvittathu", "kai suttathu", "soodana neeril suttathu"],
    "Cuts and Wounds": ["காயம்", "வெட்டுக்காயம்", "விரலில் வெட்டு", "ரத்தம் வருகிறது", "kaayam", "vettukkayam", "viralil vettu", "ratham varugirathu"],
    Nosebleeds: ["மூக்கில் ரத்தம்", "மூக்கிலிருந்து ரத்தம்", "மூக்கில் இரத்தம்", "mookil ratham", "mookilirunthu ratham"],
    Fever: ["காய்ச்சல்", "அதிக காய்ச்சல்", "உடம்பு சூடாக", "குளிர் நடுக்கம்", "kaichal", "adhiga kaichal", "udambu soodaga", "kulir nadukkam"],
    Headache: ["தலைவலி", "தலை வலி", "நெற்றியில் வலி", "thal vali", "thalai vali", "netriyil vali"],
    Sprains: ["சுளுக்கு", "கால் சுளுக்கு", "கணுக்கால் சுளுக்கு", "கால் மடங்கியது", "suluku", "kaal suluku", "kanukkal suluku"],
    "Insect Bites": ["கொசு கடி", "பூச்சி கடி", "தேனீ கொட்டியது", "கொசு கடித்தது", "kosu kadi", "poochi kadi", "theni kottiyathu"],
    "Mild Diarrhoea": ["வயிற்றுப்போக்கு", "தண்ணீர் வயிற்றுப்போக்கு", "வயிறு சரியில்லை", "loose motion", "vayitruppokku", "vayiru sari illai"]
  },
  kn: {
    "Minor Burns": ["ಸುಟ್ಟಿದೆ", "ಕೈ ಸುಟ್ಟಿದೆ", "ಬಿಸಿ ನೀರಿನಿಂದ ಸುಟ್ಟಿದೆ", "ಉರಿ ಆಗುತ್ತಿದೆ", "suttide", "kai suttide", "bisi neerinda suttide"],
    "Cuts and Wounds": ["ಗಾಯವಾಗಿದೆ", "ಕತ್ತರಿಸಿದೆ", "ಬೆರಳಿಗೆ ಗಾಯ", "ರಕ್ತ ಬರುತ್ತಿದೆ", "gaayavaagide", "kattarise", "beralige gaaya", "rakta baruttide"],
    Nosebleeds: ["ಮೂಗಿನಿಂದ ರಕ್ತ", "ಮೂಗಿನಲ್ಲಿ ರಕ್ತ", "ಮೂಗು ರಕ್ತಸ್ರಾವ", "moogininda rakta", "mooginalli rakta"],
    Fever: ["ಜ್ವರ", "ತೀವ್ರ ಜ್ವರ", "ದೇಹ ಬಿಸಿಯಾಗಿದೆ", "ಚಳಿ ನಡುಕ", "jvara", "teevra jvara", "deha bisiyagide", "chali naduka"],
    Headache: ["ತಲೆನೋವು", "ತಲೆ ನೋವು", "ಹಣೆಯ ನೋವು", "talenovu", "tale novu", "haneya novu"],
    Sprains: ["ಉಳುಕು", "ಕಾಲು ಉಳುಕಿದೆ", "ಕಣಕಾಲು ಉಳುಕು", "ಕಾಲು ಮಡಚಿದೆ", "uluku", "kaalu ulukide", "kanakaalu uluku"],
    "Insect Bites": ["ಸೊಳ್ಳೆ ಕಚ್ಚಿದೆ", "ಕೀಟ ಕಚ್ಚಿದೆ", "ಜೇನುನೊಣ ಕಚ್ಚಿದೆ", "ಸೊಳ್ಳೆ ಕಡಿತ", "solle kachide", "keeta kachide", "jenunona kachide"],
    "Mild Diarrhoea": ["ಭೇದಿ", "ಅತಿಸಾರ", "ನೀರಿನ ಭೇದಿ", "ಹೊಟ್ಟೆ ಸರಿಯಿಲ್ಲ", "bhedi", "atisara", "neerina bhedi", "hotte sari illa"]
  }
};

const MULTILINGUAL_EMERGENCY_ALIASES = {
  en: ["chest pain", "pain in chest", "pain in my chest", "chest hurts", "chest pressure", "pressure in chest", "pressure in my chest", "chest tightness", "tightness in my chest", "crushing chest", "cannot breathe", "can't breathe", "unable to breathe", "difficulty breathing", "severe breathing difficulty", "shortness of breath", "breathless", "gasping for air", "struggling to breathe", "breathing stopped", "unconscious", "passed out", "not waking up", "fainted and not responding", "heavy bleeding", "bleeding heavily", "uncontrolled bleeding", "severe bleeding", "bleeding will not stop", "bleeding won't stop", "spurting blood", "gushing blood", "throat closing", "swollen throat", "swollen tongue", "blue lips", "face drooping", "one side weakness", "weakness on one side", "sudden weakness on one side", "stroke", "slurred speech", "104 f", "temperature above 104", "severe head injury", "stiff neck with high fever", "chemical burn", "electrical burn", "open fracture", "bone sticking out", "arterial bleeding", "coughing blood", "vomiting blood", "anaphylaxis", "severe allergic reaction", "seizure", "convulsion", "object stuck in eye", "object stuck in my eye", "object is stuck in my eye", "something embedded in eye", "something embedded in my eye", "something is embedded in my eye", "eye was pierced", "eye has been pierced", "eye puncture"],
  hi: ["सीने में दर्द", "छाती में दर्द", "सांस नहीं आ रही", "सांस लेने में तकलीफ", "सांस लेने में दिक्कत", "बेहोश", "होश नहीं", "बहुत खून बह", "खून नहीं रुक", "चेहरा टेढ़ा", "बोलने में अचानक दिक्कत", "रासायनिक जलन", "विद्युत से जलना", "seene me dard", "chhati me dard", "saans nahi aa", "saans lene me dikkat", "behosh", "hosh nahi", "khoon nahi ruk"],
  te: ["ఛాతీ నొప్పి", "ఊపిరి ఆడటం లేదు", "శ్వాస తీసుకోలేక", "శ్వాస తీసుకోవడంలో ఇబ్బంది", "స్పృహ కోల్పోయ", "అపస్మారక", "రక్తస్రావం ఆగడం లేదు", "ముఖం వంకర", "మాట్లాడలేక", "రసాయన కాలిన గాయం", "chaati noppi", "oopiri aadatam ledu", "swaasa teesukoleka", "spruha kolpoya"],
  ta: ["நெஞ்சு வலி", "மூச்சு விட முடியவில்லை", "மூச்சு திணறல்", "மூச்சு விடுவதில் சிரமம்", "நினைவிழந்த", "ரத்தம் நிற்கவில்லை", "முகம் கோணல்", "பேச முடியவில்லை", "ரசாயன தீக்காயம்", "nenju vali", "moochu vida mudiyavillai", "moochu thinral", "ninaivizhantha"],
  kn: ["ಎದೆ ನೋವು", "ಉಸಿರಾಡಲು ಆಗುತ್ತಿಲ್ಲ", "ಉಸಿರಾಟದ ತೊಂದರೆ", "ಉಸಿರಾಡಲು ಕಷ್ಟ", "ಪ್ರಜ್ಞೆ ತಪ್ಪಿ", "ರಕ್ತಸ್ರಾವ ನಿಲ್ಲುತ್ತಿಲ್ಲ", "ಮುಖ ಓರೆಯಾಗಿದೆ", "ಮಾತು ತೊದಲುತ್ತಿದೆ", "ರಾಸಾಯನಿಕ ಸುಟ್ಟ ಗಾಯ", "ede novu", "usiraadalu aaguttilla", "usiraatada tondare", "prajne tappi"]
};

const SYMPTOM_FUZZY_TERMS = {
  "Minor Burns": ["burn", "scald", "blister"],
  "Cuts and Wounds": ["wound", "bleeding", "scrape"],
  Nosebleeds: ["nosebleed", "nostril"],
  Fever: ["fever", "feverish", "temperature", "shivering"],
  Headache: ["headache", "migraine", "throbbing"],
  Sprains: ["sprain", "sprained", "swelling", "ankle"],
  "Insect Bites": ["mosquito", "insect", "itching"],
  "Mild Diarrhoea": ["diarrhea", "diarrhoea", "watery"]
};

const SYMPTOM_CANONICAL_TERMS = {
  "Minor Burns": "burn hot water scald skin blister",
  "Cuts and Wounds": "cut wound scrape bleeding paper cut",
  Nosebleeds: "nosebleed bleeding nose nostril",
  Fever: "fever temperature chills shivering",
  Headache: "headache migraine head pain",
  Sprains: "sprain twisted ankle joint swelling",
  "Insect Bites": "insect bite mosquito bee sting itching",
  "Mild Diarrhoea": "diarrhea loose motion watery stool stomach"
};

const SYMPTOM_CATEGORY_IDS = {
  "Minor Burns": "minor-burns",
  "Cuts and Wounds": "cuts-and-wounds",
  Nosebleeds: "nosebleeds",
  Fever: "fever",
  Headache: "headache",
  Sprains: "sprains",
  "Insect Bites": "insect-bites",
  "Mild Diarrhoea": "mild-diarrhoea"
};

const CLASSIFIER_COPY = {
  en: {
    clearFilter: "Clear Search Filter",
    classifierLabel: "Describe your symptoms in your own words:",
    classifierPlaceholder: "Describe what you feel in any language. Simple words are okay.",
    classifierHelp: "Use everyday words in English, Hindi, Telugu, Tamil, or Kannada. Mention where it hurts and what happened. Voice recognition uses your browser's speech service and privacy settings.",
    micPrivacy: "Voice recognition uses your browser's speech service and privacy settings.",
    searchMicLabel: "Search by voice",
    classifierMicLabel: "Describe symptoms by voice",
    micSearchReady: "Tap the microphone and describe what you want to find.",
    micClassifierReady: "Tap the microphone and describe your symptoms.",
    micListening: "Listening… speak clearly in the selected language.",
    micUnsupported: "Voice input is not supported in this browser. You can type instead.",
    micDenied: "Microphone access was denied. Allow microphone access in browser settings, then try again.",
    micNetwork: "Speech recognition needs a network connection. You can type your symptoms instead.",
    micNoSpeech: "No speech was detected. Tap the microphone and try again.",
    micError: "Could not start voice input. Check microphone permission or type your symptoms.",
    emptyInput: "Please describe your symptoms first.",
    inconclusiveAction: "Ask your hostel warden or campus health centre for help. For a severe emergency in India, call 112.",
    running: "Analyzing…",
    classify: "Analyze & Classify",
    resultTitle: "Possible First-Aid Topic Match",
    confidence: "Match score out of 100 (not accuracy or probability)",
    languageMatch: "Language-assisted match score (not accuracy)",
    guidance: "Educational First-Aid Guidance",
    alternatives: "Other possible matches:",
    disclaimer: "Educational guidance only. This is not a diagnosis or prescription.",
    inconclusiveTitle: "A little more information will help.",
    inconclusiveBody: "Tell us your main symptom, where it is, and when it started. You can write in English, Hindi, Telugu, Tamil, or Kannada.",
    emergencyTitle: "Possible emergency",
    emergencyBody: "Get emergency medical help now. Call 112 in India. Ambulance service 108 availability varies by location; use 112 if unsure. Do not wait for this tool."
  },
  hi: {
    clearFilter: "खोज हटाएं",
    classifierLabel: "अपने लक्षण आसान शब्दों में बताएं:",
    classifierPlaceholder: "जो महसूस हो रहा है, किसी भी भाषा में आसान शब्दों में लिखें।",
    classifierHelp: "हिंदी या अंग्रेज़ी में लिखें। दर्द कहां है और क्या हुआ, यह बताएं। आवाज़ पहचान आपके ब्राउज़र की सेवा और गोपनीयता सेटिंग पर निर्भर करती है।",
    micPrivacy: "आवाज़ पहचान आपके ब्राउज़र की सेवा और गोपनीयता सेटिंग पर निर्भर करती है।",
    searchMicLabel: "बोलकर खोजें",
    classifierMicLabel: "बोलकर लक्षण बताएं",
    micSearchReady: "माइक दबाकर बताएं कि आप क्या खोज रहे हैं।",
    micClassifierReady: "माइक दबाकर अपने लक्षण बताएं।",
    micListening: "सुन रहे हैं… चुनी हुई भाषा में साफ़ बोलें।",
    micUnsupported: "इस ब्राउज़र में आवाज़ से लिखना उपलब्ध नहीं है। आप टाइप कर सकते हैं।",
    micDenied: "माइक की अनुमति नहीं मिली। ब्राउज़र सेटिंग में अनुमति देकर फिर कोशिश करें।",
    micNetwork: "आवाज़ पहचानने के लिए इंटरनेट चाहिए। आप लक्षण टाइप कर सकते हैं।",
    micNoSpeech: "आवाज़ नहीं मिली। माइक दबाकर फिर बोलें।",
    micError: "आवाज़ शुरू नहीं हो सकी। माइक की अनुमति जांचें या लक्षण टाइप करें।",
    emptyInput: "पहले अपने लक्षण बताएं।",
    inconclusiveAction: "हॉस्टल वार्डन या कैंपस स्वास्थ्य केंद्र से मदद लें। भारत में गंभीर आपात स्थिति में 112 पर कॉल करें।",
    running: "जांच हो रही है…",
    classify: "लक्षण जांचें",
    resultTitle: "संभावित प्राथमिक उपचार विषय",
    confidence: "मॉडल मिलान स्कोर (नैदानिक संभावना नहीं)",
    languageMatch: "आपकी भाषा के शब्दों से मिला लक्षण",
    guidance: "शैक्षिक प्राथमिक उपचार",
    alternatives: "अन्य संभावित मिलान:",
    disclaimer: "यह केवल शैक्षिक जानकारी है, निदान या दवा की सलाह नहीं।",
    inconclusiveTitle: "थोड़ी और जानकारी से मदद मिलेगी।",
    inconclusiveBody: "मुख्य लक्षण, उसका स्थान और शुरू होने का समय बताएं।",
    emergencyTitle: "संभावित आपात स्थिति",
    emergencyBody: "अभी आपातकालीन चिकित्सा सहायता लें। भारत में 112 पर कॉल करें। 108 एम्बुलेंस सेवा की उपलब्धता स्थान के अनुसार बदलती है। इस टूल का इंतज़ार न करें।"
  },
  te: {
    clearFilter: "శోధనను తీసివేయండి",
    classifierLabel: "మీ లక్షణాలను మీ మాటల్లో వివరించండి:",
    classifierPlaceholder: "మీకు ఎలా అనిపిస్తుందో ఏ భాషలోనైనా సులభంగా రాయండి.",
    classifierHelp: "తెలుగు లేదా ఇంగ్లీష్‌లో రాయండి. ఎక్కడ నొప్పి ఉంది, ఏమి జరిగిందో చెప్పండి. వాయిస్ గుర్తింపు మీ బ్రౌజర్ సేవ మరియు గోప్యత సెట్టింగ్స్‌పై ఆధారపడి ఉంటుంది.",
    micPrivacy: "వాయిస్ గుర్తింపు మీ బ్రౌజర్ సేవ మరియు గోప్యత సెట్టింగ్స్‌పై ఆధారపడి ఉంటుంది.",
    searchMicLabel: "వాయిస్‌తో వెతకండి",
    classifierMicLabel: "వాయిస్‌తో లక్షణాలను చెప్పండి",
    micSearchReady: "మైక్ నొక్కి మీకు కావాల్సిన సమాచారాన్ని చెప్పండి.",
    micClassifierReady: "మైక్ నొక్కి మీ లక్షణాలను వివరించండి.",
    micListening: "వింటున్నాము… ఎంచుకున్న భాషలో స్పష్టంగా మాట్లాడండి.",
    micUnsupported: "ఈ బ్రౌజర్‌లో వాయిస్ టైపింగ్ లేదు. బదులుగా టైప్ చేయండి.",
    micDenied: "మైక్రోఫోన్ అనుమతి లేదు. బ్రౌజర్ సెట్టింగ్స్‌లో అనుమతించి మళ్లీ ప్రయత్నించండి.",
    micNetwork: "వాయిస్ గుర్తింపుకు ఇంటర్నెట్ అవసరం. లక్షణాలను టైప్ చేయవచ్చు.",
    micNoSpeech: "మాట వినిపించలేదు. మైక్ నొక్కి మళ్లీ ప్రయత్నించండి.",
    micError: "వాయిస్ ప్రారంభం కాలేదు. మైక్ అనుమతి చూడండి లేదా టైప్ చేయండి.",
    emptyInput: "ముందుగా మీ లక్షణాలను వివరించండి.",
    inconclusiveAction: "హాస్టల్ వార్డెన్ లేదా క్యాంపస్ ఆరోగ్య కేంద్రాన్ని సంప్రదించండి. భారతదేశంలో అత్యవసర పరిస్థితికి 112కు కాల్ చేయండి.",
    running: "విశ్లేషిస్తోంది…",
    classify: "లక్షణాలను చూడండి",
    resultTitle: "సంభావ్య ప్రథమ చికిత్స అంశం",
    confidence: "మోడల్ సరిపోలిక స్కోరు (వైద్య సంభావ్యత కాదు)",
    languageMatch: "మీ భాషలోని పదాలతో లక్షణం సరిపోలింది",
    guidance: "విద్యా ప్రయోజనాల ప్రథమ చికిత్స",
    alternatives: "ఇతర అవకాశాలు:",
    disclaimer: "ఇది విద్యా సమాచారం మాత్రమే; వైద్య నిర్ధారణ లేదా మందుల సలహా కాదు.",
    inconclusiveTitle: "మరింత సమాచారం సహాయపడుతుంది.",
    inconclusiveBody: "ప్రధాన లక్షణం, అది ఎక్కడ ఉంది, ఎప్పుడు మొదలైందో చెప్పండి.",
    emergencyTitle: "అత్యవసర పరిస్థితి కావచ్చు",
    emergencyBody: "వెంటనే అత్యవసర వైద్య సహాయం పొందండి. భారతదేశంలో 112కు కాల్ చేయండి. 108 అంబులెన్స్ సేవ ప్రాంతాన్ని బట్టి మారుతుంది. ఈ సాధనం కోసం వేచి ఉండకండి."
  },
  ta: {
    clearFilter: "தேடலை நீக்கவும்",
    classifierLabel: "உங்கள் அறிகுறிகளை எளிய சொற்களில் விவரிக்கவும்:",
    classifierPlaceholder: "உங்களுக்கு எப்படி இருக்கிறது என்பதை எந்த மொழியிலும் எளிய சொற்களில் எழுதுங்கள்.",
    classifierHelp: "தமிழ் அல்லது ஆங்கிலத்தில் எழுதுங்கள். எங்கு வலிக்கிறது, என்ன நடந்தது என்று கூறுங்கள். குரல் அறிதல் உங்கள் உலாவியின் சேவை மற்றும் தனியுரிமை அமைப்புகளைப் பயன்படுத்தும்.",
    micPrivacy: "குரல் அறிதல் உங்கள் உலாவியின் சேவை மற்றும் தனியுரிமை அமைப்புகளைப் பயன்படுத்தும்.",
    searchMicLabel: "குரலில் தேடுங்கள்",
    classifierMicLabel: "குரலில் அறிகுறிகளைச் சொல்லுங்கள்",
    micSearchReady: "மைக்ரோஃபோனை அழுத்தி உங்களுக்குத் தேவையானதைச் சொல்லுங்கள்.",
    micClassifierReady: "மைக்ரோஃபோனை அழுத்தி உங்கள் அறிகுறிகளைச் சொல்லுங்கள்.",
    micListening: "கேட்கிறது… தேர்ந்தெடுத்த மொழியில் தெளிவாகப் பேசுங்கள்.",
    micUnsupported: "இந்த உலாவியில் குரல் உள்ளீடு இல்லை. தட்டச்சு செய்யலாம்.",
    micDenied: "மைக்ரோஃபோன் அனுமதி இல்லை. உலாவி அமைப்பில் அனுமதித்து மீண்டும் முயற்சிக்கவும்.",
    micNetwork: "குரல் அறிதலுக்கு இணைய இணைப்பு தேவை. அறிகுறிகளைத் தட்டச்சு செய்யலாம்.",
    micNoSpeech: "குரல் கேட்கவில்லை. மைக்ரோஃபோனை அழுத்தி மீண்டும் பேசுங்கள்.",
    micError: "குரல் உள்ளீட்டைத் தொடங்க முடியவில்லை. அனுமதியைச் சரிபார்க்கவும் அல்லது தட்டச்சு செய்யவும்.",
    emptyInput: "முதலில் உங்கள் அறிகுறிகளை விவரிக்கவும்.",
    inconclusiveAction: "விடுதி பொறுப்பாளர் அல்லது கல்லூரி சுகாதார மையத்தை அணுகவும். இந்தியாவில் அவசரநிலையில் 112-ஐ அழைக்கவும்.",
    running: "ஆய்வு செய்கிறது…",
    classify: "அறிகுறிகளைப் பார்க்கவும்",
    resultTitle: "சாத்தியமான முதலுதவி தலைப்பு",
    confidence: "மாதிரி பொருத்த மதிப்பெண் (மருத்துவ நிகழ்தகவு அல்ல)",
    languageMatch: "உங்கள் மொழிச் சொற்களுடன் அறிகுறி பொருந்தியது",
    guidance: "கல்விக்கான முதலுதவி வழிகாட்டல்",
    alternatives: "மற்ற சாத்தியமான பொருத்தங்கள்:",
    disclaimer: "இது கல்வித் தகவல் மட்டுமே; மருத்துவ நோயறிதலோ மருந்து ஆலோசனையோ அல்ல.",
    inconclusiveTitle: "சிறிது கூடுதல் தகவல் உதவும்.",
    inconclusiveBody: "முக்கிய அறிகுறி, அது இருக்கும் இடம், எப்போது தொடங்கியது என்பதைச் சொல்லுங்கள்.",
    emergencyTitle: "அவசரநிலையாக இருக்கலாம்",
    emergencyBody: "உடனடியாக அவசர மருத்துவ உதவியைப் பெறுங்கள். இந்தியாவில் 112-ஐ அழைக்கவும். 108 ஆம்புலன்ஸ் சேவை இடத்தைப் பொறுத்து மாறலாம். இந்தக் கருவிக்காகக் காத்திருக்க வேண்டாம்."
  },
  kn: {
    clearFilter: "ಹುಡುಕಾಟವನ್ನು ತೆರವುಗೊಳಿಸಿ",
    classifierLabel: "ನಿಮ್ಮ ಲಕ್ಷಣಗಳನ್ನು ಸರಳ ಪದಗಳಲ್ಲಿ ವಿವರಿಸಿ:",
    classifierPlaceholder: "ನಿಮಗೆ ಹೇಗನಿಸುತ್ತಿದೆ ಎಂದು ಯಾವುದೇ ಭಾಷೆಯಲ್ಲಿ ಸರಳವಾಗಿ ಬರೆಯಿರಿ.",
    classifierHelp: "ಕನ್ನಡ ಅಥವಾ ಇಂಗ್ಲಿಷ್‌ನಲ್ಲಿ ಬರೆಯಿರಿ. ಎಲ್ಲಿ ನೋವು ಇದೆ ಮತ್ತು ಏನಾಯಿತು ಎಂದು ತಿಳಿಸಿ. ಧ್ವನಿ ಗುರುತಿಸುವಿಕೆ ನಿಮ್ಮ ಬ್ರೌಸರ್ ಸೇವೆ ಮತ್ತು ಗೌಪ್ಯತೆ ಸೆಟ್ಟಿಂಗ್‌ಗಳನ್ನು ಬಳಸುತ್ತದೆ.",
    micPrivacy: "ಧ್ವನಿ ಗುರುತಿಸುವಿಕೆ ನಿಮ್ಮ ಬ್ರೌಸರ್ ಸೇವೆ ಮತ್ತು ಗೌಪ್ಯತೆ ಸೆಟ್ಟಿಂಗ್‌ಗಳನ್ನು ಬಳಸುತ್ತದೆ.",
    searchMicLabel: "ಧ್ವನಿಯಿಂದ ಹುಡುಕಿ",
    classifierMicLabel: "ಧ್ವನಿಯಿಂದ ಲಕ್ಷಣಗಳನ್ನು ತಿಳಿಸಿ",
    micSearchReady: "ಮೈಕ್ ಒತ್ತಿ ನಿಮಗೆ ಬೇಕಾದ ವಿಷಯವನ್ನು ಹೇಳಿ.",
    micClassifierReady: "ಮೈಕ್ ಒತ್ತಿ ನಿಮ್ಮ ಲಕ್ಷಣಗಳನ್ನು ವಿವರಿಸಿ.",
    micListening: "ಕೇಳುತ್ತಿದ್ದೇವೆ… ಆಯ್ಕೆ ಮಾಡಿದ ಭಾಷೆಯಲ್ಲಿ ಸ್ಪಷ್ಟವಾಗಿ ಮಾತನಾಡಿ.",
    micUnsupported: "ಈ ಬ್ರೌಸರ್‌ನಲ್ಲಿ ಧ್ವನಿ ಟೈಪಿಂಗ್ ಲಭ್ಯವಿಲ್ಲ. ಬದಲಿಗೆ ಟೈಪ್ ಮಾಡಿ.",
    micDenied: "ಮೈಕ್ರೊಫೋನ್ ಅನುಮತಿ ಸಿಕ್ಕಿಲ್ಲ. ಬ್ರೌಸರ್ ಸೆಟ್ಟಿಂಗ್‌ನಲ್ಲಿ ಅನುಮತಿಸಿ ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.",
    micNetwork: "ಧ್ವನಿ ಗುರುತಿಸಲು ಇಂಟರ್ನೆಟ್ ಅಗತ್ಯವಿದೆ. ಲಕ್ಷಣಗಳನ್ನು ಟೈಪ್ ಮಾಡಬಹುದು.",
    micNoSpeech: "ಧ್ವನಿ ಕೇಳಿಸಲಿಲ್ಲ. ಮೈಕ್ ಒತ್ತಿ ಮತ್ತೆ ಮಾತನಾಡಿ.",
    micError: "ಧ್ವನಿ ಇನ್‌ಪುಟ್ ಪ್ರಾರಂಭವಾಗಲಿಲ್ಲ. ಅನುಮತಿ ಪರಿಶೀಲಿಸಿ ಅಥವಾ ಟೈಪ್ ಮಾಡಿ.",
    emptyInput: "ಮೊದಲು ನಿಮ್ಮ ಲಕ್ಷಣಗಳನ್ನು ವಿವರಿಸಿ.",
    inconclusiveAction: "ಹಾಸ್ಟೆಲ್ ವಾರ್ಡನ್ ಅಥವಾ ಕ್ಯಾಂಪಸ್ ಆರೋಗ್ಯ ಕೇಂದ್ರವನ್ನು ಸಂಪರ್ಕಿಸಿ. ಭಾರತದಲ್ಲಿ ತುರ್ತು ಪರಿಸ್ಥಿತಿಗೆ 112ಕ್ಕೆ ಕರೆ ಮಾಡಿ.",
    running: "ವಿಶ್ಲೇಷಿಸಲಾಗುತ್ತಿದೆ…",
    classify: "ಲಕ್ಷಣಗಳನ್ನು ಪರಿಶೀಲಿಸಿ",
    resultTitle: "ಸಂಭಾವ್ಯ ಪ್ರಥಮ ಚಿಕಿತ್ಸೆಯ ವಿಷಯ",
    confidence: "ಮಾದರಿ ಹೊಂದಾಣಿಕೆ ಅಂಕ (ವೈದ್ಯಕೀಯ ಸಂಭವನೀಯತೆ ಅಲ್ಲ)",
    languageMatch: "ನಿಮ್ಮ ಭಾಷೆಯ ಪದಗಳಿಗೆ ಹೊಂದಿದ ಲಕ್ಷಣ",
    guidance: "ಶೈಕ್ಷಣಿಕ ಪ್ರಥಮ ಚಿಕಿತ್ಸಾ ಮಾರ್ಗದರ್ಶನ",
    alternatives: "ಇತರ ಸಾಧ್ಯತೆಗಳು:",
    disclaimer: "ಇದು ಶೈಕ್ಷಣಿಕ ಮಾಹಿತಿ ಮಾತ್ರ; ವೈದ್ಯಕೀಯ ರೋಗನಿರ್ಣಯ ಅಥವಾ ಔಷಧ ಸಲಹೆಯಲ್ಲ.",
    inconclusiveTitle: "ಇನ್ನಷ್ಟು ಮಾಹಿತಿ ಸಹಾಯ ಮಾಡುತ್ತದೆ.",
    inconclusiveBody: "ಮುಖ್ಯ ಲಕ್ಷಣ, ಅದರ ಸ್ಥಳ ಮತ್ತು ಅದು ಯಾವಾಗ ಪ್ರಾರಂಭವಾಯಿತು ಎಂದು ತಿಳಿಸಿ.",
    emergencyTitle: "ತುರ್ತು ಪರಿಸ್ಥಿತಿ ಇರಬಹುದು",
    emergencyBody: "ತಕ್ಷಣ ತುರ್ತು ವೈದ್ಯಕೀಯ ಸಹಾಯ ಪಡೆಯಿರಿ. ಭಾರತದಲ್ಲಿ 112ಕ್ಕೆ ಕರೆ ಮಾಡಿ. 108 ಆಂಬ್ಯುಲೆನ್ಸ್ ಸೇವೆ ಸ್ಥಳದಿಂದ ಸ್ಥಳಕ್ಕೆ ಬದಲಾಗುತ್ತದೆ. ಈ ಉಪಕರಣಕ್ಕಾಗಿ ಕಾಯಬೇಡಿ."
  }
};

const CLASSIFIER_RESULT_COPY = {
  en: {
    healthIssue: "Identified health issue",
    classificationConfidence: "Classification confidence",
    high: "High classification confidence",
    good: "Good classification confidence",
    uncertain: "Uncertain classification — please answer the follow-up",
    insufficient: "Insufficient information — please clarify",
    category: "Category",
    riskLevel: "Risk level",
    recognizedSymptoms: "Recognized symptoms",
    firstAid: "Possible first aid",
    doNot: "What NOT to do",
    doctor: "When to seek medical care",
    followUp: "Follow-up question",
    emergency: "Possible emergency — act now",
    call112: "Call 112 now",
    scoreNote: "This score reflects text classification only. It is not a diagnosis, medical probability, or measure of injury severity.",
    moreDetails: "Please describe the main symptom, where it is, and when it started."
  },
  hi: {
    healthIssue: "पहचानी गई स्वास्थ्य समस्या",
    classificationConfidence: "वर्गीकरण का विश्वास स्तर",
    high: "उच्च वर्गीकरण विश्वास",
    good: "अच्छा वर्गीकरण विश्वास",
    uncertain: "वर्गीकरण अनिश्चित — कृपया आगे के प्रश्न का उत्तर दें",
    insufficient: "जानकारी कम है — कृपया स्पष्ट करें",
    category: "श्रेणी",
    riskLevel: "जोखिम स्तर",
    recognizedSymptoms: "पहचाने गए लक्षण",
    firstAid: "संभावित प्राथमिक उपचार",
    doNot: "क्या न करें",
    doctor: "चिकित्सा सहायता कब लें",
    followUp: "आगे का प्रश्न",
    emergency: "संभावित आपात स्थिति — अभी कार्रवाई करें",
    call112: "अभी 112 पर कॉल करें",
    scoreNote: "यह स्कोर केवल पाठ वर्गीकरण दर्शाता है। यह निदान, चिकित्सा संभावना या चोट की गंभीरता का माप नहीं है।",
    moreDetails: "मुख्य लक्षण, उसका स्थान और शुरू होने का समय बताएं।"
  },
  te: {
    healthIssue: "గుర్తించిన ఆరోగ్య సమస్య",
    classificationConfidence: "వర్గీకరణ నమ్మకం",
    high: "అధిక వర్గీకరణ నమ్మకం",
    good: "మంచి వర్గీకరణ నమ్మకం",
    uncertain: "వర్గీకరణ అనిశ్చితం — దయచేసి తదుపరి ప్రశ్నకు సమాధానం ఇవ్వండి",
    insufficient: "సమాచారం సరిపోలేదు — మరింత వివరించండి",
    category: "వర్గం",
    riskLevel: "ప్రమాద స్థాయి",
    recognizedSymptoms: "గుర్తించిన లక్షణాలు",
    firstAid: "సంభావ్య ప్రథమ చికిత్స",
    doNot: "చేయకూడనివి",
    doctor: "వైద్య సహాయం ఎప్పుడు పొందాలి",
    followUp: "తదుపరి ప్రశ్న",
    emergency: "అత్యవసర పరిస్థితి కావచ్చు — వెంటనే చర్య తీసుకోండి",
    call112: "ఇప్పుడే 112కు కాల్ చేయండి",
    scoreNote: "ఈ స్కోరు వచన వర్గీకరణను మాత్రమే సూచిస్తుంది. ఇది వైద్య నిర్ధారణ, సంభావ్యత లేదా గాయం తీవ్రత కాదు.",
    moreDetails: "ప్రధాన లక్షణం, అది ఎక్కడ ఉంది, ఎప్పుడు మొదలైందో వివరించండి."
  },
  ta: {
    healthIssue: "கண்டறியப்பட்ட உடல்நலப் பிரச்சினை",
    classificationConfidence: "வகைப்பாட்டு நம்பிக்கை",
    high: "உயர் வகைப்பாட்டு நம்பிக்கை",
    good: "நல்ல வகைப்பாட்டு நம்பிக்கை",
    uncertain: "வகைப்பாடு உறுதியில்லை — தொடர்க் கேள்விக்கு பதிலளிக்கவும்",
    insufficient: "தகவல் போதவில்லை — மேலும் தெளிவுபடுத்தவும்",
    category: "வகை",
    riskLevel: "ஆபத்து நிலை",
    recognizedSymptoms: "அடையாளம் காணப்பட்ட அறிகுறிகள்",
    firstAid: "சாத்தியமான முதலுதவி",
    doNot: "செய்யக்கூடாதவை",
    doctor: "மருத்துவ உதவியை எப்போது பெறுவது",
    followUp: "தொடர்க் கேள்வி",
    emergency: "அவசரநிலையாக இருக்கலாம் — உடனே செயல்படுங்கள்",
    call112: "இப்போதே 112-ஐ அழைக்கவும்",
    scoreNote: "இந்த மதிப்பெண் உரை வகைப்பாட்டை மட்டுமே குறிக்கிறது. இது நோயறிதல், மருத்துவ நிகழ்தகவு அல்லது காயத்தின் தீவிரம் அல்ல.",
    moreDetails: "முக்கிய அறிகுறி, அது இருக்கும் இடம், எப்போது தொடங்கியது என்பதைச் சொல்லுங்கள்."
  },
  kn: {
    healthIssue: "ಗುರುತಿಸಿದ ಆರೋಗ್ಯ ಸಮಸ್ಯೆ",
    classificationConfidence: "ವರ್ಗೀಕರಣ ವಿಶ್ವಾಸ",
    high: "ಹೆಚ್ಚಿನ ವರ್ಗೀಕರಣ ವಿಶ್ವಾಸ",
    good: "ಉತ್ತಮ ವರ್ಗೀಕರಣ ವಿಶ್ವಾಸ",
    uncertain: "ವರ್ಗೀಕರಣ ಖಚಿತವಿಲ್ಲ — ದಯವಿಟ್ಟು ಮುಂದಿನ ಪ್ರಶ್ನೆಗೆ ಉತ್ತರಿಸಿ",
    insufficient: "ಮಾಹಿತಿ ಸಾಕಾಗಿಲ್ಲ — ದಯವಿಟ್ಟು ಸ್ಪಷ್ಟಪಡಿಸಿ",
    category: "ವರ್ಗ",
    riskLevel: "ಅಪಾಯದ ಮಟ್ಟ",
    recognizedSymptoms: "ಗುರುತಿಸಿದ ಲಕ್ಷಣಗಳು",
    firstAid: "ಸಂಭಾವ್ಯ ಪ್ರಥಮ ಚಿಕಿತ್ಸೆ",
    doNot: "ಮಾಡಬಾರದದ್ದು",
    doctor: "ವೈದ್ಯಕೀಯ ನೆರವು ಯಾವಾಗ ಪಡೆಯಬೇಕು",
    followUp: "ಮುಂದಿನ ಪ್ರಶ್ನೆ",
    emergency: "ತುರ್ತು ಪರಿಸ್ಥಿತಿ ಇರಬಹುದು — ಈಗಲೇ ಕ್ರಮ ಕೈಗೊಳ್ಳಿ",
    call112: "ಈಗಲೇ 112ಕ್ಕೆ ಕರೆ ಮಾಡಿ",
    scoreNote: "ಈ ಅಂಕವು ಪಠ್ಯ ವರ್ಗೀಕರಣವನ್ನು ಮಾತ್ರ ಸೂಚಿಸುತ್ತದೆ. ಇದು ವೈದ್ಯಕೀಯ ರೋಗನಿರ್ಣಯ, ಸಂಭವನೀಯತೆ ಅಥವಾ ಗಾಯದ ತೀವ್ರತೆಯ ಅಳತೆ ಅಲ್ಲ.",
    moreDetails: "ಮುಖ್ಯ ಲಕ್ಷಣ, ಅದರ ಸ್ಥಳ ಮತ್ತು ಅದು ಯಾವಾಗ ಪ್ರಾರಂಭವಾಯಿತು ಎಂದು ತಿಳಿಸಿ."
  }
};

function getClassifierCopy(lang = currentLang) {
  return CLASSIFIER_COPY[lang] || CLASSIFIER_COPY.en;
}

function getClassifierResultCopy(lang = currentLang) {
  return CLASSIFIER_RESULT_COPY[lang] || CLASSIFIER_RESULT_COPY.en;
}

function normalizeSymptomText(text) {
  return String(text || "")
    .normalize("NFKC")
    .toLowerCase()
    .replace(/[\u200c\u200d]/g, "")
    .replace(/°\s*([fc])/g, " $1")
    .replace(/[.,!?;:()[\]{}"“”'’/\\-]+/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function symptomPhraseMatches(text, phrase) {
  const normalizedPhrase = normalizeSymptomText(phrase);
  if (!normalizedPhrase) return false;
  if (/[^\u0000-\u007f]/.test(normalizedPhrase)) return text.includes(normalizedPhrase);
  return (` ${text} `).includes(` ${normalizedPhrase} `);
}

function symptomPhraseIsNegated(text, phrase) {
  const normalizedText = normalizeSymptomText(text);
  const normalizedPhrase = normalizeSymptomText(phrase);
  const phraseIndex = normalizedText.indexOf(normalizedPhrase);
  if (!normalizedPhrase || phraseIndex < 0) return false;

  const precedingClause = normalizedText.slice(0, phraseIndex)
    .split(/\b(?:and|but|however|although|except|yet|just|instead|rather)\b/)
    .pop();
  const negation = /(?:^|\s)(?:no|not|never|without|denies?|denied|don\s+t|doesn\s+t|didn\s+t|isn\s+t|aren\s+t|wasn\s+t|weren\s+t|haven\s+t|hasn\s+t|hadn\s+t|free of|absence of|negative for|नहीं|नही|లేదు|కాదు|இல்லை|இல்ல|ಇಲ್ಲ)(?:\s+\S+){0,3}\s*$/iu;
  if (negation.test(precedingClause) && !/\bnot only\s*$/i.test(precedingClause)) return true;

  const followingClause = normalizedText.slice(phraseIndex + normalizedPhrase.length)
    .split(/\b(?:but|however|although|except|yet|just|instead|rather)\b/)
    .shift();
  return /^\s*(?:(?:is|are)\s+)?(?:absent|not present|gone|नहीं|नही|లేదు|లేవు|కాదు|இல்லை|இல்ல|வரவில்லை|இருக்கவில்லை|ಇಲ್ಲ|ಆಗಿಲ್ಲ)(?:\s|$)/u.test(followingClause);
}

function editDistanceAtMostOne(first, second) {
  if (Math.abs(first.length - second.length) > 1) return false;
  let firstIndex = 0;
  let secondIndex = 0;
  let edits = 0;
  while (firstIndex < first.length && secondIndex < second.length) {
    if (first[firstIndex] === second[secondIndex]) {
      firstIndex++;
      secondIndex++;
    } else {
      if (++edits > 1) return false;
      if (first.length > second.length) firstIndex++;
      else if (second.length > first.length) secondIndex++;
      else {
        firstIndex++;
        secondIndex++;
      }
    }
  }
  return edits + (firstIndex < first.length || secondIndex < second.length ? 1 : 0) <= 1;
}

function analyzeSymptomDescription(text) {
  const normalizedText = normalizeSymptomText(text);
  const categoryScores = new Map();
  const languageScores = new Map();
  const matchedCategories = new Set();
  let usedFuzzyMatch = false;

  Object.entries(MULTILINGUAL_SYMPTOM_ALIASES).forEach(([language, categories]) => {
    Object.entries(categories).forEach(([category, phrases]) => {
      const matches = phrases.filter(phrase =>
        symptomPhraseMatches(normalizedText, phrase) && !symptomPhraseIsNegated(normalizedText, phrase)
      );
      if (!matches.length) return;
      matchedCategories.add(category);
      const evidence = matches.reduce((score, phrase) => {
        const words = normalizeSymptomText(phrase).split(" ").length;
        return score + 1 + Math.min(words - 1, 3) * 0.25;
      }, 0);
      categoryScores.set(category, (categoryScores.get(category) || 0) + evidence);
      languageScores.set(language, (languageScores.get(language) || 0) + evidence);
    });
  });

  const englishWords = normalizedText.match(/[a-z]+/g) || [];
  Object.entries(SYMPTOM_FUZZY_TERMS).forEach(([category, terms]) => {
    for (const word of englishWords) {
      if (word.length < 5) continue;
      const fuzzyTerm = terms.find(term => word !== term && editDistanceAtMostOne(word, term));
      if (fuzzyTerm && !symptomPhraseIsNegated(normalizedText, word)) {
        matchedCategories.add(category);
        categoryScores.set(category, (categoryScores.get(category) || 0) + 1);
        languageScores.set("en", (languageScores.get("en") || 0) + 1);
        usedFuzzyMatch = true;
      }
    }
  });

  const emergencyMatches = Object.values(MULTILINGUAL_EMERGENCY_ALIASES)
    .flat()
    .filter(phrase => symptomPhraseMatches(normalizedText, phrase) && !symptomPhraseIsNegated(normalizedText, phrase));
  const emergency = emergencyMatches.length > 0;
  const scriptLanguage = /[\u0900-\u097f]/.test(normalizedText) ? "hi"
    : /[\u0c00-\u0c7f]/.test(normalizedText) ? "te"
      : /[\u0b80-\u0bff]/.test(normalizedText) ? "ta"
        : /[\u0c80-\u0cff]/.test(normalizedText) ? "kn" : null;
  const matchedLanguages = Array.from(languageScores.entries()).sort((a, b) => b[1] - a[1]);
  const needsLanguageNormalization = Boolean(scriptLanguage || usedFuzzyMatch || matchedLanguages.some(([language]) => language !== "en"));
  const language = scriptLanguage || (matchedLanguages[0] && matchedLanguages[0][0] !== "en" ? matchedLanguages[0][0] : currentLang);
  const sortedCategories = Array.from(categoryScores.entries()).sort((a, b) => b[1] - a[1]);
  const totalEvidence = sortedCategories.reduce((total, [, score]) => total + score, 0);
  const topEvidence = sortedCategories[0] ? sortedCategories[0][1] : 0;
  const evidenceShare = totalEvidence ? topEvidence / totalEvidence : 0;
  const matchScore = topEvidence
    ? Math.max(50, Math.min(95, Math.round(50 + Math.min(topEvidence, 4) * 8 + evidenceShare * 12 - (usedFuzzyMatch ? 10 : 0))))
    : null;
  const canonicalHints = emergency
    ? "emergency chest pain breathing difficulty unconscious heavy bleeding"
    : sortedCategories.map(([category]) => SYMPTOM_CANONICAL_TERMS[category]).filter(Boolean).join(" ");

  return {
    language,
    emergency,
    emergencyMatches,
    usedFuzzyMatch,
    needsLanguageNormalization,
    primaryCategory: emergency ? "Emergency / Urgent Medical Condition" : (sortedCategories[0] ? sortedCategories[0][0] : null),
    matchedCategories: sortedCategories.map(([category]) => category),
    matchScore,
    normalizedText: canonicalHints && needsLanguageNormalization ? `${text} ${canonicalHints}` : text
  };
}

// Pre-computed vocabulary terms and category associations extracted from dataset.csv
const ML_CATEGORIES = [
  "Minor Burns",
  "Cuts and Wounds",
  "Nosebleeds",
  "Fever",
  "Headache",
  "Sprains",
  "Insect Bites",
  "Mild Diarrhoea",
  "Emergency / Urgent Medical Condition"
];

// Symptom-term weights for the in-browser fallback classifier
const ML_TOKEN_WEIGHTS = {
  // Burns
  "burn": { "Minor Burns": 8, "Emergency / Urgent Medical Condition": 2 },
  "burned": { "Minor Burns": 8 },
  "scalding": { "Minor Burns": 7 },
  "scalded": { "Minor Burns": 7 },
  "kettle": { "Minor Burns": 9 },
  "hot water": { "Minor Burns": 8 },
  "steam": { "Minor Burns": 8 },
  "blister": { "Minor Burns": 5, "Cuts and Wounds": 1 },
  "blisters": { "Minor Burns": 5 },
  "iron": { "Minor Burns": 7 },
  "charred": { "Emergency / Urgent Medical Condition": 10 },
  "explosion": { "Emergency / Urgent Medical Condition": 9 },

  // Cuts / Wounds
  "cut": { "Cuts and Wounds": 8 },
  "sliced": { "Cuts and Wounds": 8 },
  "laceration": { "Cuts and Wounds": 8 },
  "wound": { "Cuts and Wounds": 7, "Emergency / Urgent Medical Condition": 2 },
  "scrape": { "Cuts and Wounds": 8 },
  "scraped": { "Cuts and Wounds": 8 },
  "knife": { "Cuts and Wounds": 7 },
  "glass": { "Cuts and Wounds": 7 },
  "paper cut": { "Cuts and Wounds": 9 },
  "grazed": { "Cuts and Wounds": 7 },
  "tetanus": { "Cuts and Wounds": 6 },
  "rusty": { "Cuts and Wounds": 6 },

  // Nosebleeds
  "nosebleed": { "Nosebleeds": 10 },
  "nose bleed": { "Nosebleeds": 10 },
  "nose is bleeding": { "Nosebleeds": 10 },
  "blood from my nose": { "Nosebleeds": 10 },
  "bleeding nose": { "Nosebleeds": 10 },
  "nostril bleeding": { "Nosebleeds": 9 },
  "epistaxis": { "Nosebleeds": 10 },

  // Fever
  "fever": { "Fever": 9, "Emergency / Urgent Medical Condition": 1 },
  "feverish": { "Fever": 8 },
  "temperature": { "Fever": 7 },
  "104": { "Emergency / Urgent Medical Condition": 9 },
  "shivering": { "Fever": 7 },
  "chills": { "Fever": 7 },
  "body ache": { "Fever": 6, "Headache": 2 },

  // Headache
  "headache": { "Headache": 9 },
  "head ache": { "Headache": 9 },
  "head hurts": { "Headache": 8 },
  "head pain": { "Headache": 8 },
  "head is pounding": { "Headache": 8 },
  "pounding headache": { "Headache": 9 },
  "forehead": { "Headache": 7 },
  "temple": { "Headache": 7 },
  "temples": { "Headache": 7 },
  "migraine": { "Headache": 8 },
  "screen": { "Headache": 6 },
  "eye strain": { "Headache": 8 },
  "throbbing": { "Headache": 6, "Minor Burns": 2 },
  "tension": { "Headache": 7 },

  // Sprains
  "sprain": { "Sprains": 9 },
  "sprained": { "Sprains": 9 },
  "twisted": { "Sprains": 8 },
  "twist": { "Sprains": 8 },
  "ankle": { "Sprains": 9 },
  "wrist": { "Sprains": 8 },
  "limp": { "Sprains": 7 },
  "joint": { "Sprains": 7 },
  "rice": { "Sprains": 6 },

  // Insect bites
  "insect": { "Insect Bites": 9 },
  "bite": { "Insect Bites": 8 },
  "bites": { "Insect Bites": 8 },
  "mosquito": { "Insect Bites": 9 },
  "ant": { "Insect Bites": 8 },
  "bee": { "Insect Bites": 8 },
  "wasp": { "Insect Bites": 8 },
  "sting": { "Insect Bites": 9 },
  "welt": { "Insect Bites": 7 },

  // Diarrhoea
  "diarrhoea": { "Mild Diarrhoea": 10 },
  "diarrhea": { "Mild Diarrhoea": 10 },
  "loose": { "Mild Diarrhoea": 8 },
  "stool": { "Mild Diarrhoea": 8 },
  "stools": { "Mild Diarrhoea": 8 },
  "watery": { "Mild Diarrhoea": 7 },
  "cramps": { "Mild Diarrhoea": 6 },
  "ors": { "Mild Diarrhoea": 8 },
  "mess food": { "Mild Diarrhoea": 7 },

  // Critical Red Flags
  "chest pain": { "Emergency / Urgent Medical Condition": 12 },
  "unconscious": { "Emergency / Urgent Medical Condition": 12 },
  "passed out": { "Emergency / Urgent Medical Condition": 12 },
  "fainted": { "Emergency / Urgent Medical Condition": 10 },
  "unresponsive": { "Emergency / Urgent Medical Condition": 12 },
  "arterial": { "Emergency / Urgent Medical Condition": 12 },
  "spurting": { "Emergency / Urgent Medical Condition": 12 },
  "pulsing blood": { "Emergency / Urgent Medical Condition": 12 },
  "gasping": { "Emergency / Urgent Medical Condition": 12 },
  "blue lips": { "Emergency / Urgent Medical Condition": 12 },
  "anaphylaxis": { "Emergency / Urgent Medical Condition": 12 },
  "throat closing": { "Emergency / Urgent Medical Condition": 12 },
  "stroke": { "Emergency / Urgent Medical Condition": 12 },
  "slurred speech": { "Emergency / Urgent Medical Condition": 12 }
};

function setAiExample(text) {
  const input = document.getElementById("ai-symptom-input");
  if (input) {
    input.value = text;
    runAiClassification();
  }
}

function clearAiInput() {
  const input = document.getElementById("ai-symptom-input");
  if (input) input.value = "";
  const resultBox = document.getElementById("ai-result-box");
  if (resultBox) resultBox.classList.add("hidden");
}

function getLocalizedClassifierProblem(category, lang) {
  const problemId = SYMPTOM_CATEGORY_IDS[category];
  if (!problemId) return null;
  return getLocalizedProblems(lang).find(problem => problem.id === problemId) || null;
}

function prepareClassifierResult(result, analysis) {
  const response = { ...result, display_language: analysis.language };

  if (analysis.emergency) {
    const copy = getClassifierCopy(analysis.language);
    response.low_confidence = false;
    response.is_emergency = true;
    response.predicted_category = copy.emergencyTitle;
    response.issue = result.issue || (analysis.emergencyMatches.length ? analysis.emergencyMatches[0] : copy.emergencyTitle);
    response.category = "Emergency concern";
    response.risk_level = "Emergency — call 112 now";
    response.educational_guidance = copy.emergencyBody;
    response.confidence_score = 96;
    response.confidence_label = "High classification confidence";
    response.classification_method = "emergency";
    response.recognized_symptoms = analysis.emergencyMatches.length
      ? analysis.emergencyMatches.slice(0, 3)
      : (response.recognized_symptoms || ["A possible emergency warning sign was described."]);
    response.first_aid = response.first_aid || ["Call India's emergency number 112 now; do not wait for this tool.", "Get someone nearby to stay with the person."];
    response.what_not_to_do = response.what_not_to_do || ["Do not delay professional emergency care."];
    response.when_to_seek_care = ["Get immediate professional emergency medical assistance now."];
    response.emergency_warning = copy.emergencyBody;
    return response;
  }

  if (result.is_emergency || result.predicted_category === "Emergency / Urgent Medical Condition") {
    return response;
  }

  const matchedCategory = SYMPTOM_CATEGORY_IDS[result.predicted_category]
    ? result.predicted_category
    : analysis.primaryCategory;
  if (!matchedCategory || !SYMPTOM_CATEGORY_IDS[matchedCategory]) return response;

  const matchedProblem = getLocalizedClassifierProblem(matchedCategory, analysis.language);
  const modelProblem = getLocalizedClassifierProblem(result.predicted_category, analysis.language);
  const needsLanguageMatch = analysis.needsLanguageNormalization || result.low_confidence || !modelProblem || modelProblem.id !== matchedProblem?.id;

  response.predicted_category = matchedCategory;
  response.matched_problem_id = matchedProblem?.id;
  response.educational_guidance = matchedProblem
    ? matchedProblem.immediate_steps.slice(0, 3).join(" ")
    : result.educational_guidance;
  response.issue = matchedProblem ? matchedProblem.title : (result.issue || matchedCategory);
  if (matchedProblem) {
    response.first_aid = matchedProblem.immediate_steps;
    response.what_not_to_do = matchedProblem.things_to_avoid;
    response.when_to_seek_care = matchedProblem.when_to_visit_doctor;
    response.recognized_symptoms = response.recognized_symptoms || matchedProblem.common_symptoms.slice(0, 3);
  }
  response.low_confidence = false;

  if (needsLanguageMatch) {
    response.classification_method = "language-assisted";
    response.confidence_score = analysis.matchScore || response.confidence_score || 80;
    response.alternatives = analysis.matchedCategories
      .filter(category => category !== matchedCategory && SYMPTOM_CATEGORY_IDS[category])
      .slice(0, 2)
      .map(category => ({ category, confidence: null }));
  }

  return response;
}

function getImmediateEmergencyClassification(text, analysis) {
  const normalizedText = normalizeSymptomText(text);
  const hasAny = phrases => phrases.some(phrase =>
    symptomPhraseMatches(normalizedText, phrase) && !symptomPhraseIsNegated(normalizedText, phrase)
  );
  const emergencies = [
    {
      aliases: ["heavy bleeding", "bleeding heavily", "uncontrolled bleeding", "bleeding will not stop", "bleeding won't stop", "spurting blood", "gushing blood"],
      issue: "Heavy or uncontrolled bleeding",
      firstAid: ["Call 112 now; get someone nearby to help.", "Apply firm, continuous direct pressure with clean gauze or cloth. If blood comes through, add more cloth without removing the first layer."],
      avoid: ["Do not remove an embedded object or delay emergency help."]
    },
    {
      aliases: ["cannot breathe", "can't breathe", "unable to breathe", "severe breathing difficulty", "shortness of breath", "gasping for air", "struggling to breathe"],
      issue: "Severe breathing difficulty",
      firstAid: ["Call 112 now and get someone to stay with the person.", "Help them sit in the position that makes breathing easiest; use only their prescribed rescue medicine if they have one."],
      avoid: ["Do not force food or drink or leave the person alone."]
    },
    {
      aliases: ["chest pain", "pain in my chest", "chest hurts", "crushing chest", "chest pressure"],
      issue: "Chest pain",
      firstAid: ["Call 112 now for new, severe, or persistent chest pain.", "Stop exertion and rest while help is arranged."],
      avoid: ["Do not drive yourself or delay care to see whether the pain passes."]
    },
    {
      aliases: ["throat closing", "swollen throat", "swollen tongue", "anaphylaxis", "severe allergic reaction"],
      issue: "Possible severe allergic reaction",
      firstAid: ["Call 112 immediately.", "If the person has their prescribed adrenaline auto-injector, help them use it as directed."],
      avoid: ["Do not wait to see whether throat or tongue swelling improves."]
    },
    {
      aliases: ["unconscious", "unresponsive", "not waking up", "passed out", "seizure", "face drooping", "stroke", "slurred speech", "one side weakness", "weakness on one side", "sudden weakness on one side"],
      issue: "Possible consciousness or stroke warning sign",
      firstAid: ["Call 112 immediately.", "Keep the person safe and monitor breathing. For a seizure, protect them from nearby hazards."],
      avoid: ["Do not give anything by mouth, restrain a seizure, or put anything in the person's mouth."]
    },
    {
      aliases: ["chemical burn", "electrical burn", "severe burn", "large burn", "deep burn", "burn on face", "charred burn"],
      issue: "Serious burn",
      firstAid: ["Call 112 for a severe, extensive, electrical, or chemical burn.", "For a heat burn, cool with cool running water while help is arranged."],
      avoid: ["Do not use ice, creams, butter, or toothpaste; do not pull away clothing stuck to the burn."]
    },
    {
      aliases: ["severe head injury", "open fracture", "bone sticking out", "major injury", "serious accident"],
      issue: "Severe injury",
      firstAid: ["Call 112 and get someone nearby to help.", "Keep the injured person still and support the injured area in the position found."],
      avoid: ["Do not straighten a deformity or move someone with a possible spine injury unless there is immediate danger."]
    },
    {
      aliases: ["object stuck in eye", "object stuck in my eye", "object is stuck in my eye", "something embedded in eye", "something embedded in my eye", "something is embedded in my eye", "eye was pierced", "eye has been pierced", "eye puncture"],
      issue: "Penetrating eye injury",
      firstAid: ["Call 112 now and get emergency medical care.", "Protect the eye without pressing on it and keep the person still while help is arranged."],
      avoid: ["Do not rub the eye, press on it, or remove an embedded object."]
    }
  ];
  const matched = emergencies.find(rule => hasAny(rule.aliases));
  const issue = matched ? matched.issue : "Possible emergency warning sign";
  const copy = getClassifierCopy(analysis.language);

  return {
    success: true,
    issue,
    category: "Emergency concern",
    predicted_category: "Emergency / Urgent Medical Condition",
    confidence_score: 96,
    confidence_label: "High classification confidence",
    classification_method: "emergency red-flag recognition",
    low_confidence: false,
    is_emergency: true,
    risk_level: "Emergency — call 112 now",
    recognized_symptoms: analysis.emergencyMatches.slice(0, 4),
    first_aid: matched ? matched.firstAid : ["Call India's emergency number 112 now; do not wait for this tool.", "Get someone nearby to stay with the person."],
    what_not_to_do: matched ? matched.avoid : ["Do not delay professional emergency care."],
    when_to_seek_care: ["Get immediate professional emergency medical assistance now."],
    emergency_warning: copy.emergencyBody,
    disclaimer: "Educational classification only. Not a diagnosis, clinical probability, or measure of injury severity."
  };
}

async function runAiClassification() {
  const input = document.getElementById("ai-symptom-input");
  const resultBox = document.getElementById("ai-result-box");
  const btn = document.getElementById("btn-run-classifier");

  if (!input || !resultBox || !btn) return;
  const rawText = input.value.trim();
  const copy = getClassifierCopy();

  if (!rawText) {
    setInlineMicStatus("ai-symptom-input", copy.emptyInput);
    input.focus();
    return;
  }

  const analysis = analyzeSymptomDescription(rawText);
  btn.disabled = true;
  btn.innerHTML = `<i class="fa-solid fa-spinner fa-spin mr-1"></i> ${copy.running}`;

  try {
    let prediction;

    if (analysis.emergency) {
      prediction = getImmediateEmergencyClassification(rawText, analysis);
    } else {
      try {
        const response = await fetch('/api/classify', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ symptoms: analysis.normalizedText })
        });
        if (!response.ok) throw new Error(`Classifier service returned ${response.status}`);
        prediction = await response.json();
        if (!prediction || typeof prediction.predicted_category !== "string") {
          throw new Error("Classifier service returned an invalid response");
        }
      } catch (error) {
        console.warn("[Classifier] Using the in-browser model:", error);
        prediction = clientSidePredict(analysis.normalizedText);
      }
    }

    displayClassificationResult(prepareClassifierResult(prediction, analysis));
  } finally {
    btn.disabled = false;
    btn.innerHTML = `<i class="fa-solid fa-wand-magic-sparkles"></i> <span>${copy.classify}</span>`;
  }
}

// Client-Side Weighted Symptom-Matching Fallback
function clientSidePredict(text) {
  const lower = normalizeSymptomText(text);
  const scores = {};
  ML_CATEGORIES.forEach(c => scores[c] = 0.5); // smoothing prior

  // Check emergency keywords explicitly
  const criticalWords = [
    "chest pain", "pain in chest", "pain in my chest", "chest hurts", "chest pressure", "pressure in chest",
    "pressure in my chest", "chest tightness", "tightness in my chest", "unconscious", "passed out", "unresponsive", "arterial",
    "spurting", "gasping for air", "blue lips", "anaphylaxis", "cannot breathe",
    "can't breathe", "unable to breathe", "slurred speech", "104 f", "charred burn"
  ];
  const isEmergencyOverride = criticalWords.some(w =>
    symptomPhraseMatches(lower, w) && !symptomPhraseIsNegated(lower, w)
  );

  let matchedTokens = 0;
  const matchedEvidence = [];

  for (const [token, categoryWeights] of Object.entries(ML_TOKEN_WEIGHTS)) {
    if (symptomPhraseMatches(lower, token) && !symptomPhraseIsNegated(lower, token)) {
      matchedTokens++;
      matchedEvidence.push(token);
      for (const [cat, w] of Object.entries(categoryWeights)) {
        scores[cat] = (scores[cat] || 0) + w;
      }
    }
  }

  // Calculate softmax-style probabilities
  const total = Object.values(scores).reduce((a, b) => a + b, 0);
  const sorted = Object.entries(scores).sort((a, b) => b[1] - a[1]);
  const topCat = sorted[0][0];
  const rawProb = total > 0 ? (sorted[0][1] / total) : 0;

  // Fallback threshold: if user typed gibberish ("xyz obscure 123") or matched 0 tokens
  if (matchedTokens === 0 || rawProb < 0.28) {
    return {
      success: true,
      low_confidence: true,
      issue: "More information needed",
      category: "Unclear health concern",
      predicted_category: "Inconclusive / Low Confidence",
      confidence_score: 20,
      confidence_label: "Insufficient information",
      classification_method: "clarification fallback",
      risk_level: "Unable to assess from the description",
      recognized_symptoms: [],
      first_aid: [],
      what_not_to_do: [],
      when_to_seek_care: ["Seek urgent medical help for severe symptoms or any emergency warning sign."],
      follow_up_question: "What is the main symptom, where do you feel it, and when did it start?",
      message: "Please add a little more detail so this tool can select relevant educational guidance."
    };
  }

  const matchScore = Math.round(rawProb * 1000) / 10;

  let chosenCategory = topCat;
  if (isEmergencyOverride) {
    chosenCategory = "Emergency / Urgent Medical Condition";
  }

  // Match corresponding first aid guidance
  const problemItem = FIRST_AID_DATA.find(p => p.title.toLowerCase().includes(chosenCategory.toLowerCase().split(' ')[0]));
  const guidance = problemItem 
    ? problemItem.immediate_steps.slice(0, 3).join(" ")
    : "Monitor closely, rest, hydrate, and seek medical examination if symptoms persist.";

  const isEmergency = chosenCategory === "Emergency / Urgent Medical Condition";
  const confidenceScore = isEmergency ? 96 : matchScore;

  return {
    success: true,
    low_confidence: false,
    predicted_category: chosenCategory,
    issue: problemItem ? problemItem.title : chosenCategory,
    category: isEmergency ? "Emergency concern" : chosenCategory,
    confidence_score: confidenceScore,
    confidence_label: confidenceScore >= 90 ? "High classification confidence" : "Good classification confidence",
    classification_method: "in-browser symptom matching",
    is_emergency: isEmergency,
    risk_level: isEmergency ? "Emergency — call 112 now" : "Needs assessment; severity is not determined by this score.",
    recognized_symptoms: matchedEvidence.slice(0, 5),
    first_aid: isEmergency ? ["Call India's emergency number 112 now; do not wait for this tool."] : (problemItem ? problemItem.immediate_steps.slice(0, 3) : [guidance]),
    what_not_to_do: problemItem ? problemItem.things_to_avoid.slice(0, 3) : ["Do not delay professional care if symptoms are severe or worsening."],
    when_to_seek_care: problemItem ? problemItem.when_to_visit_doctor : ["Seek medical advice if symptoms are severe, persistent, or getting worse."],
    emergency_warning: isEmergency ? "Possible life-threatening warning sign. Call India's emergency number 112 now; do not wait for this tool." : null,
    follow_up_question: problemItem ? "Are any warning signs present, or are symptoms severe or getting worse?" : null,
    educational_guidance: isEmergency 
      ? "CRITICAL EMERGENCY ALERT: Immediate medical attention required. Call 112 in India now. Ambulance service 108 availability varies by location; use 112 if unsure. Alert someone nearby." 
      : guidance,
    disclaimer: "Educational classification only. Not a diagnosis, clinical probability, or measure of injury severity.",
    alternatives: sorted.slice(1, 3).map(([c, val]) => ({
      category: c,
      confidence: Math.round((val / total) * 100)
    }))
  };
}

function displayClassificationResult(result) {
  const box = document.getElementById("ai-result-box");
  if (!box) return;

  const language = result.display_language || currentLang;
  const copy = getClassifierCopy(language);
  const labels = getClassifierResultCopy(language);
  const localizedProblem = getLocalizedClassifierProblem(result.predicted_category, language)
    || (result.matched_problem_id && getLocalizedProblems(language).find(problem => problem.id === result.matched_problem_id));
  const issueLabel = result.issue || (localizedProblem ? localizedProblem.title : result.predicted_category) || labels.moreDetails;
  const categoryLabel = result.category || result.predicted_category || labels.moreDetails;
  const hasScore = result.confidence_score !== null && result.confidence_score !== undefined && Number.isFinite(Number(result.confidence_score));
  const score = hasScore ? Math.max(0, Math.min(100, Math.round(Number(result.confidence_score)))) : 20;
  const confidenceLabel = score >= 90 ? labels.high
    : score >= 70 ? labels.good
      : score >= 40 ? labels.uncertain : labels.insufficient;
  const emergency = Boolean(result.is_emergency);
  const theme = emergency
    ? { panel: "bg-red-50 border-red-300", title: "text-red-950", badge: "text-red-700", score: "text-red-700", bar: "from-red-500 to-rose-700", section: "bg-red-50/70 border-red-100", icon: "text-red-600" }
    : result.low_confidence
      ? { panel: "bg-amber-50 border-amber-300", title: "text-amber-950", badge: "text-amber-800", score: "text-amber-700", bar: "from-amber-400 to-orange-500", section: "bg-amber-50/70 border-amber-100", icon: "text-amber-600" }
      : { panel: "bg-white border-indigo-100", title: "text-slate-900", badge: "text-indigo-700", score: "text-indigo-700", bar: "from-indigo-500 to-brand-500", section: "bg-indigo-50/60 border-indigo-100", icon: "text-indigo-600" };
  const renderList = (items, fallback) => {
    const values = Array.isArray(items) ? items.filter(Boolean) : [];
    if (!values.length) return `<p class="text-xs sm:text-sm text-slate-600">${escapeHtml(fallback)}</p>`;
    return `<ul class="list-disc pl-5 space-y-1 text-xs sm:text-sm text-slate-700">${values.map(item => `<li>${escapeHtml(String(item))}</li>`).join("")}</ul>`;
  };
  const recognized = Array.isArray(result.recognized_symptoms) ? result.recognized_symptoms : [];
  const firstAidItems = Array.isArray(result.first_aid) && result.first_aid.length
    ? result.first_aid
    : (result.educational_guidance ? [result.educational_guidance] : []);

  box.classList.remove("hidden");
  box.innerHTML = `
    <div class="p-5 sm:p-6 rounded-3xl ${theme.panel} border-2 shadow-md" ${emergency ? 'role="alert" aria-live="assertive"' : 'aria-live="polite"'}>
      ${emergency ? `
        <div class="flex items-center gap-3 p-4 rounded-2xl bg-red-600 text-white mb-5">
          <i class="fa-solid fa-truck-medical text-2xl animate-pulse" aria-hidden="true"></i>
          <div>
            <p class="font-black uppercase tracking-wide">${escapeHtml(labels.emergency)}</p>
            <p class="text-sm">${escapeHtml(result.emergency_warning || copy.emergencyBody)}</p>
          </div>
        </div>
      ` : ""}

      <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4 pb-4 border-b border-slate-200">
        <div>
          <span class="text-xs font-bold ${theme.badge} uppercase tracking-wider">${escapeHtml(labels.healthIssue)}</span>
          <h3 class="text-2xl font-black ${theme.title} mt-0.5">${escapeHtml(issueLabel)}</h3>
        </div>
        <div class="text-left sm:text-right">
          <span class="text-xs font-bold text-slate-500">${escapeHtml(labels.classificationConfidence)}</span>
          <div class="text-xl font-black ${theme.score}">${score}/100</div>
          <span class="text-xs font-semibold ${theme.badge}">${escapeHtml(confidenceLabel)}</span>
        </div>
      </div>

      <div class="w-full bg-slate-100 h-2.5 rounded-full overflow-hidden mb-2" role="progressbar" aria-label="${escapeHtml(labels.classificationConfidence)}" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${score}">
        <div class="confidence-bar bg-gradient-to-r ${theme.bar} h-full rounded-full" style="width: ${score}%"></div>
      </div>
      <p class="text-[11px] text-slate-500 mb-5">${escapeHtml(labels.scoreNote)}</p>

      <div class="grid sm:grid-cols-2 gap-3 mb-5">
        <div class="p-3 rounded-xl bg-white/80 border border-slate-200">
          <p class="text-[11px] font-bold text-slate-500 uppercase">${escapeHtml(labels.category)}</p>
          <p class="text-sm font-semibold text-slate-800">${escapeHtml(categoryLabel)}</p>
        </div>
        <div class="p-3 rounded-xl bg-white/80 border border-slate-200">
          <p class="text-[11px] font-bold text-slate-500 uppercase">${escapeHtml(labels.riskLevel)}</p>
          <p class="text-sm font-semibold ${emergency ? "text-red-700" : "text-slate-800"}">${escapeHtml(result.risk_level || "Needs assessment; severity cannot be determined by this tool.")}</p>
        </div>
      </div>

      <div class="space-y-4">
        <section class="p-4 rounded-2xl ${theme.section} border">
          <h4 class="text-xs font-bold text-slate-800 uppercase tracking-wide mb-2">${escapeHtml(labels.recognizedSymptoms)}</h4>
          ${renderList(recognized, labels.moreDetails)}
        </section>
        <section class="p-4 rounded-2xl ${theme.section} border">
          <h4 class="text-xs font-bold text-slate-800 uppercase tracking-wide mb-2">${escapeHtml(labels.firstAid)}</h4>
          ${renderList(firstAidItems, "No specific first-aid steps can be selected until the issue is clearer.")}
        </section>
        <section class="p-4 rounded-2xl bg-white/80 border border-slate-200">
          <h4 class="text-xs font-bold text-slate-800 uppercase tracking-wide mb-2">${escapeHtml(labels.doNot)}</h4>
          ${renderList(result.what_not_to_do, "Do not delay professional care if symptoms are severe or worsening.")}
        </section>
        <section class="p-4 rounded-2xl bg-white/80 border border-slate-200">
          <h4 class="text-xs font-bold text-slate-800 uppercase tracking-wide mb-2">${escapeHtml(labels.doctor)}</h4>
          ${renderList(result.when_to_seek_care, "Seek medical advice if symptoms are severe, persistent, or getting worse. For an emergency in India, call 112.")}
        </section>
        ${result.follow_up_question ? `
          <section class="p-4 rounded-2xl bg-amber-50 border border-amber-200" aria-live="polite">
            <h4 class="text-xs font-bold text-amber-900 uppercase tracking-wide mb-1">${escapeHtml(labels.followUp)}</h4>
            <p class="text-sm text-amber-950">${escapeHtml(result.follow_up_question)}</p>
          </section>
        ` : ""}
        ${emergency ? `
          <a href="tel:112" class="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-red-600 hover:bg-red-700 text-white font-bold text-sm shadow-md transition">
            <i class="fa-solid fa-phone" aria-hidden="true"></i> ${escapeHtml(labels.call112)}
          </a>
        ` : ""}
      </div>

      <div class="pt-3 mt-4 border-t border-slate-200 text-[11px] text-slate-500">
        <i class="fa-solid fa-shield-halved ${theme.icon} mr-1"></i> ${escapeHtml(result.disclaimer || copy.disclaimer)}
      </div>
    </div>
  `;
}

let inlineSpeechRecognition = null;
let inlineSpeechTarget = null;

function updateInlineMicButton(targetId, listening) {
  const button = document.getElementById(targetId === "search-input" ? "search-voice-btn" : "ai-voice-btn");
  if (!button) return;
  button.setAttribute("aria-pressed", String(listening));
  button.classList.toggle("mic-listening-active", listening);
  const icon = button.querySelector("i");
  if (icon) {
    icon.classList.toggle("fa-microphone", !listening);
    icon.classList.toggle("fa-microphone-slash", listening);
  }
}

function setInlineMicStatus(targetId, message) {
  const statusId = targetId === "search-input" ? "search-voice-status" : "ai-voice-status";
  const status = document.getElementById(statusId);
  if (status) status.textContent = message;
}

function startInlineSpeechRecognition(targetId) {
  const input = document.getElementById(targetId);
  if (!input) return;

  if (inlineSpeechRecognition && inlineSpeechTarget === targetId) {
    inlineSpeechRecognition.stop();
    return;
  }

  if (inlineSpeechRecognition) {
    inlineSpeechRecognition.abort();
    updateInlineMicButton(inlineSpeechTarget, false);
  }

  const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
  const copy = getClassifierCopy();
  if (!SpeechRecognition) {
    setInlineMicStatus(targetId, copy.micUnsupported);
    return;
  }

  const recognition = new SpeechRecognition();
  inlineSpeechRecognition = recognition;
  inlineSpeechTarget = targetId;
  let finalTranscript = "";
  let recognitionFailed = false;

  recognition.continuous = false;
  recognition.interimResults = true;
  recognition.maxAlternatives = 1;
  recognition.lang = window.TRANSLATIONS?.[currentLang]?.speechLang || getSpeechLangCode(currentLang);

  recognition.onstart = () => {
    updateInlineMicButton(targetId, true);
    setInlineMicStatus(targetId, copy.micListening);
  };

  recognition.onresult = event => {
    let interimTranscript = "";
    for (let index = event.resultIndex; index < event.results.length; index++) {
      const transcript = event.results[index][0].transcript;
      if (event.results[index].isFinal) finalTranscript += `${transcript} `;
      else interimTranscript += transcript;
    }

    const transcript = `${finalTranscript}${interimTranscript}`.trim();
    if (transcript) {
      input.value = transcript;
      if (targetId === "search-input") input.dispatchEvent(new Event("input", { bubbles: true }));
    }
  };

  recognition.onerror = event => {
    recognitionFailed = true;
    const errorCopy = event.error === "not-allowed" || event.error === "service-not-allowed"
      ? copy.micDenied
      : event.error === "network"
        ? copy.micNetwork
        : event.error === "no-speech"
          ? copy.micNoSpeech
          : copy.micError;
    setInlineMicStatus(targetId, errorCopy);
    updateInlineMicButton(targetId, false);
    if (inlineSpeechRecognition === recognition) inlineSpeechRecognition = null;
  };

  recognition.onend = () => {
    updateInlineMicButton(targetId, false);
    if (inlineSpeechRecognition === recognition) inlineSpeechRecognition = null;
    if (recognitionFailed) return;

    const transcript = finalTranscript.trim();
    if (!transcript) {
      setInlineMicStatus(targetId, copy.micNoSpeech);
      return;
    }

    input.value = transcript;
    if (targetId === "search-input") {
      input.dispatchEvent(new Event("input", { bubbles: true }));
      setInlineMicStatus(targetId, copy.micSearchReady);
      triggerHeroSearch();
    } else {
      setInlineMicStatus(targetId, copy.running);
      runAiClassification().finally(() => setInlineMicStatus(targetId, copy.micClassifierReady));
    }
  };

  try {
    recognition.start();
  } catch (error) {
    inlineSpeechRecognition = null;
    updateInlineMicButton(targetId, false);
    setInlineMicStatus(targetId, copy.micError);
    console.warn("[Voice input] Could not start speech recognition:", error);
  }
}

// ==========================================
// 6. Hostel First-Aid Kit Checklist Interactive Tool
// (with localStorage Persistence)
// ==========================================
const HOSTEL_KIT_ITEMS = [
  { id: "kit-1", name: "Sterile Adhesive Bandages (Assorted sizes)", desc: "For minor finger cuts and scrapes" },
  { id: "kit-2", name: "Antiseptic Liquid / Ointment (Betadine / Dettol)", desc: "To cleanse wounds and prevent infection" },
  { id: "kit-3", name: "Sterile Gauze Pads & Cotton Roll", desc: "For direct pressure on oozing cuts" },
  { id: "kit-4", name: "Elastic Crepe Bandage (Roll)", desc: "For compression on ankle/wrist sprains" },
  { id: "kit-5", name: "Oral Rehydration Salts (ORS) Packets", desc: "Essential for mess food diarrhoea & dehydration" },
  { id: "kit-6", name: "Digital Clinical Thermometer", desc: "To accurately measure body fever temperature" },
  { id: "kit-7", name: "Calamine Lotion / Cold Compress Pack", desc: "To soothe mosquito & insect bites" },
  { id: "kit-8", name: "Adhesive Medical Tape & Small Scissors", desc: "To secure dressings and cut bandages" },
  { id: "kit-9", name: "Emergency Contacts Card (Hostel & 112)", desc: "Laminated card with room & warden numbers" },
  { id: "kit-10", name: "Re-sealable Ice Bag / Gel Pack", desc: "For R.I.C.E. protocol on sprains" }
];

function initHostelKitChecklist() {
  const container = document.getElementById("kit-items-list");
  if (!container) return;

  const savedTicks = JSON.parse(localStorage.getItem("smarthealth_hostel_kit") || "{}");

  container.innerHTML = HOSTEL_KIT_ITEMS.map(item => {
    const isChecked = savedTicks[item.id] ? "checked" : "";
    return `
      <label class="flex items-start gap-3 p-3.5 rounded-2xl border border-slate-200 bg-white hover:border-brand-300 cursor-pointer transition select-none">
        <input 
          type="checkbox" 
          id="${item.id}" 
          class="custom-checkbox mt-1 w-4 h-4 text-brand-600 rounded focus:ring-brand-500" 
          ${isChecked}
          onchange="handleKitCheckboxChange('${item.id}', this.checked)"
        >
        <div>
          <span class="text-xs sm:text-sm font-bold text-slate-800 block">${item.name}</span>
          <span class="text-[11px] text-slate-500">${item.desc}</span>
        </div>
      </label>
    `;
  }).join('');

  updateKitScoreText();
}

function handleKitCheckboxChange(id, checked) {
  const savedTicks = JSON.parse(localStorage.getItem("smarthealth_hostel_kit") || "{}");
  savedTicks[id] = checked;
  localStorage.setItem("smarthealth_hostel_kit", JSON.stringify(savedTicks));
  updateKitScoreText();
}

function updateKitScoreText() {
  const scoreElem = document.getElementById("kit-score-text");
  if (!scoreElem) return;
  const savedTicks = JSON.parse(localStorage.getItem("smarthealth_hostel_kit") || "{}");
  const count = Object.values(savedTicks).filter(Boolean).length;
  scoreElem.textContent = `${count} / ${HOSTEL_KIT_ITEMS.length} Items Ready`;
  if (count === HOSTEL_KIT_ITEMS.length) {
    scoreElem.innerHTML = `<span class="text-emerald-600">🎉 10 / 10 Fully Stocked!</span>`;
  }
}

function resetKitChecklist() {
  if (confirm("Reset your hostel first-aid kit checklist?")) {
    localStorage.removeItem("smarthealth_hostel_kit");
    initHostelKitChecklist();
  }
}

// ==========================================
// 7. FAQ Accordion
// ==========================================
function toggleFaq(btn) {
  const content = btn.nextElementSibling;
  const icon = btn.querySelector("i");
  if (!content) return;

  const isHidden = content.classList.contains("hidden");
  if (isHidden) {
    content.classList.remove("hidden");
    if (icon) icon.style.transform = "rotate(180deg)";
  } else {
    content.classList.add("hidden");
    if (icon) icon.style.transform = "rotate(0deg)";
  }
}

// Mobile Menu Toggle
const mobileMenuBtn = document.getElementById("mobile-menu-btn");
const mobileMenu = document.getElementById("mobile-menu");
const menuIcon = document.getElementById("menu-icon");

if (mobileMenuBtn && mobileMenu) {
  mobileMenuBtn.addEventListener("click", () => {
    const isClosed = mobileMenu.classList.contains("hidden");
    if (isClosed) {
      mobileMenu.classList.remove("hidden");
      mobileMenuBtn.setAttribute("aria-expanded", "true");
      if (menuIcon) {
        menuIcon.classList.remove("fa-bars");
        menuIcon.classList.add("fa-xmark");
      }
    } else {
      mobileMenu.classList.add("hidden");
      mobileMenuBtn.setAttribute("aria-expanded", "false");
      if (menuIcon) {
        menuIcon.classList.remove("fa-xmark");
        menuIcon.classList.add("fa-bars");
      }
    }
  });

  // Close mobile menu on clicking any link
  document.querySelectorAll(".mobile-link").forEach(link => {
    link.addEventListener("click", () => {
      mobileMenu.classList.add("hidden");
      mobileMenuBtn.setAttribute("aria-expanded", "false");
      if (menuIcon) {
        menuIcon.classList.remove("fa-xmark");
        menuIcon.classList.add("fa-bars");
      }
    });
  });
}

// Utility: Escape HTML
function escapeHtml(str) {
  return str.replace(/[&<>'"]/g, 
    tag => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#39;', '"': '&quot;' }[tag] || tag)
  );
}

// Close modal when clicking outside or pressing Escape
window.addEventListener("click", (e) => {
  const modal = document.getElementById("firstaid-detail-modal");
  if (modal && e.target === modal) {
    closeFirstAidModal();
  }
});

window.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    closeFirstAidModal();
  }
});

// ==========================================
// 8. Multilingual Controller & Translations
// ==========================================
let currentLang = localStorage.getItem("smarthealth_lang") || "en";

function toggleLangDropdown() {
  const dropdown = document.getElementById("lang-dropdown");
  if (dropdown) {
    dropdown.classList.toggle("hidden");
  }
}

// Close language dropdown if clicking outside
window.addEventListener("click", (e) => {
  const container = document.getElementById("lang-selector-container");
  const dropdown = document.getElementById("lang-dropdown");
  if (container && dropdown && !container.contains(e.target)) {
    dropdown.classList.add("hidden");
  }
});

function changeLanguage(langKey) {
  const transObj = (typeof window !== "undefined" && window.TRANSLATIONS) ? window.TRANSLATIONS : (typeof TRANSLATIONS !== "undefined" ? TRANSLATIONS : null);
  if (!transObj || !transObj[langKey]) {
    console.warn("Language translations not found for:", langKey);
    return;
  }
  currentLang = langKey;
  searchResultLanguage = langKey;
  localStorage.setItem("smarthealth_lang", langKey);

  // Update label in dropdown
  const labelEl = document.getElementById("current-lang-label");
  if (labelEl) {
    const names = { en: "English", hi: "हिंदी (HI)", te: "తెలుగు (TE)", ta: "தமிழ் (TA)", kn: "ಕನ್ನಡ (KN)" };
    labelEl.textContent = names[langKey] || "English";
  }

  // Hide dropdown
  const dropdown = document.getElementById("lang-dropdown");
  if (dropdown) dropdown.classList.add("hidden");

  // Re-render UI and Problem Cards in the new language
  applyLanguageToUI();
  renderFirstAidCards();
  renderProblemSelectorGrid();
  renderNearbyHospitals();

  // If voice assistant has previous result, re-match with new language
  if (activeVoiceProblem && activeVoiceProblem.id) {
    const locProblems = getLocalizedProblems(currentLang);
    const matched = locProblems.find(p => p.id === activeVoiceProblem.id);
    if (matched) {
      displayVoiceGuidance({
        id: matched.id,
        title: matched.title,
        category: matched.category,
        urgency: "Safe for First Aid",
        badgeColor: "bg-emerald-100 text-emerald-800",
        summary: matched.summary,
        steps: matched.immediate_steps
      }, false, false); // don't auto-speak on mere language change
    }
  }
}

function applyLanguageToUI() {
  const transObj = (typeof window !== "undefined" && window.TRANSLATIONS) ? window.TRANSLATIONS : (typeof TRANSLATIONS !== "undefined" ? TRANSLATIONS : null);
  if (!transObj) return;
  const t = transObj[currentLang] || transObj["en"];
  if (!t) return;

  const classifierCopy = getClassifierCopy(currentLang);
  const searchMicButton = document.getElementById("search-voice-btn");
  if (searchMicButton) {
    searchMicButton.title = classifierCopy.searchMicLabel;
    searchMicButton.setAttribute("aria-label", classifierCopy.searchMicLabel);
  }
  const classifierMicButton = document.getElementById("ai-voice-btn");
  if (classifierMicButton) {
    classifierMicButton.title = classifierCopy.classifierMicLabel;
    classifierMicButton.setAttribute("aria-label", classifierCopy.classifierMicLabel);
  }
  const classifierLabel = document.querySelector('label[for="ai-symptom-input"]');
  if (classifierLabel) classifierLabel.textContent = classifierCopy.classifierLabel;
  const classifierInput = document.getElementById("ai-symptom-input");
  if (classifierInput) classifierInput.placeholder = classifierCopy.classifierPlaceholder;
  const classifierHelp = document.getElementById("ai-input-help");
  if (classifierHelp) classifierHelp.textContent = classifierCopy.classifierHelp;
  const searchMicDisclaimer = document.getElementById("search-voice-disclaimer");
  if (searchMicDisclaimer) searchMicDisclaimer.textContent = classifierCopy.micPrivacy;

  // 1. Navigation Desktop
  if (document.getElementById("nav-link-home") && t.nav?.home) document.getElementById("nav-link-home").textContent = t.nav.home;
  if (document.getElementById("nav-link-firstaid") && t.nav?.firstAid) document.getElementById("nav-link-firstaid").textContent = t.nav.firstAid;
  if (document.getElementById("nav-link-checker") && t.nav?.symptomChecker) document.getElementById("nav-link-checker").textContent = t.nav.symptomChecker;
  if (document.getElementById("nav-link-ai") && t.nav?.aiClassifier) {
    document.getElementById("nav-link-ai").innerHTML = `<span class="flex items-center gap-1.5"><span>${t.nav.aiClassifier}</span><span class="text-[10px] bg-brand-100 text-brand-700 px-1.5 py-0.5 rounded-full font-bold">ML</span></span>`;
  }
  if (document.getElementById("nav-link-emergency") && t.nav?.emergency) {
    document.getElementById("nav-link-emergency").innerHTML = `<i class="fa-solid fa-triangle-exclamation mr-1 text-xs"></i> <span>${t.nav.emergency}</span>`;
  }
  if (document.getElementById("nav-link-hospitals")) {
    document.getElementById("nav-link-hospitals").innerHTML = `<i class="fa-solid fa-hospital text-teal-600 text-xs"></i> <span>${t.nav?.hospitals || "Hospitals"}</span>`;
  }
  if (document.getElementById("nav-link-kit") && t.nav?.hostelKit) document.getElementById("nav-link-kit").textContent = t.nav.hostelKit;
  if (document.getElementById("nav-link-about") && t.nav?.aboutUs) document.getElementById("nav-link-about").textContent = t.nav.aboutUs;
  if (document.getElementById("nav-link-contact") && t.nav?.contact) document.getElementById("nav-link-contact").textContent = t.nav.contact;
  if (document.getElementById("nav-btn-print") && t.nav?.printGuide) document.getElementById("nav-btn-print").textContent = t.nav.printGuide;
  if (document.getElementById("nav-btn-sos") && t.nav?.sosCall) document.getElementById("nav-btn-sos").textContent = t.nav.sosCall;

  // 2. Navigation Mobile
  if (document.getElementById("mob-nav-home") && t.nav?.home) document.getElementById("mob-nav-home").textContent = t.nav.home;
  if (document.getElementById("mob-nav-firstaid") && t.nav?.firstAid) document.getElementById("mob-nav-firstaid").textContent = t.nav.firstAid;
  if (document.getElementById("mob-nav-checker") && t.nav?.symptomChecker) document.getElementById("mob-nav-checker").textContent = t.nav.symptomChecker;
  if (document.getElementById("mob-nav-ai") && t.nav?.aiClassifier) document.getElementById("mob-nav-ai").textContent = t.nav.aiClassifier;
  if (document.getElementById("mob-nav-emergency") && t.nav?.emergency) document.getElementById("mob-nav-emergency").textContent = t.nav.emergency;
  if (document.getElementById("mob-nav-hospitals")) {
    document.getElementById("mob-nav-hospitals").innerHTML = `<i class="fa-solid fa-hospital text-teal-600"></i> ${t.nav?.hospitals || "Nearby Hospital Finder"}`;
  }
  if (document.getElementById("mob-nav-kit") && t.nav?.hostelKit) document.getElementById("mob-nav-kit").textContent = t.nav.hostelKit;
  if (document.getElementById("mob-nav-about") && t.nav?.aboutUs) document.getElementById("mob-nav-about").textContent = t.nav.aboutUs;
  if (document.getElementById("mob-nav-contact") && t.nav?.contact) document.getElementById("mob-nav-contact").textContent = t.nav.contact;

  // 3. Hero Section
  const heroBadge = document.querySelector("#home .bg-brand-100\\/80 span:last-child");
  if (heroBadge && t.hero?.badge) heroBadge.textContent = t.hero.badge;

  const heroHeading = document.querySelector("#home h1");
  if (heroHeading && t.hero) {
    heroHeading.innerHTML = `${t.hero.title} <br><span class="bg-gradient-to-r from-brand-600 via-sky-600 to-healing-600 bg-clip-text text-transparent">${t.hero.titleHighlight}</span>`;
  }

  const heroSubtitle = document.querySelector("#home p.text-slate-600");
  if (heroSubtitle && t.hero?.subtitle) heroSubtitle.textContent = t.hero.subtitle;

  if (document.getElementById("hero-btn-explore") && t.hero?.btnExplore) {
    document.getElementById("hero-btn-explore").innerHTML = `<i class="fa-solid fa-book-medical text-lg"></i> <span>${t.hero.btnExplore}</span>`;
  }
  if (document.getElementById("hero-btn-check") && t.hero?.btnCheck) {
    document.getElementById("hero-btn-check").innerHTML = `<i class="fa-solid fa-stethoscope text-lg"></i> <span>${t.hero.btnCheck}</span>`;
  }
  if (document.getElementById("hero-btn-emergency") && t.hero?.btnSos) {
    document.getElementById("hero-btn-emergency").innerHTML = `<i class="fa-solid fa-truck-medical text-red-600"></i> <span>${t.hero.btnSos}</span>`;
  }

  const heroSearchInput = document.getElementById("search-input");
  if (heroSearchInput && t.hero?.searchPlaceholder) heroSearchInput.placeholder = t.hero.searchPlaceholder;

  // 5. First Aid Section Header
  const faBadge = document.querySelector("#first-aid .bg-brand-50");
  if (faBadge && t.firstAidSection?.badge) faBadge.innerHTML = `<i class="fa-solid fa-heart-pulse"></i> ${t.firstAidSection.badge}`;

  const faTitle = document.querySelector("#first-aid h2");
  if (faTitle && t.firstAidSection?.title) faTitle.textContent = t.firstAidSection.title;

  const faSub = document.querySelector("#first-aid p.text-slate-600");
  if (faSub && t.firstAidSection?.subtitle) faSub.textContent = t.firstAidSection.subtitle;

  // 6. Symptom Checker Wizard Section & Statements
  if (t.symptomCheckerSection) {
    const sc = t.symptomCheckerSection;
    if (document.getElementById("q1-heading") && sc.q1Title) document.getElementById("q1-heading").textContent = sc.q1Title;
    if (document.getElementById("q1-sub") && sc.q1Sub) document.getElementById("q1-sub").textContent = sc.q1Sub;
    if (document.getElementById("wizard-problem-search") && sc.searchProblemsPlaceholder) {
      document.getElementById("wizard-problem-search").placeholder = sc.searchProblemsPlaceholder;
    }
    if (document.getElementById("q1-statement-text") && sc.decisionStatements?.q1) {
      document.getElementById("q1-statement-text").textContent = sc.decisionStatements.q1;
    }

    if (document.getElementById("q2-heading") && sc.q2Title) document.getElementById("q2-heading").textContent = sc.q2Title;
    if (document.getElementById("q2-sub") && sc.q2Sub) document.getElementById("q2-sub").textContent = sc.q2Sub;
    if (document.getElementById("q2-statement-text") && sc.decisionStatements?.q2) {
      document.getElementById("q2-statement-text").textContent = sc.decisionStatements.q2;
    }
    if (document.getElementById("q2-btn-yes") && sc.btnYes) document.getElementById("q2-btn-yes").textContent = sc.btnYes;
    if (document.getElementById("q2-btn-no") && sc.btnNo) document.getElementById("q2-btn-no").textContent = sc.btnNo;

    if (document.getElementById("q3-heading") && sc.q3Title) document.getElementById("q3-heading").textContent = sc.q3Title;
    if (document.getElementById("q3-sub") && sc.q3Sub) document.getElementById("q3-sub").textContent = sc.q3Sub;
    if (document.getElementById("q3-statement-text") && sc.decisionStatements?.q3) {
      document.getElementById("q3-statement-text").textContent = sc.decisionStatements.q3;
    }
    if (document.getElementById("q3-btn-yes") && sc.btnYes) document.getElementById("q3-btn-yes").textContent = sc.btnYes;
    if (document.getElementById("q3-btn-no") && sc.btnNo) document.getElementById("q3-btn-no").textContent = sc.btnNo;

    if (document.getElementById("q4-heading") && sc.q4Title) document.getElementById("q4-heading").textContent = sc.q4Title;
    if (document.getElementById("q4-sub") && sc.q4Sub) document.getElementById("q4-sub").textContent = sc.q4Sub;
    if (document.getElementById("q4-statement-text") && sc.decisionStatements?.q4) {
      document.getElementById("q4-statement-text").textContent = sc.decisionStatements.q4;
    }

    const wizardBack = document.getElementById("wizard-back-btn");
    if (wizardBack && sc.btnBack) wizardBack.innerHTML = `<i class="fa-solid fa-arrow-left mr-1"></i> ${sc.btnBack}`;
  }

  // 7. Emergency Section
  const emTitle = document.querySelector("#emergency h3.text-slate-900");
  if (emTitle && t.emergencySection?.helplineTitle) emTitle.innerHTML = `<i class="fa-solid fa-phone-volume text-red-600"></i> <span>${t.emergencySection.helplineTitle}</span>`;
}

// ==========================================
// 9. Robust Voice-Based First Aid Assistant Engine
// (Web Speech Recognition + Speech Synthesis)
// ==========================================
let activeSpeechRecognition = null;
let isVoiceListening = false;
let currentVoiceUtterance = null;
let currentVoiceSteps = [];
let voiceSpeechRate = 1.0;
let isVoicePaused = false;
let activeVoiceProblem = null;

function getSpeechLangCode(lang) {
  switch (lang) {
    case "hi": return "hi-IN";
    case "te": return "te-IN";
    case "ta": return "ta-IN";
    case "kn": return "kn-IN";
    default: return "en-IN";
  }
}

function initVoiceAssistant() {
  const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
  const statusApi = document.getElementById("voice-speech-api-status");

  if (!SpeechRec) {
    if (statusApi) {
      statusApi.textContent = "Mic input not supported on this browser (type below)";
      statusApi.className = "text-[11px] font-normal text-amber-500";
    }
    return;
  }

  if (statusApi) {
    statusApi.textContent = "Speech Recognition Ready";
    statusApi.className = "text-[11px] font-normal text-emerald-600";
  }
}

function updateVoiceListeningUI(listening) {
  const micBtn = document.getElementById("main-voice-mic-btn");
  const waveContainer = document.getElementById("voice-wave-container");
  const statusPill = document.getElementById("voice-status-pill");
  const statusDot = document.getElementById("voice-status-dot");
  const statusText = document.getElementById("voice-status-text");
  const t = window.TRANSLATIONS[currentLang]?.voiceSection;

  if (listening) {
    if (micBtn) micBtn.classList.add("mic-listening-active");
    if (waveContainer) {
      waveContainer.classList.add("is-active-wave");
      waveContainer.querySelectorAll(".wave-bar").forEach(b => {
        b.classList.remove("speaking");
        b.classList.add("listening");
      });
    }
    if (statusPill) statusPill.className = "inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-red-100 text-red-700 text-xs sm:text-sm font-bold transition-all";
    if (statusDot) statusDot.className = "w-2.5 h-2.5 rounded-full bg-red-600 animate-ping";
    if (statusText) statusText.textContent = t ? t.listeningText : "Listening... Speak your symptom or emergency now";
  } else {
    if (micBtn) micBtn.classList.remove("mic-listening-active");
    if (waveContainer && !window.speechSynthesis?.speaking) {
      waveContainer.classList.remove("is-active-wave");
      waveContainer.querySelectorAll(".wave-bar").forEach(b => {
        b.classList.remove("listening", "speaking");
      });
    }
    if (statusPill) statusPill.className = "inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-slate-100 text-slate-700 text-xs sm:text-sm font-bold transition-all";
    if (statusDot) statusDot.className = "w-2.5 h-2.5 rounded-full bg-slate-400";
    if (statusText) statusText.textContent = t ? t.readyText : "Click microphone to speak";
  }
}

// Toggles Microphone Listening (Always creates a fresh instance for fault tolerance)
function toggleSpeechRecognition() {
  stopAllSpeech();

  // If already listening, stop current session
  if (isVoiceListening && activeSpeechRecognition) {
    try {
      activeSpeechRecognition.stop();
    } catch (e) {}
    isVoiceListening = false;
    updateVoiceListeningUI(false);
    return;
  }

  const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!SpeechRec) {
    showMicNotSupportedFallback();
    return;
  }

  // Request browser microphone permission cleanly before starting
  if (navigator.mediaDevices && navigator.mediaDevices.getUserMedia) {
    navigator.mediaDevices.getUserMedia({ audio: true })
      .then(stream => {
        // Stop stream tracks so SpeechRecognition has exclusive audio access
        stream.getTracks().forEach(track => track.stop());
        startRecognitionSession(SpeechRec);
      })
      .catch(err => {
        console.warn("[Mic Permission Notice]", err);
        // Try starting SpeechRecognition anyway in case browser allows it
        startRecognitionSession(SpeechRec);
      });
  } else {
    startRecognitionSession(SpeechRec);
  }
}

function startRecognitionSession(SpeechRec) {
  try {
    if (activeSpeechRecognition) {
      try { activeSpeechRecognition.abort(); } catch (e) {}
    }

    const rec = new SpeechRec();
    rec.continuous = false;
    rec.interimResults = true; // Crucial: displays words in real-time as user speaks!
    rec.maxAlternatives = 1;
    rec.lang = getSpeechLangCode(currentLang);

    rec.onstart = () => {
      isVoiceListening = true;
      updateVoiceListeningUI(true);
      const transcriptEl = document.getElementById("voice-transcript-text");
      if (transcriptEl) {
        transcriptEl.textContent = "... (Listening - speak your question or emergency)";
        transcriptEl.classList.add("text-slate-500", "italic");
      }
    };

    let finalTranscript = "";

    rec.onresult = (event) => {
      let interim = "";
      for (let i = event.resultIndex; i < event.results.length; ++i) {
        const result = event.results[i];
        if (result.isFinal) {
          finalTranscript += result[0].transcript;
        } else {
          interim += result[0].transcript;
        }
      }

      const liveDisplay = finalTranscript || interim;
      const transcriptEl = document.getElementById("voice-transcript-text");
      if (transcriptEl && liveDisplay) {
        transcriptEl.textContent = `"${liveDisplay}"`;
        transcriptEl.classList.remove("italic", "text-slate-500");
        transcriptEl.classList.add("text-slate-900");
      }
    };

    rec.onerror = (event) => {
      console.warn("[Speech Recognition Error]", event.error);
      isVoiceListening = false;
      updateVoiceListeningUI(false);
      handleSpeechError(event.error);
    };

    rec.onend = () => {
      isVoiceListening = false;
      updateVoiceListeningUI(false);
      const cleaned = finalTranscript.trim();
      if (cleaned) {
        handleVoiceQuery(cleaned);
      }
    };

    activeSpeechRecognition = rec;
    rec.start();
  } catch (err) {
    console.error("[Speech Recognition Start Failed]", err);
    isVoiceListening = false;
    updateVoiceListeningUI(false);
    handleSpeechError("start-failed");
  }
}

function handleSpeechError(errorType) {
  const statusText = document.getElementById("voice-status-text");
  const transcriptEl = document.getElementById("voice-transcript-text");

  if (errorType === "not-allowed" || errorType === "permission-denied") {
    if (statusText) statusText.textContent = "Microphone access was blocked. Please allow mic in browser.";
    if (transcriptEl) transcriptEl.textContent = "Microphone access blocked. Click the lock/settings icon in your browser URL bar to allow microphone, or type your query below.";
  } else if (errorType === "network") {
    if (statusText) statusText.textContent = "Network issue with browser speech engine.";
    if (transcriptEl) transcriptEl.textContent = "Tip: If testing from desktop file, open via http://localhost:3000 to enable Chrome's cloud speech engine, or type below.";
  } else if (errorType === "no-speech") {
    if (statusText) statusText.textContent = "No speech detected. Please tap mic and speak clearly.";
  } else {
    if (statusText) statusText.textContent = `Mic status: ${errorType}. You can also type below.`;
  }
}

function showMicNotSupportedFallback() {
  alert("Microphone voice recognition is not supported on this browser engine. Please type your query in the box below.");
  document.getElementById("voice-fallback-input")?.focus();
}

function openVoiceAssistantSection() {
  const section = document.getElementById("voice-assistant");
  if (section) {
    section.scrollIntoView({ behavior: "smooth", block: "start" });
    setTimeout(() => {
      toggleSpeechRecognition();
    }, 600);
  }
}

function handleFallbackSubmit() {
  const input = document.getElementById("voice-fallback-input");
  if (!input) return;
  const val = input.value.trim();
  if (!val) return;

  const transcriptEl = document.getElementById("voice-transcript-text");
  if (transcriptEl) {
    transcriptEl.textContent = `"${val}"`;
    transcriptEl.classList.remove("italic", "text-slate-500");
    transcriptEl.classList.add("text-slate-900");
  }

  handleVoiceQuery(val);
  input.value = "";
}

// Multilingual Semantic Intent Parser for Voice Queries
function handleVoiceQuery(queryText) {
  if (!queryText) return;
  const lower = queryText.toLowerCase().trim();
  const currentTrans = window.TRANSLATIONS[currentLang] || window.TRANSLATIONS.en;
  const kw = currentTrans.voiceKeywords || window.TRANSLATIONS.en.voiceKeywords;

  // Helper function to test keyword presence
  const matchesAny = (words) => words && words.some(w => lower.includes(w.toLowerCase()));

  // 1. Critical Emergency Red Flags Check
  const isEmergency = matchesAny(kw.emergency) || matchesAny(window.TRANSLATIONS.en.voiceKeywords.emergency);
  if (isEmergency) {
    const emergencySpeech = {
      en: "CRITICAL EMERGENCY ALERT! Serious life-threatening red flags detected. Stop all activity. Call 112 in India now. Ambulance service 108 availability varies by location; use 112 if unsure. Alert someone nearby.",
      hi: "अति-गंभीर आपातकालीन चेतावनी! जानलेवा खतरे के संकेत मिले हैं। भारत में तुरंत 112 पर कॉल करें। 108 एम्बुलेंस सेवा की उपलब्धता स्थान के अनुसार बदलती है।",
      te: "అత్యవసర హెచ్చరిక! ప్రాణాపాయ సంకేతాలు ఉన్నాయి. భారతదేశంలో వెంటనే 112కు కాల్ చేయండి. 108 అంబులెన్స్ సేవ ప్రాంతాన్ని బట్టి మారుతుంది.",
      ta: "அதிதீவிர அவசர எச்சரிக்கை! இந்தியாவில் உடனடியாக 112-ஐ அழைக்கவும். 108 ஆம்புலன்ஸ் சேவை இடத்தைப் பொறுத்து மாறலாம்.",
      kn: "ಅತ್ಯಂತ ತುರ್ತು ಎಚ್ಚರಿಕೆ! ಭಾರತದಲ್ಲಿ ತಕ್ಷಣ 112ಕ್ಕೆ ಕರೆ ಮಾಡಿ. 108 ಆಂಬ್ಯುಲೆನ್ಸ್ ಸೇವೆ ಸ್ಥಳದಿಂದ ಸ್ಥಳಕ್ಕೆ ಬದಲಾಗುತ್ತದೆ."
    };

    const emergencyGuidance = {
      id: "emergency-sos",
      title: currentLang === "hi" ? "अति-गंभीर आपातकालीन चेतावनी" : (currentLang === "te" ? "అత్యవసర హెచ్చరిక" : "CRITICAL EMERGENCY ALERT"),
      category: "Immediate Hospital Emergency",
      urgency: "CRITICAL",
      badgeColor: "bg-red-600 text-white",
      summary: emergencySpeech[currentLang] || emergencySpeech.en,
      steps: [
        currentLang === "hi" ? "भारत में तुरंत 112 पर कॉल करें।" : "Call 112 in India now. Ambulance 108 availability varies by location.",
        currentLang === "hi" ? "अपने हॉस्टल वार्डन या रूममेट को तुरंत सूचित करें।" : "Alert your hostel warden, roommate, or campus health security right now.",
        currentLang === "hi" ? "मरीज को सुरक्षित आरामदायक स्थिति में बैठाएं।" : "Keep the patient seated in a comfortable supported position.",
        currentLang === "hi" ? "अकेले गाड़ी चलाने या चलने का प्रयास बिल्कुल न करें।" : "Do NOT attempt to walk or drive alone. Stay on the line with the operator."
      ]
    };

    displayVoiceGuidance(emergencyGuidance, true);
    return;
  }

  // 2. Emergency Helplines Check
  const isHelpline = matchesAny(kw.helpline) || matchesAny(window.TRANSLATIONS.en.voiceKeywords.helpline) || lower.includes("112") || lower.includes("108");
  if (isHelpline) {
    const helplineSpeech = {
      en: "In India, call 112 for emergency help. Ambulance service 108 availability varies by location; use 112 if unsure.",
      hi: "भारत में आपातकालीन सहायता के लिए 112 पर कॉल करें। 108 एम्बुलेंस सेवा की उपलब्धता स्थान के अनुसार बदलती है।",
      te: "భారతదేశంలో అత్యవసర సహాయం కోసం 112కు కాల్ చేయండి. 108 అంబులెన్స్ సేవ ప్రాంతాన్ని బట్టి మారుతుంది.",
      ta: "இந்தியாவில் அவசர உதவிக்கு 112-ஐ அழைக்கவும். 108 ஆம்புலன்ஸ் சேவை இடத்தைப் பொறுத்து மாறலாம்.",
      kn: "ಭಾರತದಲ್ಲಿ ತುರ್ತು ಸಹಾಯಕ್ಕಾಗಿ 112ಕ್ಕೆ ಕರೆ ಮಾಡಿ. 108 ಆಂಬ್ಯುಲೆನ್ಸ್ ಸೇವೆ ಸ್ಥಳದಿಂದ ಸ್ಥಳಕ್ಕೆ ಬದಲಾಗುತ್ತದೆ."
    };

    const helplineGuidance = {
      id: "emergency-helplines",
      title: currentLang === "hi" ? "भारत के आपातकालीन नंबर" : "Emergency Contacts (India)",
      category: "Helpline Directory",
      urgency: "Emergency",
      badgeColor: "bg-red-100 text-red-800",
      summary: helplineSpeech[currentLang] || helplineSpeech.en,
      steps: [
        "112 - All-in-One National Emergency Helpline (Police, Fire, Ambulance)",
        "108 - Ambulance service; availability varies by location. Call 112 if unsure."
      ]
    };

    displayVoiceGuidance(helplineGuidance, false);
    return;
  }

  // 3. Match against the 8 First Aid Problems
  let problemId = null;

  if (matchesAny(kw.burns) || matchesAny(window.TRANSLATIONS.en.voiceKeywords.burns)) {
    problemId = "minor-burns";
  } else if (matchesAny(kw.cuts) || matchesAny(window.TRANSLATIONS.en.voiceKeywords.cuts)) {
    problemId = "cuts-and-wounds";
  } else if (matchesAny(kw.nosebleed) || matchesAny(window.TRANSLATIONS.en.voiceKeywords.nosebleed)) {
    problemId = "nosebleeds";
  } else if (matchesAny(kw.fever) || matchesAny(window.TRANSLATIONS.en.voiceKeywords.fever)) {
    problemId = "fever";
  } else if (matchesAny(kw.headache) || matchesAny(window.TRANSLATIONS.en.voiceKeywords.headache)) {
    problemId = "headache";
  } else if (matchesAny(kw.sprains) || matchesAny(window.TRANSLATIONS.en.voiceKeywords.sprains)) {
    problemId = "sprains";
  } else if (matchesAny(kw.insectBites) || matchesAny(window.TRANSLATIONS.en.voiceKeywords.insectBites)) {
    problemId = "insect-bites";
  } else if (matchesAny(kw.diarrhoea) || matchesAny(window.TRANSLATIONS.en.voiceKeywords.diarrhoea)) {
    problemId = "mild-diarrhoea";
  }

  // Fallback to ML classifier if direct keyword did not hit
  if (!problemId) {
    const mlRes = clientSidePredict(queryText);
    if (!mlRes.low_confidence) {
      const found = FIRST_AID_DATA.find(p => p.title.toLowerCase().includes(mlRes.predicted_category.toLowerCase().split(" ")[0]));
      if (found) problemId = found.id;
    }
  }

  if (problemId) {
    const localizedList = getLocalizedProblems(currentLang);
    const matched = localizedList.find(p => p.id === problemId);
    if (matched) {
      displayVoiceGuidance({
        id: matched.id,
        title: matched.title,
        category: matched.category,
        urgency: "Safe for First Aid",
        badgeColor: "bg-emerald-100 text-emerald-800",
        summary: matched.summary,
        steps: matched.immediate_steps
      }, false);
      return;
    }
  }

  // Inconclusive fallback
  const inconclusiveGuidance = {
    id: "inconclusive",
    title: currentLang === "hi" ? "स्पष्ट मार्गदर्शन उपलब्ध नहीं" : "Guidance Inconclusive",
    category: "Assessment",
    urgency: "Consult Clinic",
    badgeColor: "bg-amber-100 text-amber-800",
    summary: currentLang === "hi" 
      ? "आपकी आवाज हमारे मानक 8 प्राथमिक चिकित्सा विषयों से मेल नहीं खाती। कृपया अपनी समस्या को स्पष्ट शब्दों में कहें।"
      : "I could not confidently match your voice request to one of our standard minor first-aid protocols.",
    steps: [
      currentLang === "hi" ? "कृपया अपनी समस्या दोबारा कहें (जैसे 'हाथ जल गया', 'मोच', या 'नाक से खून')।" : "Please rephrase your symptom (e.g., 'burned finger', 'twisted ankle', or 'nosebleed').",
      currentLang === "hi" ? "यदि आप अस्वस्थ महसूस कर रहे हैं, तो अपने कॉलेज स्वास्थ्य केंद्र जाएं।" : "If you are feeling unwell, visit your campus health clinic or hostel doctor.",
      currentLang === "hi" ? "आपात स्थिति में तुरंत 112 पर कॉल करें।" : "For critical emergencies, call 112 immediately."
    ]
  };
  displayVoiceGuidance(inconclusiveGuidance, false);
}

function displayVoiceGuidance(guidance, isEmergency = false, autoSpeak = true) {
  const container = document.getElementById("voice-response-container");
  const titleEl = document.getElementById("voice-result-title");
  const catEl = document.getElementById("voice-result-category");
  const summaryEl = document.getElementById("voice-result-summary");
  const badgeEl = document.getElementById("voice-urgency-badge");
  const stepsBox = document.getElementById("voice-steps-box");
  const iconBox = document.getElementById("voice-result-icon");

  if (!container || !titleEl || !catEl || !summaryEl || !badgeEl || !stepsBox) return;

  activeVoiceProblem = guidance;
  currentVoiceSteps = guidance.steps;

  titleEl.textContent = guidance.title;
  catEl.textContent = guidance.category;
  summaryEl.textContent = guidance.summary;
  badgeEl.className = `px-2.5 py-1 rounded-full text-xs font-extrabold ${guidance.badgeColor}`;
  badgeEl.textContent = guidance.urgency;

  if (iconBox) {
    if (isEmergency) {
      iconBox.className = "w-9 h-9 rounded-xl bg-red-600 text-white flex items-center justify-center text-base animate-pulse";
      iconBox.innerHTML = '<i class="fa-solid fa-triangle-exclamation"></i>';
    } else {
      iconBox.className = "w-9 h-9 rounded-xl bg-teal-600 text-white flex items-center justify-center text-base";
      iconBox.innerHTML = '<i class="fa-solid fa-notes-medical"></i>';
    }
  }

  stepsBox.innerHTML = guidance.steps.map((step, idx) => `
    <div id="voice-step-item-${idx}" class="voice-step-row flex items-start gap-2.5 p-2.5 rounded-xl bg-white border border-slate-200 text-xs sm:text-sm text-slate-700 transition-all">
      <span class="w-5 h-5 rounded-full bg-teal-100 text-teal-800 font-bold text-xs flex items-center justify-center flex-shrink-0 mt-0.5">
        ${idx + 1}
      </span>
      <span class="leading-relaxed">${step}</span>
    </div>
  `).join("");

  container.classList.remove("hidden");

  if (autoSpeak) {
    speakCurrentResult();
  }
}

// Multilingual Speech Synthesis Pipeline
function speakCurrentResult() {
  if (!("speechSynthesis" in window)) {
    console.warn("SpeechSynthesis not supported.");
    return;
  }

  stopAllSpeech();
  if (!activeVoiceProblem) return;

  const synth = window.speechSynthesis;
  const isEmergency = activeVoiceProblem.urgency === "CRITICAL";

  let textToSpeak = `${activeVoiceProblem.title}. ${activeVoiceProblem.summary} `;
  activeVoiceProblem.steps.forEach((step, idx) => {
    textToSpeak += `${idx + 1}. ${step}. `;
  });

  const utterance = new SpeechSynthesisUtterance(textToSpeak);
  utterance.rate = voiceSpeechRate;
  utterance.pitch = isEmergency ? 1.1 : 1.0;
  utterance.lang = getSpeechLangCode(currentLang);

  // Match system voice for chosen language if available
  const voices = synth.getVoices();
  const langPrefix = getSpeechLangCode(currentLang).substring(0, 2);
  const matchedVoice = voices.find(v => v.lang.toLowerCase().startsWith(langPrefix));
  if (matchedVoice) {
    utterance.voice = matchedVoice;
  }

  const waveContainer = document.getElementById("voice-wave-container");
  const btnReadText = document.getElementById("btn-read-text");

  utterance.onstart = () => {
    if (waveContainer) {
      waveContainer.classList.add("is-active-wave");
      waveContainer.querySelectorAll(".wave-bar").forEach(b => {
        b.classList.remove("listening");
        b.classList.add("speaking");
      });
    }
    if (btnReadText) btnReadText.textContent = "Speaking...";
  };

  utterance.onend = () => {
    if (waveContainer) {
      waveContainer.classList.remove("is-active-wave");
      waveContainer.querySelectorAll(".wave-bar").forEach(b => {
        b.classList.remove("speaking");
      });
    }
    if (btnReadText) btnReadText.textContent = "Read Aloud";
  };

  utterance.onerror = () => {
    if (waveContainer) waveContainer.classList.remove("is-active-wave");
    if (btnReadText) btnReadText.textContent = "Read Aloud";
  };

  currentVoiceUtterance = utterance;
  synth.speak(utterance);
}

function pauseOrResumeSpeech() {
  if (!("speechSynthesis" in window)) return;
  const synth = window.speechSynthesis;
  const btn = document.getElementById("btn-voice-pause");

  if (synth.speaking && !synth.paused) {
    synth.pause();
    isVoicePaused = true;
    if (btn) btn.innerHTML = '<i class="fa-solid fa-play"></i> <span>Resume</span>';
    document.getElementById("voice-wave-container")?.classList.remove("is-active-wave");
  } else if (synth.paused) {
    synth.resume();
    isVoicePaused = false;
    if (btn) btn.innerHTML = '<i class="fa-solid fa-pause"></i> <span>Pause</span>';
    document.getElementById("voice-wave-container")?.classList.add("is-active-wave");
  }
}

function stopAllSpeech() {
  if ("speechSynthesis" in window) {
    window.speechSynthesis.cancel();
  }
  isVoicePaused = false;
  const btnPause = document.getElementById("btn-voice-pause");
  if (btnPause) btnPause.innerHTML = '<i class="fa-solid fa-pause"></i> <span>Pause</span>';
  const btnReadText = document.getElementById("btn-read-text");
  if (btnReadText) btnReadText.textContent = "Read Aloud";
  document.getElementById("voice-wave-container")?.classList.remove("is-active-wave");
}

function updateVoiceSpeed(rateVal) {
  voiceSpeechRate = parseFloat(rateVal) || 1.0;
  if (window.speechSynthesis?.speaking) {
    speakCurrentResult();
  }
}

// ==========================================
// 10. Nearby Hospitals Directory & Emergency Locator
// ==========================================
const HOSPITALS_DATA = [
  {
    id: "hosp-hyd-1",
    name: "Osmania General Hospital",
    city: "Hyderabad",
  },
  {
    id: "hosp-hyd-2",
    name: "Apollo Health City Hospital",
    city: "Hyderabad",
  },
  {
    id: "hosp-hyd-3",
    name: "NIMS (Nizam's Institute of Medical Sciences)",
    city: "Hyderabad",
  },
  {
    id: "hosp-blr-1",
    name: "Victoria Hospital (BMCRI)",
    city: "Bengaluru",
  },
  {
    id: "hosp-blr-2",
    name: "Manipal Hospital",
    city: "Bengaluru",
  },
  {
    id: "hosp-del-1",
    name: "AIIMS (All India Institute of Medical Sciences)",
    city: "Delhi",
  },
  {
    id: "hosp-mum-1",
    name: "KEM Hospital (King Edward Memorial)",
    city: "Mumbai",
  },
  {
    id: "hosp-chn-1",
    name: "Rajiv Gandhi Government General Hospital",
    city: "Chennai",
  }
];

function renderNearbyHospitals(filterCity = "all") {
  const container = document.getElementById("hospitals-cards-grid");
  if (!container) return;

  const currentSelect = document.getElementById("hospital-city-select");
  const selectedCity = currentSelect ? currentSelect.value : filterCity;

  const list = (selectedCity === "all") 
    ? HOSPITALS_DATA 
    : HOSPITALS_DATA.filter(h => h.city.toLowerCase() === selectedCity.toLowerCase());

  if (list.length === 0) {
    container.innerHTML = `
      <div class="col-span-full py-10 text-center bg-slate-50 rounded-3xl border border-dashed border-slate-300">
        <i class="fa-solid fa-hospital-slash text-2xl text-slate-400 mb-2"></i>
        <h4 class="text-base font-bold text-slate-700">No hospital map searches are listed for this city</h4>
        <p class="text-xs text-slate-500 mt-1">Please select "All Available Hospitals" or call 112 for emergencies.</p>
        <button type="button" onclick="filterHospitalsByCity('all')" class="mt-3 px-4 py-1.5 text-xs font-bold text-teal-700 bg-teal-50 rounded-xl">View All Hospitals</button>
      </div>
    `;
    return;
  }

  container.innerHTML = list.map(h => `
    <div class="bg-white rounded-3xl p-6 shadow-sm border border-slate-200/90 hover:shadow-lg hover:border-teal-300 transition-all flex flex-col justify-between">
      <div>
        <div class="flex items-start justify-between gap-3 mb-3">
          <div class="flex items-center gap-3">
            <div class="w-12 h-12 rounded-2xl bg-teal-50 text-teal-600 flex items-center justify-center text-xl flex-shrink-0 shadow-sm">
              <i class="fa-solid fa-hospital"></i>
            </div>
            <div>
              <span class="text-[10px] font-extrabold uppercase tracking-wider text-teal-700 bg-teal-50 px-2 py-0.5 rounded-md">${h.city}</span>
              <h3 class="text-lg font-extrabold text-slate-900 mt-1 leading-snug">${h.name}</h3>
            </div>
          </div>
        </div>

        <p class="text-xs text-slate-500 font-medium mb-3">Open a map search to check the current location and contact details.</p>
      </div>

      <!-- Action Buttons -->
      <div class="pt-4 border-t border-slate-100 flex items-center gap-2">
        <a href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${h.name} ${h.city}`)}" target="_blank" rel="noopener noreferrer" class="w-full py-2.5 px-3 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold text-xs flex items-center justify-center gap-1.5 border border-slate-200 transition">
          <i class="fa-solid fa-map-location-dot text-brand-600"></i> <span>Search on Maps</span>
        </a>
      </div>
    </div>
  `).join("");
}

function filterHospitalsByCity(city) {
  const select = document.getElementById("hospital-city-select");
  if (select && select.value !== city) {
    select.value = city;
  }
  renderNearbyHospitals(city);
}

// ==========================================
// 10. Hero Feature Quick Picks
// ==========================================
const FEATURE_CLASSIFIER_EXAMPLES = [
  { title: "Minor burn", description: "Red, painful skin after touching a hot kettle.", icon: "fa-fire-flame-curved", text: "Kettle burn on hand with red painful skin without blisters" },
  { title: "Paper cut", description: "A small cut with minor bleeding.", icon: "fa-bandage", text: "Paper cut on finger while turning textbook pages, minor bleeding" },
  { title: "Nosebleed", description: "Bleeding after dry air or a minor knock.", icon: "fa-droplet", text: "Bleeding from nose after sitting in dry hostel air-conditioned room" },
  { title: "Twisted ankle", description: "Mild swelling after a misstep.", icon: "fa-person-walking", text: "Twisted ankle on hostel stairs, mild swelling, can limp slowly" }
];

const FEATURE_MEDICAL_SOURCES = [
  { name: "WHO · Burns", description: "World Health Organization burn prevention and care.", url: "https://www.who.int/news-room/fact-sheets/detail/burns", icon: "fa-fire-flame-curved", color: "text-rose-600 bg-rose-50" },
  { name: "NHS · Burns & scalds", description: "First-aid steps and when to seek medical help.", url: "https://www.nhs.uk/conditions/burns-and-scalds/", icon: "fa-hand-holding-medical", color: "text-blue-600 bg-blue-50" },
  { name: "NHS · Cuts & grazes", description: "Care for minor cuts and warning signs.", url: "https://www.nhs.uk/conditions/cuts-and-grazes/", icon: "fa-bandage", color: "text-emerald-600 bg-emerald-50" },
  { name: "NHS · Poisoning", description: "What to do if someone may have swallowed something harmful.", url: "https://www.nhs.uk/conditions/poisoning/", icon: "fa-triangle-exclamation", color: "text-amber-600 bg-amber-50" }
];

function renderFeatureQuickPicks(feature) {
  const problems = getLocalizedProblems(currentLang);
  const quickPickButton = (title, description, icon, action, id, index) => `
    <button type="button" class="feature-pick flex items-center gap-3 p-3.5 text-left bg-white rounded-2xl border border-slate-200 hover:border-brand-300"
            data-pick-action="${action}" data-pick-id="${id}">
      <span class="flex items-center justify-center w-10 h-10 rounded-xl ${index % 2 === 0 ? "bg-brand-50 text-brand-600" : "bg-emerald-50 text-emerald-600"} flex-shrink-0">
        <i class="fa-solid ${icon}" aria-hidden="true"></i>
      </span>
      <span class="min-w-0 flex-1">
        <span class="block text-sm font-bold text-slate-800">${escapeHtml(title)}</span>
        <span class="block text-xs text-slate-500">${escapeHtml(description)}</span>
      </span>
      <i class="fa-solid fa-arrow-right text-xs text-slate-400" aria-hidden="true"></i>
    </button>
  `;

  const panels = {
    "first-aid": {
      eyebrow: "Pick a guide",
      title: "What would you like help with?",
      description: "Choose a topic to jump straight to its step-by-step guide.",
      icon: "fa-kit-medical",
      picks: problems.map((problem, index) => quickPickButton(problem.title, problem.category, problem.icon, "first-aid", problem.id, index)),
      footer: `<a href="#first-aid" class="inline-flex items-center gap-2 text-sm font-bold text-brand-700 hover:text-brand-900">Browse all 8 first-aid guides <i class="fa-solid fa-arrow-right" aria-hidden="true"></i></a>`
    },
    "decision-tree": {
      eyebrow: "Interactive symptom checker",
      title: "Start with what you're experiencing",
      description: "Select a concern to begin the guided yes/no questions.",
      icon: "fa-diagram-project",
      picks: problems.map((problem, index) => quickPickButton(problem.title, problem.category, problem.icon, "decision-tree", problem.id, index)),
      footer: `<span class="text-xs text-slate-500"><i class="fa-solid fa-shield-heart text-emerald-600 mr-1" aria-hidden="true"></i>Educational guidance only—not a diagnosis.</span>`
    },
    "ml-classifier": {
      eyebrow: "Try a sample",
      title: "See the classifier in action",
      description: "Choose an example to run the educational symptom classifier.",
      icon: "fa-microchip",
      picks: FEATURE_CLASSIFIER_EXAMPLES.map((example, index) => quickPickButton(example.title, example.description, example.icon, "classifier", String(index), index)),
      footer: `<span class="text-xs text-slate-500"><i class="fa-solid fa-circle-info text-indigo-500 mr-1" aria-hidden="true"></i>Predictions are educational demonstrations, not medical diagnoses.</span>`
    },
    "sources": {
      eyebrow: "Trusted references",
      title: "Explore the evidence behind the guides",
      description: "Open official WHO and NHS first-aid references in a new tab.",
      icon: "fa-shield-halved",
      picks: FEATURE_MEDICAL_SOURCES.map((source) => `
        <a class="feature-source-link flex items-center gap-3 p-3.5 bg-white rounded-2xl border border-slate-200 hover:border-rose-200"
           href="${source.url}" target="_blank" rel="noopener noreferrer">
          <span class="flex items-center justify-center w-10 h-10 rounded-xl ${source.color} flex-shrink-0">
            <i class="fa-solid ${source.icon}" aria-hidden="true"></i>
          </span>
          <span class="min-w-0 flex-1">
            <span class="block text-sm font-bold text-slate-800">${escapeHtml(source.name)}</span>
            <span class="block text-xs text-slate-500">${escapeHtml(source.description)}</span>
          </span>
          <i class="fa-solid fa-arrow-up-right-from-square text-xs text-slate-400" aria-hidden="true"></i>
        </a>
      `),
      footer: `<a href="#about" class="inline-flex items-center gap-2 text-sm font-bold text-brand-700 hover:text-brand-900">View all sources and project information <i class="fa-solid fa-arrow-right" aria-hidden="true"></i></a>`
    }
  };
  const panel = panels[feature];
  if (!panel) return "";

  return `
    <div class="overflow-hidden rounded-3xl border border-slate-200 bg-gradient-to-br from-white via-white to-brand-50/60 p-5 shadow-lg sm:p-7">
      <div class="flex items-start justify-between gap-4">
        <div class="flex items-start gap-3">
          <span class="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-2xl bg-brand-100 text-brand-700">
            <i class="fa-solid ${panel.icon}" aria-hidden="true"></i>
          </span>
          <div>
            <span class="text-[11px] font-bold uppercase tracking-wider text-brand-700">${panel.eyebrow}</span>
            <h3 class="mt-0.5 text-lg font-extrabold text-slate-900">${panel.title}</h3>
            <p class="mt-1 text-sm text-slate-500">${panel.description}</p>
          </div>
        </div>
        <button type="button" data-close-feature-picks aria-label="Close related options" class="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-xl text-slate-500 hover:bg-slate-100 hover:text-slate-800">
          <i class="fa-solid fa-xmark" aria-hidden="true"></i>
        </button>
      </div>
      <div class="mt-5 grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-4">${panel.picks.join("")}</div>
      <div class="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-slate-200/80 pt-4">${panel.footer}</div>
    </div>
  `;
}

function toggleFeatureQuickPicks(feature) {
  const panel = document.getElementById("feature-quick-picks");
  const content = document.getElementById("feature-quick-picks-content");
  if (!panel || !content) return;

  const activeButton = document.querySelector(`[data-feature="${feature}"]`);
  const alreadyOpen = !panel.classList.contains("hidden") && panel.dataset.activeFeature === feature;
  document.querySelectorAll("[data-feature]").forEach(button => button.setAttribute("aria-expanded", "false"));

  if (alreadyOpen) {
    panel.classList.add("hidden");
    panel.classList.remove("is-open");
    panel.setAttribute("aria-hidden", "true");
    delete panel.dataset.activeFeature;
    return;
  }

  content.innerHTML = renderFeatureQuickPicks(feature);
  panel.dataset.activeFeature = feature;
  panel.classList.remove("hidden", "is-open");
  panel.setAttribute("aria-hidden", "false");
  if (activeButton) activeButton.setAttribute("aria-expanded", "true");
  requestAnimationFrame(() => panel.classList.add("is-open"));
}

function handleFeatureQuickPick(action, id) {
  if (action === "first-aid") {
    let card = document.getElementById(`card-${id}`);
    if (!card) {
      clearSearch();
      card = document.getElementById(`card-${id}`);
    }
    const details = document.getElementById(`extra-${id}`);
    if (card) card.scrollIntoView({ behavior: "smooth", block: "center" });
    if (details && details.classList.contains("hidden")) toggleCardDetails(id);
    return;
  }

  if (action === "decision-tree") {
    const problem = getLocalizedProblems(currentLang).find(item => item.id === id);
    if (!problem) return;
    clearWizardProblemSearch();
    resetWizard();
    const checker = document.getElementById("symptom-checker");
    if (checker) checker.scrollIntoView({ behavior: "smooth", block: "start" });
    const option = document.querySelector(`[data-problem-id="${id}"]`);
    selectProblem(id, problem.title, option);
    return;
  }

  if (action === "classifier") {
    const example = FEATURE_CLASSIFIER_EXAMPLES[Number(id)];
    if (!example) return;
    const classifier = document.getElementById("ai-classifier");
    if (classifier) classifier.scrollIntoView({ behavior: "smooth", block: "start" });
    setAiExample(example.text);
  }
}

// ==========================================
// 11. Initial Execution on Page Load
// ==========================================
async function loadFirstAidCatalogue() {
  const serviceStatus = document.getElementById("service-status");
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 3000);

  try {
    const [healthResponse, guidesResponse] = await Promise.all([
      fetch("/api/health", { signal: controller.signal }),
      fetch("/api/firstaid", { signal: controller.signal })
    ]);
    if (!healthResponse.ok || !guidesResponse.ok) {
      throw new Error(`Health service returned ${healthResponse.status}/${guidesResponse.status}`);
    }

    const [health, guides] = await Promise.all([
      healthResponse.json(),
      guidesResponse.json()
    ]);
    const colorStyles = {
      amber: ["text-amber-400", "bg-amber-950"],
      blue: ["text-teal-400", "bg-teal-950"],
      rose: ["text-rose-400", "bg-rose-950"],
      orange: ["text-orange-400", "bg-orange-950"],
      indigo: ["text-emerald-400", "bg-emerald-950"],
      emerald: ["text-emerald-400", "bg-emerald-950"],
      teal: ["text-teal-400", "bg-teal-950"],
      cyan: ["text-teal-400", "bg-cyan-950"]
    };
    const requiredLists = ["common_symptoms", "immediate_steps", "things_to_avoid", "warning_signs", "when_to_visit_doctor", "references"];
    if (health.status !== "online" || health.database_ready !== true
      || guides.status !== "success" || !Array.isArray(guides.data)
      || guides.data.length === 0
      || guides.data.some(guide => !guide.id || !guide.title || requiredLists.some(key => !Array.isArray(guide[key])))) {
      throw new Error("Health service returned an invalid database catalogue");
    }

    FIRST_AID_DATA = guides.data.map(guide => {
      const [iconColor, bgIcon] = colorStyles[guide.color] || colorStyles.teal;
      return { ...guide, iconColor: guide.iconColor || iconColor, bgIcon: guide.bgIcon || bgIcon };
    });
    if (serviceStatus) serviceStatus.textContent = "Connected · SQLite guide catalogue";
  } catch (error) {
    console.warn("[Services] Backend unavailable; using built-in guide catalogue:", error);
    if (serviceStatus) serviceStatus.textContent = "Offline mode · built-in guides active";
  } finally {
    clearTimeout(timeout);
  }
}

document.addEventListener("DOMContentLoaded", async () => {
  await loadFirstAidCatalogue();
  // Apply language (persisted or default)
  applyLanguageToUI();
  renderFirstAidCards();
  renderProblemSelectorGrid();
  renderNearbyHospitals("Hyderabad");
  initHostelKitChecklist();

  document.querySelectorAll("[data-feature]").forEach(button => {
    button.addEventListener("click", () => toggleFeatureQuickPicks(button.dataset.feature));
  });

  const quickPicks = document.getElementById("feature-quick-picks");
  if (quickPicks) {
    quickPicks.addEventListener("click", event => {
      const closeButton = event.target.closest("[data-close-feature-picks]");
      if (closeButton) {
        const activeButton = document.querySelector(`[data-feature="${quickPicks.dataset.activeFeature}"]`);
        if (activeButton) {
          activeButton.setAttribute("aria-expanded", "false");
          activeButton.focus();
        }
        quickPicks.classList.add("hidden");
        quickPicks.classList.remove("is-open");
        quickPicks.setAttribute("aria-hidden", "true");
        delete quickPicks.dataset.activeFeature;
        return;
      }

      const pickButton = event.target.closest("[data-pick-action]");
      if (pickButton) handleFeatureQuickPick(pickButton.dataset.pickAction, pickButton.dataset.pickId);
    });
  }
});

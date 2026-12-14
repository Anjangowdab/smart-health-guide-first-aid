# Smart Health Guide – First Aid and Doctor Assistance System

A modern, responsive, educational healthcare guidance web platform designed for college students, hostel residents, and campus communities.

---

## 🎯 1. Project Objective & Vision
Living away from home in campus hostels often poses challenges during minor injuries or acute symptoms (such as kettle burns, mess food diarrhoea, twisted ankles on stairs, or late-night study headaches). 

**Smart Health Guide** serves as an interactive educational aid to:
1. Provide instant, step-by-step verified first-aid instructions for 8 common minor health problems.
2. Guide students through interactive **YES/NO decision-tree questions** to assess severity and knowing when to see a doctor.
3. Demonstrate **AI/ML symptom classification** to map free-text symptoms to educational first-aid categories; model scores are not clinical probabilities or diagnoses.
4. Provide emergency instructions for India using **112**; ambulance service **108** is clearly marked as location-dependent.

> **Important Safety & Medical Disclaimer:**
> This website is an educational learning aid. It does **not** diagnose medical conditions, prescribe medications, or replace professional medical consultations.

---

## 🏥 2. Core Features

### A. Eight Common Health Problems (Verified via WHO, NHS, MedlinePlus)
Detailed cards with symptoms, numbered immediate steps, "Things to AVOID", warning signs, doctor consultation advice, and verified references:
1. **Minor Burns** (Kettles, hot water, irons)
2. **Cuts and Wounds** (Paper cuts, kitchen nicks, scrapes)
3. **Nosebleeds** (Epistaxis from dry dorm air or allergies)
4. **Fever** (Mild viral temperatures, body chills)
5. **Headache** (Tension, eye strain, dehydration, exam stress)
6. **Sprains** (Ankle/wrist twists, R.I.C.E. protocol)
7. **Insect Bites** (Mosquitoes, ants, bedbugs, bee stings)
8. **Mild Diarrhoea** (Mess food recovery, ORS preparation, BRAT diet)

### B. Interactive Symptom Checker (Decision-Tree Engine)
- 4-step interactive wizard with real-time animated progress bar.
- Uses **IF-ELSE decision-tree logic**:
  - `IF serious red flags present -> IMMEDIATE EMERGENCY PROTOCOL (SOS 112)`
  - `IF severe symptoms OR condition worsening -> CLINICAL EVALUATION within 12-24h`
  - `IF mild and stable -> SELF-CARE & FIRST-AID PROTOCOL`
- Back, Next, and Start Over navigation controls.

### C. AI-Based Symptom Classification (Machine Learning)
- Trained on `dataset.csv` with 77 example descriptions across eight guide categories and emergency red flags; the dataset is not clinically validated.
- Combines the existing **TF-IDF model** with a local multilingual symptom/synonym rule layer and typo-tolerant English matching for English, Hindi, Telugu, Tamil, and Kannada. It covers the eight first-aid guides plus common digestive, respiratory, eye, ear, dental, skin, fracture, animal-bite, and other injury concerns.
- Checks emergency warning signs before model scoring and displays a prominent red alert with India's **112** number when a warning phrase is recognized.
- Shows the identified issue, category, risk caveat, recognized phrases, possible first aid, actions to avoid, and when to seek medical care. Unclear descriptions receive a follow-up question rather than an invented diagnosis.
- Shows a **classification match score out of 100** with confidence labels. This heuristic/model score is not a clinical probability, diagnosis, or severity assessment; a high score never means an injury is harmless.
- Provides microphone input for both health-guide search and symptom classification. Speech recognition uses the browser's speech service and its privacy settings; typing remains available.

### D. Emergency Assistance Section (India)
- Prominent pulsing high-priority red alert banner.
- India emergency number **112** with a one-tap call link.
- Ambulance service **108** is marked as location-dependent; call 112 if unavailable or unsure.
- No unverified campus or additional emergency contacts are displayed.
- Action protocols for critical life-threatening conditions (Severe arterial bleeding, Breathing difficulty, Unconsciousness, severe burns, Chest pain, Anaphylaxis), plus snakebite, animal-bite, suspected-poisoning, and food-related illness guidance.
- Clear advice not to use snacks or force activity to keep someone going; food or drink is only suggested for mild food-related illness when the person is fully alert and can swallow safely.

### E. Additional Student Tools
- **Live Instant Search Bar**: Shows matching guide suggestions below the search field and filters guides as you type.
- **Hostel First-Aid Kit Checklist**: Interactive 10-item checklist with automatic browser `localStorage` persistence.
- **Print / Save PDF**: Dedicated printable cheat-sheets and handbooks formatted with clean `@media print` CSS.
- **Frequently Asked Questions (FAQ)**: Accordion answering mess food hygiene, toothpastes on burns myths, Ottawa ankle rules, and the 20-20-20 screen rule.

---

## 💻 3. Technical Architecture & File Structure

```
IDT PROJECT/
├── index.html          # Semantic HTML5, Tailwind CSS, FontAwesome 6, accessible UI
├── style.css           # Healthcare theme, responsive styling, print stylesheets
├── script.js           # Client-side decision tree, in-browser ML inference & DOM controller
├── dataset.csv         # Symptom dataset for 8 minor categories + emergency red flags
├── model.py            # TF-IDF model, multilingual issue matching, emergency-first classifier
├── app.py              # Python Flask REST API server serving guides, triage, and ML endpoints
├── test_health_classifier.py # Focused multilingual, confidence, and emergency-safety tests
├── serve.js            # Node.js lightweight static server for instant local launch
├── requirements.txt    # Python dependencies (flask, pandas, scikit-learn, numpy)
└── README.md           # Complete project documentation
```

---

## 🚀 4. How to Run the Project

You can run the application in any of the following three ways:

### Full Website: Flask API and SQLite
The full-stack website uses Flask for the API and serves the frontend on the same origin. The guide catalogue is stored in SQLite at `instance/smart_health.db` and seeded from the maintained guide records when the app starts. The browser loads the catalogue from `/api/firstaid`; the classifier and triage use their Flask API routes. Frontend routes and static assets are resolved from the project directory, so the server can also be started when the current working directory is elsewhere.

Install dependencies and start the backend:
```bash
pip install -r requirements.txt
python app.py
```
Then open: [http://127.0.0.1:5000](http://127.0.0.1:5000)

On Windows, run `.\start-website.ps1` to start the backend if needed, verify the API/database health check, and open the website in your browser. Run the launcher again whenever you want to reopen the website; it reuses a healthy backend instead of starting another one. If Python dependencies are unavailable, install them first with `pip install -r requirements.txt`.

In VS Code, select **Terminal > Run Task > Run Smart Health Guide** to launch it with the project settings.

Run the classifier and public-route tests with `python -m unittest -v test_health_classifier test_app_routes`.

### Public Deployment: Render
The included `render.yaml` configures the Flask app, its `gunicorn app:app --bind 0.0.0.0:$PORT` start command, and its `/api/health` check. Flask serves only the required frontend assets; backend source and local data files are not public assets. For an existing Render service, confirm that it is connected to this repository's `main` branch and that automatic deploys are enabled. Push changes to `main` to trigger a deploy; if automatic deploys are disabled, use **Manual Deploy > Deploy latest commit** on the existing service. After deployment, verify the service's `/api/health` endpoint reports `status: online` and that the homepage reports a connected guide catalogue. Do not create another Render service for this project.

### Offline Preview
Opening `index.html` directly or running `node serve.js` on port 3000 supports the built-in guide catalogue and browser-side tools, but does **not** connect to Flask or SQLite. The page displays an offline status in this mode. Use the Flask address above for the connected website.

---

## 📚 5. Medical References & Guidelines
- **World Health Organization (WHO):** Burns fact sheets, acute febrile illness, diarrhoeal disease ORS protocols (who.int).
- **National Health Service (NHS UK):** Health A to Z guides on cuts, sprains, nosebleeds, and fever management (nhs.uk).
- **MedlinePlus (U.S. National Library of Medicine):** First-aid encyclopaedia and R.I.C.E. protocols (medlineplus.gov).
- **Ministry of Health & Family Welfare (MoHFW, India):** National emergency response service standards.

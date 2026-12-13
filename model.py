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
            ('tfidf', TfidfVectorizer(ngram_range=(1, 2), max_features=1200, stop_words='english')),
            ('clf', LogisticRegression(C=1.5, max_iter=500, class_weight='balanced'))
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
        if not self.is_trained:
            if not self.load():
                self.train()

        clean_text = str(text).strip()
        if not clean_text:
            return {
                "success": False,
                "error": "Empty symptom description provided."
            }

        # Check explicit emergency red flag keywords first for student safety
        emergency_keywords = [
            "chest pain", "unconscious", "passed out", "fainted", "unresponsive",
            "arterial bleeding", "heavy bleeding", "gushing blood", "coughing blood",
            "cannot breathe", "gasping for air", "blue lips", "anaphylaxis",
            "swollen throat", "throat closing", "severe head injury", "charred burn",
            "stiff neck with high fever", "104 f", "slurred speech"
        ]
        text_lower = clean_text.lower()
        contains_red_flag = any(kw in text_lower for kw in emergency_keywords)

        # Calculate prediction & probabilities
        probs = self.pipeline.predict_proba([clean_text])[0]
        classes = self.pipeline.classes_
        top_idx = int(np.argmax(probs))
        model_score = float(probs[top_idx])
        predicted_category = str(classes[top_idx])

        # If emergency keyword present, override to Emergency category
        if contains_red_flag:
            predicted_category = "Emergency / Urgent Medical Condition"

        # A weak model match should not be used to select educational guidance.
        if model_score < self.model_score_threshold and not contains_red_flag:
            return {
                "success": True,
                "predicted_category": "Inconclusive / Low Confidence",
                "confidence_score": round(model_score * 100, 1),
                "confidence_raw": model_score,
                "low_confidence": True,
                "message": "Unable to provide reliable guidance. Please consult a qualified healthcare professional.",
                "disclaimer": "This system is an educational aid and does not replace medical advice."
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

        return {
            "success": True,
            "predicted_category": predicted_category,
            "confidence_score": None if contains_red_flag else round(model_score * 100, 1),
            "confidence_raw": None if contains_red_flag else model_score,
            "low_confidence": False,
            "is_emergency": meta.get("emergency", False) or contains_red_flag,
            "severity": meta.get("severity_default", "Mild"),
            "educational_guidance": meta.get("guidance", ""),
            "metadata": meta,
            "alternatives": top_alternatives,
            "disclaimer": "Educational demonstration only. Not a medical diagnosis or prescription."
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

import unittest

from model import SymptomClassifier, classify_health_issue


class HealthIssueClassifierTests(unittest.TestCase):
    def classify(self, text):
        result = classify_health_issue(text)
        self.assertIsNotNone(result, text)
        return result

    def test_common_issue_categories_return_structured_guidance(self):
        examples = {
            "My finger has a cut": "Cut or wound",
            "I burned my hand with hot water": "Burn or scald",
            "I have a nosebleed": "Nosebleed",
            "I have a fever": "Fever",
            "My head hurts": "Headache",
            "My stomach hurts": "Stomach or abdominal pain",
            "I keep vomiting": "Vomiting",
            "I have loose stools": "Diarrhoea or dehydration",
            "I have a cough": "Cough or cold symptoms",
            "My eye is irritated": "Eye irritation or injury",
            "I have an earache": "Ear pain",
            "I got cleaner in my eye": "Chemical exposure to eye",
            "My tooth hurts": "Toothache",
            "I have an itchy rash": "Skin rash, itching, or allergy",
            "I twisted my ankle": "Sprain or joint swelling",
            "I think I broke a bone": "Possible fracture or bone injury",
            "I feel dizzy": "Dizziness or fainting",
            "A dog bit me": "Animal bite or scratch",
            "A mosquito bit me": "Insect bite or sting",
            "I hurt my arm": "Other minor injury",
        }

        for description, expected_issue in examples.items():
            with self.subTest(description=description):
                result = self.classify(description)
                self.assertEqual(result["issue"], expected_issue)
                self.assertIsInstance(result["confidence_score"], int)
                self.assertTrue(0 <= result["confidence_score"] <= 100)
                self.assertTrue(result["first_aid"])
                self.assertIn("what_not_to_do", result)
                self.assertIn("when_to_seek_care", result)
                self.assertIn(result["confidence_label"], {
                    "High classification confidence",
                    "Good classification confidence",
                    "Uncertain classification",
                    "Insufficient information",
                })

    def test_english_and_all_supported_script_phrasing(self):
        examples = [
            ("My finger is bleeding heavily.", "Heavy or uncontrolled bleeding", True),
            ("I cut my hand.", "Cut or wound", False),
            ("My hand is injured.", "Other minor injury", False),
            ("ನನ್ನ ಕೈಯಿಂದ ರಕ್ತ ಬರುತ್ತಿದೆ.", "Cut or wound", False),
            ("मेरे हाथ से खून निकल रहा है।", "Cut or wound", False),
            ("నా చేతి నుండి రక్తం వస్తోంది.", "Cut or wound", False),
            ("என் கையிலிருந்து ரத்தம் வருகிறது.", "Cut or wound", False),
        ]

        for description, expected_issue, emergency in examples:
            with self.subTest(description=description):
                result = self.classify(description)
                self.assertEqual(result["issue"], expected_issue)
                self.assertEqual(result["is_emergency"], emergency)
                if expected_issue == "Other minor injury":
                    self.assertEqual(result["confidence_label"], "Uncertain classification")
                    self.assertTrue(result["follow_up_question"])

    def test_emergencies_are_flagged_before_routine_issue_matching(self):
        examples = [
            "My chest hurts",
            "I cannot breathe",
            "I have heavy bleeding",
            "I have chest paim",
            "The heavy bleedng will not stop",
            "My throat is closing after a sting",
            "I have a chemical burn",
            "Something is embedded in my eye",
            "My face is drooping and my speech is slurred",
            "I am unconscious",
        ]

        for description in examples:
            with self.subTest(description=description):
                result = self.classify(description)
                self.assertTrue(result["is_emergency"])
                self.assertIn("112", result["emergency_warning"])
                self.assertGreaterEqual(result["confidence_score"], 90)
                self.assertEqual(result["risk_level"], "Emergency — call 112 now")

    def test_eye_chemical_exposure_gets_urgent_rinsing_guidance_without_false_emergency(self):
        result = self.classify("I got cleaner in my eye")

        self.assertEqual(result["issue"], "Chemical exposure to eye")
        self.assertFalse(result["is_emergency"])
        self.assertIn("15 to 20 minutes", result["first_aid"][0])

    def test_negated_emergency_phrases_do_not_trigger_emergency_override(self):
        self.assertIsNone(classify_health_issue("No chest pain and no breathing difficulty."))
        self.assertIsNone(classify_health_issue("There is no heavy bleeding."))

    def test_common_english_typo_is_tolerated(self):
        result = self.classify("I have a migrane")
        self.assertEqual(result["issue"], "Headache")

    def test_unclear_description_asks_a_follow_up_and_stays_low_confidence(self):
        class PipelineStub:
            classes_ = ["Headache"]

            @staticmethod
            def predict_proba(_texts):
                return [[0.8]]

        classifier = SymptomClassifier()
        classifier.is_trained = True
        classifier.pipeline = PipelineStub()
        result = classifier.predict("xyz qwe 123")

        self.assertTrue(result["low_confidence"])
        self.assertLess(result["confidence_score"], 40)
        self.assertTrue(result["follow_up_question"])
        self.assertEqual(result["risk_level"], "Unable to assess from the description")
        self.assertNotIn("couldn't match those words", result.get("message", "").lower())

    def test_emergency_is_returned_without_waiting_for_model_training(self):
        classifier = SymptomClassifier()
        result = classifier.predict("chest pain")

        self.assertTrue(result["is_emergency"])
        self.assertFalse(classifier.is_trained)


if __name__ == "__main__":
    unittest.main()

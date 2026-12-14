import unittest

from app import app


class PublicRouteTests(unittest.TestCase):
    def setUp(self):
        self.client = app.test_client()

    def test_frontend_assets_remain_available(self):
        for path in ("/", "/favicon.svg", "/style.css", "/script.js", "/translations.js", "/presentation.html"):
            with self.subTest(path=path):
                with self.client.get(path) as response:
                    self.assertEqual(response.status_code, 200)

    def test_project_and_local_data_files_are_not_public(self):
        for path in (
            "/app.py",
            "/model.py",
            "/dataset.csv",
            "/requirements.txt",
            "/instance/smart_health.db",
            "/symptom_model.pkl",
            "/.venv/pyvenv.cfg",
            "/.env",
        ):
            with self.subTest(path=path):
                with self.client.get(path) as response:
                    self.assertEqual(response.status_code, 404)

    def test_api_routes_remain_available(self):
        health = self.client.get("/api/health")
        self.assertEqual(health.status_code, 200)
        self.assertEqual(health.get_json()["status"], "online")

        guides = self.client.get("/api/firstaid")
        self.assertEqual(guides.status_code, 200)
        self.assertEqual(guides.get_json()["count"], 8)

        emergency = self.client.get("/api/emergency")
        self.assertEqual(emergency.status_code, 200)

        classification = self.client.post("/api/classify", json={"symptoms": "I have a nosebleed"})
        self.assertEqual(classification.status_code, 200)
        self.assertTrue(classification.get_json()["success"])

        triage = self.client.post("/api/triage", json={"problem": "minor-burns", "red_flags": True})
        self.assertEqual(triage.status_code, 200)
        self.assertEqual(triage.get_json()["triage_level"], "EMERGENCY")

        self.assertEqual(self.client.get("/api/not-a-route").status_code, 404)


if __name__ == "__main__":
    unittest.main()

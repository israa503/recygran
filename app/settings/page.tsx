"use client";

import { useEffect, useState } from "react";

export default function Settings() {
  const [language, setLanguage] = useState("fr");

  useEffect(() => {
    const savedLanguage =
      localStorage.getItem("language");

    if (savedLanguage) {
      setLanguage(savedLanguage);
    }
  }, []);

  const saveLanguage = (
    lang: string
  ) => {
    setLanguage(lang);

    localStorage.setItem(
      "language",
      lang
    );
  };

  return (
    <main className="min-h-screen bg-gray-100 p-8">

      <div className="max-w-4xl mx-auto bg-white p-8 rounded-xl shadow-lg">

        <a
          href="/dashboard"
          className="inline-block mb-6 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
        >
          ← Retour Dashboard
        </a>

        <h1 className="text-4xl font-bold mb-8">
          ⚙️ Paramètres
        </h1>

        <div className="border rounded-xl p-6 mb-6">

          <h2 className="text-2xl font-bold mb-4">
            🌍 Langue
          </h2>

          <div className="space-y-3">

            <button
              onClick={() =>
                saveLanguage("fr")
              }
              className={`w-full p-3 rounded-lg border ${
                language === "fr"
                  ? "bg-blue-600 text-white"
                  : "bg-white"
              }`}
            >
              🇫🇷 Français
            </button>

            <button
              onClick={() =>
                saveLanguage("en")
              }
              className={`w-full p-3 rounded-lg border ${
                language === "en"
                  ? "bg-blue-600 text-white"
                  : "bg-white"
              }`}
            >
              🇬🇧 English
            </button>

            <button
              onClick={() =>
                saveLanguage("ar")
              }
              className={`w-full p-3 rounded-lg border ${
                language === "ar"
                  ? "bg-blue-600 text-white"
                  : "bg-white"
              }`}
            >
              🇹🇳 العربية
            </button>

          </div>

        </div>

        <div className="border rounded-xl p-6 mb-6">

          <h2 className="text-2xl font-bold mb-4">
            🔒 Mot de passe
          </h2>

          <input
            type="password"
            placeholder="Nouveau mot de passe"
            className="w-full border p-3 rounded-lg mb-4"
          />

          <button
            className="bg-green-600 text-white px-6 py-3 rounded-lg"
          >
            Changer le mot de passe
          </button>

        </div>

        <div className="border rounded-xl p-6">

          <h2 className="text-2xl font-bold mb-4">
            📄 Documents PDF
          </h2>

          <p className="text-gray-600">
            Les rapports PDF sauvegardés apparaîtront ici.
          </p>

        </div>

      </div>

    </main>
  );
}
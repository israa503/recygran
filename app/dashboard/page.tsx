"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { auth } from "../lib/firebase";
import {
  onAuthStateChanged,
  signOut,
} from "firebase/auth";

export default function Dashboard() {
  const router = useRouter();

 const [language, setLanguage] =
  useState("fr");

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const savedLanguage =
      localStorage.getItem("language");

    if (savedLanguage) {
      setLanguage(savedLanguage);
    }

    const unsubscribe =
      onAuthStateChanged(
        auth,
        (user) => {
          if (!user) {
            router.push("/login");
          } else {
            setLoading(false);
          }
        }
      );

    return () => unsubscribe();
  }, [router]);

  const logout = async () => {
    await signOut(auth);
    router.push("/login");
  };

  const texts = {
    fr: {
      title: "RecyGran",
      analyse:
        "📊 Nouvelle Analyse",
      analyseDesc:
        "Analyser un nouvel échantillon",
      history:
        "📜 Historique",
      historyDesc:
        "Consulter les analyses sauvegardées",
      agent:
        "🤖 Agent IA",
      agentDesc:
        "Assistant spécialisé en granulats recyclés",
      settings:
        "⚙️ Paramètres",
      settingsDesc:
        "Langue, sécurité et préférences",
      logout:
        "Déconnexion",
    },

    en: {
      title: "RecyGran",
      analyse:
        "📊 New Analysis",
      analyseDesc:
        "Analyze a new sample",
      history:
        "📜 History",
      historyDesc:
        "View saved analyses",
      agent:
        "🤖 AI Agent",
      agentDesc:
        "Assistant specialized in recycled aggregates",
      settings:
        "⚙️ Settings",
      settingsDesc:
        "Language, security and preferences",
      logout:
        "Logout",
    },

    ar: {
      title: "RecyGran",
      analyse:
        "📊 تحليل جديد",
      analyseDesc:
        "تحليل عينة جديدة",
      history:
        "📜 السجل",
      historyDesc:
        "عرض التحاليل المحفوظة",
      agent:
        "🤖 الوكيل الذكي",
      agentDesc:
        "مساعد متخصص في الركام المعاد تدويره",
      settings:
        "⚙️ الإعدادات",
      settingsDesc:
        "اللغة والأمان والتفضيلات",
      logout:
        "تسجيل الخروج",
    },
  };

  const t =
    texts[
      language as keyof typeof texts
    ];

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center text-2xl">
        Chargement...
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-gray-100">

      <nav className="bg-white shadow-md p-4">

        <div className="max-w-7xl mx-auto flex justify-between items-center">

          <h1 className="text-3xl font-bold">
            {t.title}
          </h1>

          <button
            onClick={logout}
            className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700"
          >
            {t.logout}
          </button>

        </div>

      </nav>

      <div className="max-w-7xl mx-auto p-8">

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">

          <Link
            href="/analyse"
            className="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl"
          >
            <h2 className="text-2xl font-bold mb-3">
              {t.analyse}
            </h2>

            <p>
              {t.analyseDesc}
            </p>
          </Link>

          <Link
            href="/history"
            className="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl"
          >
            <h2 className="text-2xl font-bold mb-3">
              {t.history}
            </h2>

            <p>
              {t.historyDesc}
            </p>
          </Link>

          <Link
            href="/agent"
            className="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl"
          >
            <h2 className="text-2xl font-bold mb-3">
              {t.agent}
            </h2>

            <p>
              {t.agentDesc}
            </p>
          </Link>

          <Link
            href="/settings"
            className="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl"
          >
            <h2 className="text-2xl font-bold mb-3">
              {t.settings}
            </h2>

            <p>
              {t.settingsDesc}
            </p>
          </Link>

        </div>

      </div>

    </main>
  );
}
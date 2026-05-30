"use client";

import { useEffect, useState } from "react";

export default function Agent() {
  const [question, setQuestion] = useState("");
  const [response, setResponse] = useState("");
  const [language, setLanguage] = useState("fr");

  useEffect(() => {
    const savedLanguage =
      localStorage.getItem("language");

    if (savedLanguage) {
      setLanguage(savedLanguage);
    }
  }, []);

  const askAgent = () => {
    const q = question.toLowerCase();

    // SOURCES
    if (
      q.includes("source") ||
      q.includes("sources")
    ) {
      if (language === "fr") {
        setResponse(
          "Les granulats recyclés peuvent provenir du béton concassé, des briques, des déchets de démolition, des céramiques et des chaussées en asphalte."
        );
      } else if (language === "ar") {
        setResponse(
          "يمكن أن تأتي الركام المعاد تدويره من الخرسانة المكسرة والطوب ومخلفات الهدم والسيراميك والأسفلت."
        );
      } else {
        setResponse(
          "Recycled aggregates can come from crushed concrete, bricks, demolition waste, ceramics and asphalt pavement."
        );
      }
    }

    // LOS ANGELES
    else if (
      q.includes("los angeles")
    ) {
      if (language === "fr") {
        setResponse(
          "Le coefficient Los Angeles mesure la résistance des granulats aux chocs et à la fragmentation."
        );
      } else if (language === "ar") {
        setResponse(
          "يقيس معامل لوس أنجلوس مقاومة الركام للصدمات والتفتت."
        );
      } else {
        setResponse(
          "The Los Angeles coefficient measures aggregate resistance to impact and fragmentation."
        );
      }
    }

    // MICRO DEVAL
    else if (
      q.includes("micro")
    ) {
      if (language === "fr") {
        setResponse(
          "Le coefficient Micro-Deval mesure la résistance des granulats à l'usure en présence d'eau."
        );
      } else if (language === "ar") {
        setResponse(
          "يقيس معامل ميكرو ديفال مقاومة الركام للتآكل في وجود الماء."
        );
      } else {
        setResponse(
          "The Micro-Deval coefficient measures aggregate resistance to wear in the presence of water."
        );
      }
    }

    // ABSORPTION
    else if (
      q.includes("absorption")
    ) {
      if (language === "fr") {
        setResponse(
          "L'absorption d'eau indique la porosité du granulat. Une faible valeur est préférable."
        );
      } else if (language === "ar") {
        setResponse(
          "يمثل امتصاص الماء درجة مسامية الركام. القيم المنخفضة أفضل عادة."
        );
      } else {
        setResponse(
          "Water absorption indicates aggregate porosity. Lower values are generally preferred."
        );
      }
    }

    // GRANULOMETRIE
    else if (
      q.includes("granulométrie") ||
      q.includes("granulometry")
    ) {
      if (language === "fr") {
        setResponse(
          "La granulométrie décrit la distribution des tailles des particules dans un granulat."
        );
      } else if (language === "ar") {
        setResponse(
          "يمثل التحليل الحبيبي توزيع أحجام الحبيبات داخل الركام."
        );
      } else {
        setResponse(
          "Granulometry describes the particle size distribution within an aggregate."
        );
      }
    }

    // MASSE VOLUMIQUE
    else if (
      q.includes("masse volumique") ||
      q.includes("density")
    ) {
      if (language === "fr") {
        setResponse(
          "La masse volumique permet d'évaluer la densité et la compacité du granulat."
        );
      } else if (language === "ar") {
        setResponse(
          "تسمح الكثافة الحجمية بتقييم كثافة وتماسك الركام."
        );
      } else {
        setResponse(
          "Density helps evaluate aggregate compactness and quality."
        );
      }
    }

    // BETON
    else if (
      q.includes("béton") ||
      q.includes("concrete")
    ) {
      if (language === "fr") {
        setResponse(
          "Les granulats recyclés peuvent être utilisés dans le béton selon leur qualité et leur conformité aux normes."
        );
      } else if (language === "ar") {
        setResponse(
          "يمكن استخدام الركام المعاد تدويره في الخرسانة حسب جودته ومدى مطابقته للمواصفات."
        );
      } else {
        setResponse(
          "Recycled aggregates can be used in concrete depending on their quality and compliance with standards."
        );
      }
    }

    // ROUTES
    else if (
      q.includes("route") ||
      q.includes("road")
    ) {
      if (language === "fr") {
        setResponse(
          "Les granulats recyclés sont largement utilisés dans les couches de base, les remblais et les structures routières."
        );
      } else if (language === "ar") {
        setResponse(
          "يستخدم الركام المعاد تدويره بكثرة في طبقات الطرق والردم والبنية التحتية."
        );
      } else {
        setResponse(
          "Recycled aggregates are widely used in road bases, embankments and pavement structures."
        );
      }
    }

    // AVANTAGES
    else if (
      q.includes("avantage") ||
      q.includes("benefit")
    ) {
      if (language === "fr") {
        setResponse(
          "Les avantages incluent la réduction des déchets, la préservation des ressources naturelles et la construction durable."
        );
      } else if (language === "ar") {
        setResponse(
          "تشمل المزايا تقليل النفايات والحفاظ على الموارد الطبيعية ودعم البناء المستدام."
        );
      } else {
        setResponse(
          "Benefits include reducing waste, preserving natural resources and promoting sustainable construction."
        );
      }
    }

    // DEFAULT
    else {
      if (language === "fr") {
        setResponse(
          "Je suis l'agent RecyGran. Posez-moi des questions sur les granulats recyclés, le béton, la granulométrie, Los Angeles, Micro-Deval et le génie civil."
        );
      } else if (language === "ar") {
        setResponse(
          "أنا وكيل RecyGran. اسألني عن الركام المعاد تدويره والخرسانة والتحليل الحبيبي والهندسة المدنية."
        );
      } else {
        setResponse(
          "I am RecyGran Agent. Ask me about recycled aggregates, concrete, granulometry and civil engineering."
        );
      }
    }
  };

  return (
    <main className="min-h-screen bg-gray-100 p-8">
      <div className="max-w-5xl mx-auto bg-white p-8 rounded-xl shadow-lg">

        <a
          href="/dashboard"
          className="inline-block mb-6 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
        >
          ← Retour Dashboard
        </a>

        <h1 className="text-4xl font-bold mb-4">
          🤖 RecyGran Agent
        </h1>

        <p className="text-gray-600 mb-6">
          Assistant spécialisé en granulats recyclés et génie civil.
        </p>

        <div className="bg-gray-100 p-4 rounded-lg mb-6">
          <h2 className="font-bold mb-2">
            Suggestions
          </h2>

          <ul className="space-y-1">
            <li>• What are the sources of recycled aggregates?</li>
            <li>• What is Los Angeles coefficient?</li>
            <li>• What is Micro-Deval?</li>
            <li>• What is water absorption?</li>
            <li>• Can recycled aggregates be used in concrete?</li>
            <li>• What are the benefits of recycled aggregates?</li>
          </ul>
        </div>

        <textarea
          value={question}
          onChange={(e) =>
            setQuestion(e.target.value)
          }
          placeholder="Ask your question..."
          className="w-full border p-4 rounded-lg h-40"
        />

        <button
          onClick={askAgent}
          className="mt-4 bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-green-700"
        >
          Send
        </button>

        {response && (
          <div className="mt-6 bg-gray-100 p-4 rounded-lg">
            <h2 className="font-bold mb-2">
              Answer
            </h2>

            <p>{response}</p>
          </div>
        )}

      </div>
    </main>
  );
}
"use client";

import { useState } from "react";
import jsPDF from "jspdf";
export default function Home() {
  const [score, setScore] = useState<number | null>(null);
  const [message, setMessage] = useState("");
  const [recommendation, setRecommendation] = useState("");

  const [sampleName, setSampleName] = useState("");
  const [source, setSource] = useState("");

  const [absorption, setAbsorption] = useState("");
  const [losAngeles, setLosAngeles] = useState("");
  const [microDeval, setMicroDeval] = useState("");
  const [aplatissement, setAplatissement] = useState("");

  const [sampleMass, setSampleMass] = useState("");
  const [masseVolumiqueAbsolue, setMasseVolumiqueAbsolue] =
  useState("");

  const [masseVolumiqueApparente, setMasseVolumiqueApparente] =
  useState("");
  const [retainedMasses, setRetainedMasses] = useState({
    "31.5": "",
    "20": "",
    "14": "",
    "10": "",
    "5": "",
    "2": "",
    "1": "",
    "0.5": "",
    "0.08": "",
  });

  const analyser = () => {
    let s = 100;
    let explications: string[] = [];

    if (absorption !== "") {
      if (Number(absorption) > 10) {
        s -= 30;
        explications.push(
          `❌ Absorption d'eau élevée (${absorption}%).`
        );
      } else {
        explications.push(
          `✅ Absorption d'eau acceptable (${absorption}%).`
        );
      }
    }

    if (losAngeles !== "") {
      if (Number(losAngeles) > 40) {
        s -= 30;
        explications.push(
          `❌ Coefficient Los Angeles élevé (${losAngeles}%).`
        );
      } else {
        explications.push(
          `✅ Coefficient Los Angeles satisfaisant (${losAngeles}%).`
        );
      }
    }

    if (microDeval !== "") {
      if (Number(microDeval) > 30) {
        s -= 20;
        explications.push(
          `❌ Coefficient Micro-Deval élevé (${microDeval}%).`
        );
      } else {
        explications.push(
          `✅ Coefficient Micro-Deval acceptable (${microDeval}%).`
        );
      }
    }

    if (aplatissement !== "") {
      if (Number(aplatissement) > 20) {
        s -= 20;
        explications.push(
          `❌ Coefficient d'aplatissement élevé (${aplatissement}%).`
        );
      } else {
        explications.push(
          `✅ Coefficient d'aplatissement acceptable (${aplatissement}%).`
        );
      }
    }
    if (masseVolumiqueAbsolue !== "") {
  if (Number(masseVolumiqueAbsolue) < 2200) {
    s -= 10;
    explications.push(
      `⚠️ Masse volumique absolue faible (${masseVolumiqueAbsolue} kg/m³).`
    );
  } else {
    explications.push(
      `✅ Masse volumique absolue satisfaisante (${masseVolumiqueAbsolue} kg/m³).`
    );
  }
}

if (masseVolumiqueApparente !== "") {
  if (Number(masseVolumiqueApparente) < 1200) {
    s -= 10;
    explications.push(
      `⚠️ Masse volumique apparente faible (${masseVolumiqueApparente} kg/m³).`
    );
  } else {
    explications.push(
      `✅ Masse volumique apparente satisfaisante (${masseVolumiqueApparente} kg/m³).`
    );
  }
}
    if (sampleMass !== "") {
      const totalMass = Number(sampleMass);

      const masses = Object.values(retainedMasses).map(
        (v) => Number(v || 0)
      );

      const retainedTotal = masses.reduce(
        (a, b) => a + b,
        0
      );

      if (
        retainedTotal > totalMass * 1.05 ||
        retainedTotal < totalMass * 0.9
      ) {
        s -= 15;

        explications.push(
          `⚠️ Vérifier les masses retenues. Somme = ${retainedTotal.toFixed(
            2
          )} g.`
        );
      } else {
        explications.push(
          `✅ Cohérence acceptable entre la masse totale et les masses retenues.`
        );
      }
    }

    if (s < 0) s = 0;

    let reco = "";

    if (s >= 80) {
      reco =
        "✅ Recommandé pour béton structurel.";
    } else if (s >= 60) {
      reco =
        "🟢 Recommandé pour béton non structurel.";
    } else if (s >= 40) {
      reco =
        "🟡 Recommandé pour couches routières.";
    } else {
      reco =
        "🔴 Utilisation non recommandée.";
    }

    setScore(s);
    setRecommendation(reco);
    setMessage(explications.join("\n"));
    const analysisData = {
  id: Date.now(),
  date: new Date().toLocaleDateString(),

  sampleName,
  source,

  absorption,
  losAngeles,
  microDeval,
  aplatissement,

  masseVolumiqueAbsolue,
  masseVolumiqueApparente,

  score: s,
  recommendation,
};

const existingAnalyses =
  JSON.parse(
    localStorage.getItem("analyses") || "[]"
  );

existingAnalyses.push(
  analysisData
);

localStorage.setItem(
  "analyses",
  JSON.stringify(existingAnalyses)
);
  };

  const getClassification = () => {
    if (score === null) return "";

    if (score >= 80) return "✅ Excellent";
    if (score >= 60) return "🟢 Bon";
    if (score >= 40) return "🟡 Moyen";

    return "🔴 Non conforme";
  };
const generatePDF = () => {
  const doc = new jsPDF();

  doc.setFontSize(20);
  doc.text("RecyGran Report", 20, 20);

  doc.setFontSize(12);

  doc.text(`Sample: ${sampleName}`, 20, 40);
  doc.text(`Source: ${source}`, 20, 50);

  doc.text(
    `Water Absorption: ${absorption}%`,
    20,
    60
  );

  doc.text(
    `Los Angeles: ${losAngeles}%`,
    20,
    70
  );

  doc.text(
    `Micro-Deval: ${microDeval}%`,
    20,
    80
  );

  doc.text(
    `Aplatissement: ${aplatissement}%`,
    20,
    90
  );

  doc.text(
    `Masse volumique absolue: ${masseVolumiqueAbsolue}`,
    20,
    100
  );

  doc.text(
    `Masse volumique apparente: ${masseVolumiqueApparente}`,
    20,
    110
  );

  doc.text(
    `Score: ${score ?? "N/A"}/100`,
    20,
    130
  );

  doc.text(
    `Recommendation: ${recommendation}`,
    20,
    150
  );

  doc.save("Rapport_RecyGran.pdf");
};
  return (
    <main className="min-h-screen bg-gray-100 p-8">
      <div className="max-w-6xl mx-auto bg-white p-8 rounded-xl shadow-lg">
<a
  href="/dashboard"
  className="inline-block mb-6 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
>
  ← Retour Dashboard
</a>
        <h1 className="text-4xl font-bold text-center mb-2">
          RecyGran 
        </h1>

        <p className="text-center text-gray-600 mb-8">
          Analyse intelligente des granulats recyclés
        </p>

        <div className="space-y-4">

          <input
            type="text"
            placeholder="Nom de l'échantillon"
            value={sampleName}
            onChange={(e) =>
              setSampleName(e.target.value)
            }
            className="w-full border p-3 rounded-lg"
          />

          <select
            value={source}
            onChange={(e) =>
              setSource(e.target.value)
            }
            className="w-full border p-3 rounded-lg"
          >
            <option value="">
              Source du granulat recyclé
            </option>

            <option value="Béton de démolition">
              Béton de démolition
            </option>

            <option value="Briques concassées">
              Briques concassées
            </option>

            <option value="Déchets de construction">
              Déchets de construction
            </option>

            <option value="Mélange béton/brique">
              Mélange béton/brique
            </option>

            <option value="Autre">
              Autre
            </option>
          </select>
                    <input
            type="number"
            placeholder="Absorption d'eau (%)"
            value={absorption}
            onChange={(e) =>
              setAbsorption(e.target.value)
            }
            className="w-full border p-3 rounded-lg"
          />

          <input
            type="number"
            placeholder="Coefficient Los Angeles (%)"
            value={losAngeles}
            onChange={(e) =>
              setLosAngeles(e.target.value)
            }
            className="w-full border p-3 rounded-lg"
          />

          <input
            type="number"
            placeholder="Coefficient Micro-Deval (%)"
            value={microDeval}
            onChange={(e) =>
              setMicroDeval(e.target.value)
            }
            className="w-full border p-3 rounded-lg"
          />

          <input
            type="number"
            placeholder="Coefficient d'aplatissement (%)"
            value={aplatissement}
            onChange={(e) =>
              setAplatissement(e.target.value)
            }
            className="w-full border p-3 rounded-lg"
          />
          <input
  type="number"
  placeholder="Masse volumique absolue (kg/m³)"
  value={masseVolumiqueAbsolue}
  onChange={(e) =>
    setMasseVolumiqueAbsolue(e.target.value)
  }
  className="w-full border p-3 rounded-lg"
/>

<input
  type="number"
  placeholder="Masse volumique apparente (kg/m³)"
  value={masseVolumiqueApparente}
  onChange={(e) =>
    setMasseVolumiqueApparente(e.target.value)
  }
  className="w-full border p-3 rounded-lg"
/>
          <input
            type="number"
            placeholder="Masse totale de l'échantillon (g)"
            value={sampleMass}
            onChange={(e) =>
              setSampleMass(e.target.value)
            }
            className="w-full border p-3 rounded-lg"
          />

          <h2 className="text-2xl font-bold mt-8">
            Analyse granulométrique
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {Object.keys(retainedMasses).map((sieve) => (
  <input
    key={sieve}
    type="number"
    placeholder={`Masse retenue sur tamis ${sieve} mm (g)`}
    value={
      retainedMasses[
        sieve as keyof typeof retainedMasses
      ]
    }
    onChange={(e) =>
      setRetainedMasses({
        ...retainedMasses,
        [sieve]: e.target.value,
      })
    }
    className="w-full border p-3 rounded-lg"
  />
))}
</div>

<div className="grid md:grid-cols-2 gap-4 mt-6">

  <button
    onClick={analyser}
    className="w-full bg-blue-600 text-white p-3 rounded-lg"
  >
    Analyser
  </button>

  <button
    onClick={generatePDF}
    className="w-full bg-red-600 text-white p-3 rounded-lg"
  >
    Télécharger PDF
  </button>

</div>
{score !== null && (
  <div className="mt-8 border rounded-xl p-6 bg-gray-50">

    <h2 className="text-2xl font-bold mb-4">
      Résultat de l'analyse
    </h2>

    <p>
      <strong>Échantillon :</strong>{" "}
      {sampleName || "Non renseigné"}
    </p>

    <p>
      <strong>Source :</strong>{" "}
      {source || "Non renseignée"}
    </p>

    <p>
      <strong>Masse totale :</strong>{" "}
      {sampleMass || "Non renseignée"} g
    </p>

    <p className="mt-4 text-3xl font-bold">
      Score : {score}/100
    </p>

    <p className="mt-2 text-xl font-bold">
      {getClassification()}
    </p>

    <div className="mt-4 p-4 bg-green-50 border rounded-lg">
      <strong>Recommandation :</strong>
      <p>{recommendation}</p>
    </div>

    <div className="mt-6">
      <h3 className="font-bold text-lg mb-2">
        Analyse détaillée
      </h3>

      <pre className="whitespace-pre-wrap text-sm bg-white p-4 rounded border">
        {message}
      </pre>
    </div>

    <div className="mt-6">
      <h3 className="font-bold text-lg mb-2">
        Masses retenues par tamis
      </h3>

      <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
        {Object.entries(retainedMasses).map(
          ([sieve, value]) => (
            <div
              key={sieve}
              className="border rounded p-2 bg-white"
            >
              <strong>{sieve} mm</strong>
              <br />
              {value || "0"} g
            </div>
          )
        )}
      </div>
    </div>
    <div className="mt-6">
  <h3 className="font-bold text-lg mb-2">
    Résumé granulométrique
  </h3>

  <table className="w-full border-collapse border">
    <thead>
      <tr>
        <th className="border p-2">Tamis (mm)</th>
        <th className="border p-2">Masse retenue (g)</th>
      </tr>
    </thead>

    <tbody>
      {Object.entries(retainedMasses).map(
        ([sieve, value]) => (
          <tr key={sieve}>
            <td className="border p-2">
              {sieve}
            </td>

            <td className="border p-2">
              {value || "0"}
            </td>
          </tr>
        )
      )}
    </tbody>
  </table>
</div>

</div>
)}

</div>
</div>
</main>
);
}
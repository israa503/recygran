"use client";

import { useEffect, useState } from "react";

export default function History() {
  const [showFavoritesOnly, setShowFavoritesOnly] =
    useState(false);

  const [analyses, setAnalyses] = useState<any[]>([]);

  useEffect(() => {
    const savedAnalyses = JSON.parse(
      localStorage.getItem("analyses") || "[]"
    );

    const analysesWithFavorites =
      savedAnalyses.map((a: any) => ({
        ...a,
        favorite: a.favorite || false,
      }));

    setAnalyses(analysesWithFavorites);
  }, []);

  const saveAnalyses = (newAnalyses: any[]) => {
    setAnalyses(newAnalyses);

    localStorage.setItem(
      "analyses",
      JSON.stringify(newAnalyses)
    );
  };

  const toggleFavorite = (id: number) => {
    const updated = analyses.map((a) =>
      a.id === id
        ? {
            ...a,
            favorite: !a.favorite,
          }
        : a
    );

    saveAnalyses(updated);
  };

  const deleteAnalysis = (id: number) => {
    const updated = analyses.filter(
      (a) => a.id !== id
    );

    saveAnalyses(updated);
  };

  const filteredAnalyses =
    showFavoritesOnly
      ? analyses.filter(
          (a) => a.favorite
        )
      : analyses;

  return (
    <main className="min-h-screen bg-gray-100 p-8">

      <div className="max-w-7xl mx-auto bg-white p-8 rounded-xl shadow-lg">

        <a
          href="/dashboard"
          className="inline-block mb-6 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
        >
          ← Retour Dashboard
        </a>

        <h1 className="text-3xl font-bold mb-6">
          📜 Historique des Analyses
        </h1>

        <button
          onClick={() =>
            setShowFavoritesOnly(
              !showFavoritesOnly
            )
          }
          className="mb-6 bg-yellow-500 text-white px-4 py-2 rounded-lg"
        >
          {showFavoritesOnly
            ? "Afficher tout"
            : "Afficher les favoris"}
        </button>

        {filteredAnalyses.length === 0 ? (
          <div className="bg-gray-100 p-6 rounded-lg text-center">
            Aucun rapport enregistré.
          </div>
        ) : (
          <table className="w-full border-collapse border">

            <thead>
              <tr>
                <th className="border p-3">
                  Date
                </th>

                <th className="border p-3">
                  Échantillon
                </th>

                <th className="border p-3">
                  Source
                </th>

                <th className="border p-3">
                  Score
                </th>

                <th className="border p-3">
                  Recommandation
                </th>

                <th className="border p-3">
                  Favori
                </th>

                <th className="border p-3">
                  Action
                </th>
              </tr>
            </thead>

            <tbody>
              {filteredAnalyses.map(
                (analysis) => (
                  <tr key={analysis.id}>

                    <td className="border p-3">
                      {analysis.date}
                    </td>

                    <td className="border p-3">
                      {analysis.sampleName}
                    </td>

                    <td className="border p-3">
                      {analysis.source}
                    </td>

                    <td className="border p-3">
                      {analysis.score}/100
                    </td>

                    <td className="border p-3">
                      {analysis.recommendation}
                    </td>

                    <td className="border p-3 text-center">

                      <button
                        onClick={() =>
                          toggleFavorite(
                            analysis.id
                          )
                        }
                        className="text-2xl"
                      >
                        {analysis.favorite
                          ? "⭐"
                          : "☆"}
                      </button>

                    </td>

                    <td className="border p-3 text-center">

                      <button
                        onClick={() =>
                          deleteAnalysis(
                            analysis.id
                          )
                        }
                        className="bg-red-600 text-white px-3 py-1 rounded"
                      >
                        🗑 Supprimer
                      </button>

                    </td>

                  </tr>
                )
              )}
            </tbody>

          </table>
        )}

      </div>

    </main>
  );
}
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function Login() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] =
    useState("");
  const [error, setError] =
    useState("");
  const [loading, setLoading] =
    useState(false);

  const login = async () => {
    setError("");

    if (!email || !password) {
      setError(
        "Veuillez remplir tous les champs."
      );
      return;
    }

    setLoading(true);

    try {
      // Firebase login will be added here later

      setTimeout(() => {
        router.push("/dashboard");
      }, 1000);
    } catch (err) {
      setError(
        "Erreur de connexion."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen flex items-center justify-center bg-gray-100">

      <div className="bg-white p-8 rounded-xl shadow-lg w-full max-w-md">

        <h1 className="text-3xl font-bold text-center mb-2">
          RecyGran
        </h1>

        <p className="text-center text-gray-600 mb-6">
          Connexion à votre compte
        </p>

        <input
          type="email"
          placeholder="Email"
          className="w-full border p-3 rounded-lg mb-4"
          value={email}
          onChange={(e) =>
            setEmail(e.target.value)
          }
        />

        <input
          type="password"
          placeholder="Mot de passe"
          className="w-full border p-3 rounded-lg mb-4"
          value={password}
          onChange={(e) =>
            setPassword(e.target.value)
          }
        />

        {error && (
          <div className="mb-4 bg-red-100 text-red-700 p-3 rounded-lg">
            {error}
          </div>
        )}

        <button
          onClick={login}
          disabled={loading}
          className="w-full bg-blue-600 text-white p-3 rounded-lg hover:bg-blue-700"
        >
          {loading
            ? "Connexion..."
            : "Se connecter"}
        </button>

        <div className="mt-6 text-center">

          <p className="text-gray-600">
            Vous n'avez pas de compte ?
          </p>

          <a
            href="/register"
            className="text-blue-600 font-semibold"
          >
            Créer un compte
          </a>

        </div>

      </div>

    </main>
  );
}
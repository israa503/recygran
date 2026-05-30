"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  createUserWithEmailAndPassword,
} from "firebase/auth";
import { auth } from "../lib/firebase";

export default function Register() {
  const router = useRouter();

  const [name, setName] =
    useState("");

  const [email, setEmail] =
    useState("");

  const [password, setPassword] =
    useState("");

  const [
    confirmPassword,
    setConfirmPassword,
  ] = useState("");

  const [error, setError] =
    useState("");

  const [loading, setLoading] =
    useState(false);

  const register = async () => {
    setError("");

    if (
      !name ||
      !email ||
      !password ||
      !confirmPassword
    ) {
      setError(
        "Veuillez remplir tous les champs."
      );
      return;
    }

    if (
      password !== confirmPassword
    ) {
      setError(
        "Les mots de passe ne correspondent pas."
      );
      return;
    }

    if (password.length < 6) {
      setError(
        "Le mot de passe doit contenir au moins 6 caractères."
      );
      return;
    }

    try {
      setLoading(true);

      await createUserWithEmailAndPassword(
        auth,
        email,
        password
      );

      router.push("/login");

    } catch (error: any) {

      if (
        error.code ===
        "auth/email-already-in-use"
      ) {
        setError(
          "Cet email existe déjà."
        );
      } else {
        setError(
          error.message
        );
      }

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
          Création d'un compte
        </p>

        <input
          type="text"
          placeholder="Nom complet"
          className="w-full border p-3 rounded-lg mb-4"
          value={name}
          onChange={(e) =>
            setName(
              e.target.value
            )
          }
        />

        <input
          type="email"
          placeholder="Email"
          className="w-full border p-3 rounded-lg mb-4"
          value={email}
          onChange={(e) =>
            setEmail(
              e.target.value
            )
          }
        />

        <input
          type="password"
          placeholder="Mot de passe"
          className="w-full border p-3 rounded-lg mb-4"
          value={password}
          onChange={(e) =>
            setPassword(
              e.target.value
            )
          }
        />

        <input
          type="password"
          placeholder="Confirmer le mot de passe"
          className="w-full border p-3 rounded-lg mb-4"
          value={confirmPassword}
          onChange={(e) =>
            setConfirmPassword(
              e.target.value
            )
          }
        />

        {error && (
          <div className="mb-4 bg-red-100 text-red-700 p-3 rounded-lg">
            {error}
          </div>
        )}

        <button
          onClick={register}
          disabled={loading}
          className="w-full bg-green-600 text-white p-3 rounded-lg hover:bg-green-700"
        >
          {loading
            ? "Inscription..."
            : "Créer un compte"}
        </button>

        <div className="mt-6 text-center">

          <p className="text-gray-600">
            Vous avez déjà un compte ?
          </p>

          <a
            href="/login"
            className="text-blue-600 font-semibold"
          >
            Se connecter
          </a>

        </div>

      </div>

    </main>
  );
}
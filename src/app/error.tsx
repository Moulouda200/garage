"use client";

import { useEffect } from "react";
import Link from "next/link";
import { AlertTriangle, RotateCcw, Home } from "lucide-react";
import { garageConfig } from "@/config/garage.config";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("Erreur applicative :", error);
  }, [error]);

  return (
    <html lang="fr">
      <body className="flex min-h-screen items-center justify-center bg-slate-50 px-4">
        <div className="max-w-lg text-center">
          <div
            className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full"
            style={{ backgroundColor: `${garageConfig.branding.accent}1A` }}
          >
            <AlertTriangle
              size={28}
              style={{ color: garageConfig.branding.accent }}
            />
          </div>
          <h1
            className="text-2xl font-bold sm:text-3xl"
            style={{ color: garageConfig.branding.secondary }}
          >
            Oups, une erreur est survenue
          </h1>
          <p className="mt-3 text-sm text-slate-600">
            Nous vous invitons à réessayer. Si le problème persiste, contactez
            directement notre garage.
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <button onClick={reset} className="btn-primary">
              <RotateCcw size={16} />
              Réessayer
            </button>
            <Link href="/" className="btn-secondary">
              <Home size={16} />
              Accueil
            </Link>
          </div>
        </div>
      </body>
    </html>
  );
}
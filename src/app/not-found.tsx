import Link from "next/link";
import { Home, Phone } from "lucide-react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { garageConfig } from "@/config/garage.config";
import { telHref } from "@/lib/utils";

export default function NotFound() {
  return (
    <>
      <Header />
      <main className="flex min-h-[60vh] items-center justify-center bg-slate-50 px-4 py-20">
        <div className="max-w-lg text-center">
          <p
            className="text-7xl font-black"
            style={{ color: garageConfig.branding.primary }}
          >
            404
          </p>
          <h1
            className="mt-4 text-2xl font-bold sm:text-3xl"
            style={{ color: garageConfig.branding.secondary }}
          >
            Page introuvable
          </h1>
          <p className="mt-3 text-sm text-slate-600">
            La page que vous recherchez n'existe pas ou a été déplacée. Revenez
            à l'accueil ou appelez-nous directement.
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link href="/" className="btn-primary">
              <Home size={16} />
              Retour à l'accueil
            </Link>
            <a
              href={telHref(garageConfig.contact.phone)}
              className="btn-secondary"
            >
              <Phone size={16} />
              Appeler le garage
            </a>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { garageConfig } from "@/config/garage.config";

export const metadata: Metadata = {
  title: "Politique de confidentialité",
  description: `Politique de confidentialité et traitement des données personnelles (RGPD) de ${garageConfig.identity.name}.`,
  alternates: { canonical: "/politique-de-confidentialite" },
  robots: { index: false, follow: true },
};

export default function PrivacyPage() {
  const { identity, contact } = garageConfig;

  const legalName = identity.legalName;
  const email = contact.email;
  const fullAddress = `${contact.address.street}, ${contact.address.postalCode} ${contact.address.city}`;

  const lastUpdate = new Intl.DateTimeFormat("fr-FR", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  }).format(new Date());

  const linkClass =
    "text-slate-700 underline decoration-slate-300 underline-offset-2 hover:text-red-600";

  return (
    <>
      <Header />
      <main className="bg-white pb-16">
        <div className="mx-auto max-w-3xl px-4 pt-10 sm:px-6 lg:px-8">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm font-medium text-slate-600 hover:text-slate-900"
          >
            <ArrowLeft size={16} />
            Retour à l'accueil
          </Link>

          <h1
            className="mt-8 text-3xl font-bold tracking-tight sm:text-4xl"
            style={{ color: garageConfig.branding.secondary }}
          >
            Politique de confidentialité
          </h1>

          <p className="mt-3 text-sm text-slate-500">
            Dernière mise à jour : {lastUpdate}
          </p>

          <div className="prose prose-slate mt-10 max-w-none text-slate-700">
            {/* ------------------------------------------------------------------ */}
            {/* 1. RESPONSABLE DU TRAITEMENT                                        */}
            {/* ------------------------------------------------------------------ */}
            <h2 className="text-xl font-semibold text-slate-800">
              1. Responsable du traitement
            </h2>
            <p className="mt-3">
              <strong>{legalName}</strong> ({fullAddress}) est responsable du
              traitement des données personnelles liées à ce site.
            </p>
            <p className="mt-2">
              <strong>Contact :</strong>{" "}
              <a href={`mailto:${email}`} className={linkClass}>
                {email}
              </a>
            </p>

            {/* ------------------------------------------------------------------ */}
            {/* 2. DONNÉES COLLECTÉES ET FINALITÉS                                  */}
            {/* ------------------------------------------------------------------ */}
            <h2 className="mt-10 text-xl font-semibold text-slate-800">
              2. Données collectées et finalités
            </h2>
            <p className="mt-3">
              Ce site ne propose pas de formulaire de recrutement ni de traceur
              publicitaire.
            </p>
            <ul className="mt-3 list-disc space-y-2 pl-5">
              <li>
                <strong>Contact direct (téléphone ou e-mail) :</strong> lorsque
                vous nous contactez volontairement, vous partagez vos
                coordonnées et votre message. Ces informations sont utilisées
                uniquement pour répondre à votre demande et établir un devis ou
                un rendez-vous (base légale : mesures précontractuelles /
                intérêt légitime).
              </li>
              <li>
                <strong>Journaux techniques :</strong> pour assurer la sécurité
                et le bon fonctionnement du site, notre hébergeur Cloudflare,
                Inc. peut traiter temporairement des données techniques
                (adresse IP, date et heure d&apos;accès).
              </li>
            </ul>

            {/* ------------------------------------------------------------------ */}
            {/* 3. DURÉE DE CONSERVATION                                            */}
            {/* ------------------------------------------------------------------ */}
            <h2 className="mt-10 text-xl font-semibold text-slate-800">
              3. Durée de conservation
            </h2>
            <p className="mt-3">
              Les informations échangées lors de nos prises de contact sont
              conservées uniquement le temps nécessaire au traitement de votre
              demande (et au maximum 2 ans après le dernier contact). Les
              journaux techniques sont conservés selon les durées de sécurité
              de l&apos;hébergeur.
            </p>

            {/* ------------------------------------------------------------------ */}
            {/* 4. COOKIES                                                          */}
            {/* ------------------------------------------------------------------ */}
            <h2 className="mt-10 text-xl font-semibold text-slate-800">
              4. Cookies
            </h2>
            <p className="mt-3">
              Ce site n&apos;utilise aucun cookie publicitaire ni de mesure
              d&apos;audience (analytics). Aucune bannière de consentement
              n&apos;est donc nécessaire.
            </p>

            {/* ------------------------------------------------------------------ */}
            {/* 5. VOS DROITS                                                       */}
            {/* ------------------------------------------------------------------ */}
            <h2 className="mt-10 text-xl font-semibold text-slate-800">
              5. Vos droits
            </h2>
            <p className="mt-3">
              Conformément au RGPD, vous disposez d&apos;un droit d&apos;accès,
              de rectification, d&apos;opposition et de suppression de vos
              données personnelles. Pour les exercer, écrivez à :{" "}
              <a href={`mailto:${email}`} className={linkClass}>
                {email}
              </a>
              .
            </p>
            <p className="mt-3">
              Si vous estimez que vos droits ne sont pas respectés, vous pouvez
              adresser une réclamation à la{" "}
              <a
                href="https://www.cnil.fr"
                target="_blank"
                rel="noopener noreferrer"
                className={linkClass}
              >
                CNIL (www.cnil.fr)
              </a>
              .
            </p>

            {/* ------------------------------------------------------------------ */}
            {/* RAPPEL MENTIONS LÉGALES                                             */}
            {/* ------------------------------------------------------------------ */}
            <div className="mt-10 rounded-2xl border border-slate-200 bg-slate-50 p-5 text-sm">
              <p>
                Pour toute information complémentaire sur l&apos;éditeur du site
                et l&apos;hébergeur, consultez nos{" "}
                <Link
                  href="/mentions-legales"
                  className="font-medium text-slate-700 underline decoration-slate-300 underline-offset-2 hover:text-red-600"
                >
                  mentions légales
                </Link>
                .
              </p>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
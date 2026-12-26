import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { garageConfig } from "@/config/garage.config";

export const metadata: Metadata = {
  title: "Mentions légales",
  description: `Mentions légales du site ${garageConfig.identity.name} — conformes à la LCEN.`,
  alternates: { canonical: "/mentions-legales" },
  robots: { index: false, follow: true },
};

export default function LegalPage() {
  const { identity, contact } = garageConfig;
  const currentYear = new Date().getFullYear();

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
            Mentions légales
          </h1>

          <p className="mt-4 text-sm text-slate-500">
            Conformément aux dispositions des articles 6-III et 19 de la Loi
            n° 2004-575 du 21 juin 2004 pour la Confiance dans l'Économie
            Numérique (LCEN), il est porté à la connaissance des utilisateurs
            du site les présentes mentions légales.
          </p>

          <div className="prose prose-slate mt-10 max-w-none">
            {/* ------------------------------------------------------------------ */}
            {/* 1. ÉDITEUR DU SITE                                                  */}
            {/* ------------------------------------------------------------------ */}
            <h2 className="text-xl font-semibold text-slate-800">
              1. Éditeur du site
            </h2>
            <ul className="mt-3 list-none space-y-1 pl-0 text-slate-700">
              <li>
                <strong>Raison sociale :</strong> {identity.legalName}
              </li>
              <li>
                <strong>Enseigne commerciale :</strong> {identity.name}
              </li>
              <li>
                <strong>Forme juridique :</strong> SARL
              </li>
              <li>
                <strong>Capital social :</strong> {identity.capital}
              </li>
              <li>
                <strong>Siège social :</strong> {contact.address.street},{" "}
                {contact.address.postalCode} {contact.address.city},{" "}
                {contact.address.country}
              </li>
              <li>
                <strong>SIRET :</strong> {identity.siret}
              </li>
              <li>
                <strong>RCS / RM :</strong> {contact.address.city} —{" "}
                {identity.siret.slice(0, 9)}
              </li>
              <li>
                <strong>N° TVA Intracommunautaire :</strong> FR{" "}
                {identity.siret.slice(0, 9).padStart(11, "0")}
              </li>
              <li>
                <strong>Téléphone :</strong>{" "}
                <a
                  href={`tel:${contact.phone.replace(/\s+/g, "")}`}
                  className="text-slate-700 underline decoration-slate-300 underline-offset-2 hover:text-red-600"
                >
                  {contact.phoneDisplay}
                </a>
              </li>
              <li>
                <strong>Adresse e-mail :</strong>{" "}
                <a
                  href={`mailto:${contact.email}`}
                  className="text-slate-700 underline decoration-slate-300 underline-offset-2 hover:text-red-600"
                >
                  {contact.email}
                </a>
              </li>
            </ul>

            {/* ------------------------------------------------------------------ */}
            {/* 2. DIRECTEUR DE LA PUBLICATION                                      */}
            {/* ------------------------------------------------------------------ */}
            <h2 className="mt-10 text-xl font-semibold text-slate-800">
              2. Directeur de la publication
            </h2>
            <p className="mt-3 text-slate-700">
              Le directeur de la publication du site est{" "}
              <strong>{identity.manager}</strong>, en qualité de gérant de{" "}
              {identity.legalName}. Il peut être contacté par e-mail à
              l'adresse suivante :{" "}
              <a
                href={`mailto:${contact.email}`}
                className="text-slate-700 underline decoration-slate-300 underline-offset-2 hover:text-red-600"
              >
                {contact.email}
              </a>{" "}
              ou par téléphone au {contact.phoneDisplay}.
            </p>

            {/* ------------------------------------------------------------------ */}
            {/* 3. HÉBERGEUR                                                        */}
            {/* ------------------------------------------------------------------ */}
            <h2 className="mt-10 text-xl font-semibold text-slate-800">
              3. Hébergeur du site
            </h2>
            <p className="mt-3 text-slate-700">
              Le site est hébergé par :
              <br />
              <strong>Cloudflare, Inc.</strong>
              <br />
              101 Townsend St, San Francisco, CA 94107, États-Unis
              <br />
              Site web :{" "}
              <a
                href="https://cloudflare.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-slate-700 underline decoration-slate-300 underline-offset-2 hover:text-red-600"
              >
                https://cloudflare.com
              </a>
            </p>

            {/* ------------------------------------------------------------------ */}
            {/* 4. ACTIVITÉ                                                         */}
            {/* ------------------------------------------------------------------ */}
            <h2 className="mt-10 text-xl font-semibold text-slate-800">
              4. Activité
            </h2>
            <p className="mt-3 text-slate-700">
              Réparation et entretien de véhicules automobiles légers, toutes
              marques. Vente de pièces détachées et accessoires automobiles.
              Diagnostic électronique multimarque.
            </p>

            {/* ------------------------------------------------------------------ */}
            {/* 5. PROPRIÉTÉ INTELLECTUELLE                                         */}
            {/* ------------------------------------------------------------------ */}
            <h2 className="mt-10 text-xl font-semibold text-slate-800">
              5. Propriété intellectuelle
            </h2>
            <p className="mt-3 text-slate-700">
              L'ensemble des contenus présents sur ce site (textes, images,
              logos, éléments graphiques, structure, code source) est la
              propriété exclusive de {identity.legalName}, sauf mention
              contraire. Toute reproduction, représentation, modification ou
              exploitation, totale ou partielle, par quelque procédé que ce
              soit, est interdite sans autorisation écrite préalable, sous
              peine des sanctions prévues aux articles L.335-2 et suivants du
              Code de la Propriété Intellectuelle.
            </p>

            {/* ------------------------------------------------------------------ */}
            {/* 6. RESPONSABILITÉ                                                   */}
            {/* ------------------------------------------------------------------ */}
            <h2 className="mt-10 text-xl font-semibold text-slate-800">
              6. Responsabilité
            </h2>
            <p className="mt-3 text-slate-700">
              {identity.legalName} s'efforce d'assurer l'exactitude et la mise
              à jour des informations diffusées sur ce site. Toutefois, elle ne
              peut garantir l'exhaustivité ni l'absence d'erreur des
              informations présentées. Ces informations sont susceptibles
              d'évoluer sans préavis. Le site ne saurait être tenu responsable
              des dommages directs ou indirects résultant de l'utilisation du
              présent site.
            </p>

            {/* ------------------------------------------------------------------ */}
            {/* 7. LIENS HYPERTEXTES                                                */}
            {/* ------------------------------------------------------------------ */}
            <h2 className="mt-10 text-xl font-semibold text-slate-800">
              7. Liens hypertextes
            </h2>
            <p className="mt-3 text-slate-700">
              Le site peut contenir des liens vers d'autres sites.{" "}
              {identity.legalName} n'exerce aucun contrôle sur ces sites et
              décline toute responsabilité quant à leur contenu ou à leurs
              pratiques.
            </p>

            {/* ------------------------------------------------------------------ */}
            {/* 8. DONNÉES PERSONNELLES                                             */}
            {/* ------------------------------------------------------------------ */}
            <h2 className="mt-10 text-xl font-semibold text-slate-800">
              8. Données personnelles et cookies
            </h2>
            <p className="mt-3 text-slate-700">
              Le traitement des données à caractère personnel collectées via ce
              site est décrit dans notre{" "}
              <Link
                href="/politique-de-confidentialite"
                className="font-medium underline decoration-slate-300 underline-offset-2 hover:text-red-600"
              >
                Politique de confidentialité
              </Link>
              , conforme au Règlement Général sur la Protection des Données
              (RGPD — Règlement UE 2016/679) et à la Loi Informatique et
              Libertés du 6 janvier 1978 modifiée. Vous y trouverez notamment
              les finalités du traitement, la durée de conservation, les
              destinataires ainsi que les modalités d'exercice de vos droits
              (accès, rectification, effacement, opposition, portabilité).
            </p>

            {/* ------------------------------------------------------------------ */}
            {/* 9. DROIT APPLICABLE                                                 */}
            {/* ------------------------------------------------------------------ */}
            <h2 className="mt-10 text-xl font-semibold text-slate-800">
              9. Droit applicable et juridiction compétente
            </h2>
            <p className="mt-3 text-slate-700">
              Les présentes mentions légales sont régies par le droit français.
              En cas de litige, et à défaut de résolution amiable, les
              tribunaux français seront seuls compétents.
            </p>

            {/* ------------------------------------------------------------------ */}
            {/* 10. DATE DE MISE À JOUR                                             */}
            {/* ------------------------------------------------------------------ */}
            <p className="mt-10 border-t border-slate-200 pt-6 text-sm text-slate-500">
              Dernière mise à jour : {currentYear}.
            </p>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
import Link from "next/link";
import { Phone, MapPin, Mail } from "lucide-react";
import { garageConfig } from "@/config/garage.config";
import { telHref } from "@/lib/utils";

export function Footer() {
  const year = new Date().getFullYear();
  const { identity, contact } = garageConfig;

  return (
    <footer
      className="text-slate-300"
      style={{ backgroundColor: garageConfig.branding.secondary }}
    >
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-8 md:grid-cols-3">
          <div>
            <h3 className="text-base font-bold text-white">{identity.name}</h3>
            <p className="mt-2 text-sm">{identity.badge}</p>
            <p className="mt-4 text-xs text-slate-400">
              {identity.legalName} — SIRET {identity.siret}
            </p>
          </div>

          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-white">
              Contact
            </h4>
            <ul className="mt-4 space-y-3 text-sm">
              <li className="flex items-start gap-2">
                <MapPin size={16} className="mt-0.5 shrink-0" />
                <span>
                  {contact.address.street}
                  <br />
                  {contact.address.postalCode} {contact.address.city}
                </span>
              </li>
              <li className="flex items-center gap-2">
                <Phone size={16} className="shrink-0" />
                <a
                  href={telHref(contact.phone)}
                  className="transition hover:text-white"
                >
                  {contact.phoneDisplay}
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Mail size={16} className="shrink-0" />
                <a
                  href={`mailto:${contact.email}`}
                  className="transition hover:text-white break-all"
                >
                  {contact.email}
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-white">
              Informations
            </h4>
            <ul className="mt-4 space-y-2 text-sm">
              <li>
                <Link
                  href="/mentions-legales"
                  className="transition hover:text-white"
                >
                  Mentions légales
                </Link>
              </li>
              <li>
                <Link
                  href="/politique-de-confidentialite"
                  className="transition hover:text-white"
                >
                  Politique de confidentialité
                </Link>
              </li>
              {/* ❌ SUPPRIMÉ :
              <li>
                <Link
                  href="/recrutement"
                  className="transition hover:text-white"
                >
                  Nous rejoindre
                </Link>
              </li>
              */}
            </ul>
          </div>
        </div>

        <div className="mt-10 border-t border-white/10 pt-6 text-xs text-slate-400">
          <p>
            © {year} {identity.legalName}. Tous droits réservés. Capital social
            : {identity.capital}. Gérant : {identity.manager}.
          </p>
        </div>
      </div>
    </footer>
  );
}
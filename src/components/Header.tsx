import Link from "next/link";
import { Phone } from "lucide-react"; // ← Briefcase supprimé
import { garageConfig } from "@/config/garage.config";
import { getOpeningStatus } from "@/lib/opening-status";
import { telHref } from "@/lib/utils";

export function Header() {
  const status = getOpeningStatus(garageConfig);

  return (
    <header className="sticky top-0 z-40 w-full border-b border-slate-200 bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/80">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="flex items-center gap-3"
          aria-label={`Accueil ${garageConfig.identity.name}`}
        >
          <div
            className="flex h-10 w-10 items-center justify-center rounded-lg text-white font-bold text-lg"
            style={{ backgroundColor: garageConfig.branding.primary }}
            aria-hidden
          >
            {garageConfig.identity.name.charAt(0)}
          </div>
          <div className="hidden sm:block">
            <p
              className="text-base font-bold leading-tight"
              style={{ color: garageConfig.branding.secondary }}
            >
              {garageConfig.identity.name}
            </p>
            <p className="text-xs text-slate-500">
              {garageConfig.identity.badge}
            </p>
          </div>
        </Link>

        <nav className="hidden items-center gap-6 md:flex">
          <Link
            href="/#services"
            className="text-sm font-medium text-slate-600 transition hover:text-slate-900"
          >
            Services
          </Link>
          <Link
            href="/#horaires"
            className="text-sm font-medium text-slate-600 transition hover:text-slate-900"
          >
            Horaires
          </Link>
          <Link
            href="/#avis"
            className="text-sm font-medium text-slate-600 transition hover:text-slate-900"
          >
            Avis
          </Link>
          {/* ❌ SUPPRIMÉ :
          <Link
            href="/recrutement"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 transition hover:text-slate-900"
          >
            <Briefcase size={14} />
            Recrutement
          </Link>
          */}
        </nav>

        <div className="flex items-center gap-2 sm:gap-3">
          <span
            className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold ${
              status.isOpen
                ? "bg-green-100 text-green-800"
                : "bg-red-100 text-red-800"
            }`}
            title={status.detail}
          >
            <span
              className={`h-2 w-2 rounded-full ${
                status.isOpen ? "bg-green-500" : "bg-red-500"
              }`}
              aria-hidden
            />
            <span className="hidden sm:inline">{status.label}</span>
          </span>

          <a
            href={telHref(garageConfig.contact.phone)}
            className="inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-semibold text-white shadow-sm transition hover:shadow-md md:hidden"
            style={{ backgroundColor: garageConfig.branding.primary }}
            aria-label="Appeler le garage"
          >
            <Phone size={16} />
          </a>
        </div>
      </div>
    </header>
  );
}
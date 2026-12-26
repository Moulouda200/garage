import Image from "next/image";
import { Phone, Navigation, MapPin, BadgeCheck, ShieldCheck } from "lucide-react";
import { garageConfig } from "@/config/garage.config";
import { StarRating } from "./StarRating";
import { telHref } from "@/lib/utils";

export function Hero() {
  const { identity, contact, reviews, appointmentNotice } = garageConfig;
  const fullAddress = `${contact.address.street}, ${contact.address.postalCode} ${contact.address.city}`;

  return (
    <section className="bg-slate-50 py-6 sm:py-10 lg:py-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Grande carte rouge Motrio */}
        <div
          className="animate-fade-in relative overflow-hidden rounded-3xl p-6 shadow-2xl sm:p-10 lg:p-14"
          style={{ backgroundColor: garageConfig.branding.primary }}
        >
          {/* Formes décoratives en arrière-plan */}
          <div
            aria-hidden
            className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-white/5"
          />
          <div
            aria-hidden
            className="pointer-events-none absolute -bottom-32 -left-20 h-80 w-80 rounded-full bg-black/10"
          />

          <div className="relative grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
            {/* -------- Colonne gauche : contenu -------- */}
            <div className="animate-fade-in-up lg:col-span-6 xl:col-span-7">
              {/* Badge agrément */}
              <div className="inline-flex items-center gap-2 rounded-full bg-white/15 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-white backdrop-blur">
                <BadgeCheck size={14} />
                {identity.badge}
              </div>

              {/* Titre principal en majuscules ultra-bold */}
              <h1 className="mt-6 text-4xl font-extrabold uppercase leading-[1.05] tracking-tight text-white sm:text-5xl lg:text-6xl">
                {identity.name}
              </h1>

              {/* Sous-titre */}
              <p className="mt-5 max-w-xl text-base leading-relaxed text-white/90 sm:text-lg">
                Entretien, réparation et diagnostic multimarque. Une équipe
                d'experts à votre écoute, des tarifs transparents et un travail
                soigné — pour rouler l'esprit tranquille.
              </p>

              {/* Bloc note Google */}
              <div className="mt-6 inline-flex flex-wrap items-center gap-3 rounded-full bg-white/10 px-4 py-2 backdrop-blur">
                <StarRating rating={reviews.average} size={18} />
                <span className="text-sm font-extrabold text-white">
                  {reviews.average.toFixed(1)}/5
                </span>
                <span className="text-sm text-white/80">
                  · {reviews.count} avis Google
                </span>
              </div>

              {/* Adresse */}
              <div className="mt-5 flex items-start gap-2 text-sm font-medium text-white/90">
                <MapPin size={18} className="mt-0.5 shrink-0" />
                <span>{fullAddress}</span>
              </div>

              {/* CTA */}
              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
                <a
                  href={telHref(contact.phone)}
                  className="btn-hero-white"
                  aria-label={`Appeler le garage au ${contact.phoneDisplay}`}
                >
                  <Phone size={18} />
                  Appeler le garage
                </a>
                <a
                  href={contact.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-hero-ghost"
                  aria-label="Ouvrir l'itinéraire dans Google Maps"
                >
                  <Navigation size={18} />
                  Nous rendre visite
                </a>
              </div>

              {/* Mention RDV */}
              <p className="mt-5 flex items-center gap-2 text-sm font-medium italic text-white/80">
                <ShieldCheck size={16} className="shrink-0" />
                {appointmentNotice}
              </p>
            </div>

            {/* -------- Colonne droite : image -------- */}
            <div className="lg:col-span-6 xl:col-span-5">
              <div className="animate-fade-in-slow relative aspect-[4/3] w-full overflow-hidden rounded-3xl shadow-2xl ring-4 ring-white/20">
                <Image
                  src="https://images.unsplash.com/photo-1487754180451-c456f719a1fc?w=1200&q=80"
                  alt={`Atelier ${identity.name}`}
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover"
                  priority
                />
                {/* Voile léger pour intégrer l'image dans la carte rouge */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />

                {/* Pastille de réassurance en bas de l'image */}
                <div className="absolute bottom-4 left-4 right-4 flex items-center gap-3 rounded-2xl bg-white/95 p-3 backdrop-blur">
                  <div
                    className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-white"
                    style={{ backgroundColor: garageConfig.branding.primary }}
                  >
                    <ShieldCheck size={18} />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-bold uppercase tracking-wide text-slate-500">
                      Multimarque
                    </p>
                    <p className="truncate text-sm font-extrabold text-slate-800">
                      Toutes marques prises en charge
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
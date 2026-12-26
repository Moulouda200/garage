import { Clock, Phone, CreditCard, CalendarClock } from "lucide-react";
import { garageConfig, type WeekDay } from "@/config/garage.config";
import { telHref } from "@/lib/utils";

const DAY_LABELS: Record<WeekDay, string> = {
  monday: "Lundi",
  tuesday: "Mardi",
  wednesday: "Mercredi",
  thursday: "Jeudi",
  friday: "Vendredi",
  saturday: "Samedi",
  sunday: "Dimanche",
};

const ORDERED_DAYS: WeekDay[] = [
  "monday",
  "tuesday",
  "wednesday",
  "thursday",
  "friday",
  "saturday",
  "sunday",
];

export function OpeningHours() {
  return (
    <section id="horaires" className="bg-slate-50 py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2
            className="text-3xl font-bold tracking-tight sm:text-4xl"
            style={{ color: garageConfig.branding.secondary }}
          >
            Horaires & informations pratiques
          </h2>
          <p className="mt-3 text-base text-slate-600">
            Retrouvez-nous en atelier, sans rendez-vous pour un diagnostic
            rapide, ou par téléphone pour toute demande.
          </p>
        </div>

        <div className="mt-12 grid gap-8 lg:grid-cols-2">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
            <div className="mb-6 flex items-center gap-2">
              <Clock
                size={20}
                style={{ color: garageConfig.branding.primary }}
              />
              <h3
                className="text-lg font-semibold"
                style={{ color: garageConfig.branding.secondary }}
              >
                Horaires d'ouverture
              </h3>
            </div>

            <dl className="divide-y divide-slate-100">
              {ORDERED_DAYS.map((day) => {
                const s = garageConfig.schedule[day];
                const isClosed = !s.open;
                return (
                  <div
                    key={day}
                    className="flex items-center justify-between py-3 text-sm"
                  >
                    <dt className="font-medium text-slate-700">
                      {DAY_LABELS[day]}
                    </dt>
                    <dd className="text-right">
                      {isClosed ? (
                        <span className="font-medium text-red-600">Fermé</span>
                      ) : (
                        <span className="text-slate-700">
                          {s.morningOpen && s.morningClose && (
                            <>
                              {s.morningOpen} – {s.morningClose}
                            </>
                          )}
                          {s.morningOpen && s.afternoonOpen && (
                            <span className="mx-1 text-slate-400">·</span>
                          )}
                          {s.afternoonOpen && s.afternoonClose && (
                            <>
                              {s.afternoonOpen} – {s.afternoonClose}
                            </>
                          )}
                        </span>
                      )}
                    </dd>
                  </div>
                );
              })}
            </dl>
          </div>

          <div className="flex flex-col gap-6">
            <div
              className="rounded-2xl p-6 text-white shadow-sm sm:p-8"
              style={{ backgroundColor: garageConfig.branding.primary }}
            >
              <div className="mb-4 flex items-center gap-2">
                <CalendarClock size={20} />
                <h3 className="text-lg font-semibold">Comment nous contacter</h3>
              </div>
              <p className="text-sm opacity-95">
                {garageConfig.appointmentNotice}
              </p>
              <a
                href={telHref(garageConfig.contact.phone)}
                className="mt-6 inline-flex items-center gap-2 rounded-lg bg-white px-5 py-3 text-sm font-semibold shadow-sm transition hover:shadow-md"
                style={{ color: garageConfig.branding.primary }}
              >
                <Phone size={16} />
                {garageConfig.contact.phoneDisplay}
              </a>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
              <div className="mb-4 flex items-center gap-2">
                <CreditCard
                  size={20}
                  style={{ color: garageConfig.branding.primary }}
                />
                <h3
                  className="text-lg font-semibold"
                  style={{ color: garageConfig.branding.secondary }}
                >
                  Moyens de paiement acceptés
                </h3>
              </div>
              <ul className="flex flex-wrap gap-2">
                {garageConfig.paymentMethods.map((method) => (
                  <li
                    key={method}
                    className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-medium text-slate-700"
                  >
                    {method}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
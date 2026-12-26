import {
  Wrench,
  Disc3,
  CircleDot,
  CircuitBoard,
  Snowflake,
  Car,
  KeyRound,
  Cog,
  type LucideIcon,
} from "lucide-react";
import { garageConfig } from "@/config/garage.config";

const ICON_MAP: Record<string, LucideIcon> = {
  Wrench,
  Disc3,
  CircleDot,
  CircuitBoard,
  Snowflake,
  Car,
  KeyRound,
  Cog,
};

export function Services() {
  return (
    <section id="services" className="bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2
            className="text-3xl font-bold tracking-tight sm:text-4xl"
            style={{ color: garageConfig.branding.secondary }}
          >
            Nos prestations
          </h2>
          <p className="mt-3 text-base text-slate-600">
            Une prise en charge complète de votre véhicule, toutes marques,
            réalisée par nos techniciens qualifiés.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {garageConfig.services.map((service) => {
            const Icon = ICON_MAP[service.icon] ?? Wrench;
            return (
              <article
                key={service.title}
                className="group relative rounded-xl border border-slate-200 bg-white p-6 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:border-slate-300 hover:shadow-md"
              >
                <div
                  className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-lg text-white"
                  style={{ backgroundColor: garageConfig.branding.primary }}
                  aria-hidden
                >
                  <Icon size={22} />
                </div>
                <h3
                  className="text-lg font-semibold"
                  style={{ color: garageConfig.branding.secondary }}
                >
                  {service.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {service.description}
                </p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
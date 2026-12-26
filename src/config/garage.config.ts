import { z } from "zod";

/* -------------------------------------------------------------------------- */
/*                              SCHÉMAS ZOD                                   */
/* -------------------------------------------------------------------------- */

const dayScheduleSchema = z.object({
  open: z.boolean(),
  morningOpen: z.string().regex(/^\d{2}:\d{2}$/).nullable(),
  morningClose: z.string().regex(/^\d{2}:\d{2}$/).nullable(),
  afternoonOpen: z.string().regex(/^\d{2}:\d{2}$/).nullable(),
  afternoonClose: z.string().regex(/^\d{2}:\d{2}$/).nullable(),
});

const reviewSchema = z.object({
  author: z.string().min(1),
  rating: z.number().min(0).max(5),
  date: z.string().min(1), // ISO date
  comment: z.string().min(1),
});

const serviceSchema = z.object({
  title: z.string().min(1),
  description: z.string().min(1),
  icon: z.string().min(1), // nom d'icône Lucide
});

const jobOfferSchema = z.object({
  id: z.string().min(1),
  title: z.string().min(1),
  contractType: z.string().min(1),
  description: z.string().min(1),
});

export const garageConfigSchema = z.object({
  identity: z.object({
    name: z.string().min(1),
    legalName: z.string().min(1),
    siret: z.string().regex(/^\d{14}$/, "SIRET : 14 chiffres"),
    capital: z.string().min(1),
    manager: z.string().min(1),
    badge: z.string().min(1),
  }),
  branding: z.object({
    primary: z.string().regex(/^#[0-9A-Fa-f]{6}$/),
    secondary: z.string().regex(/^#[0-9A-Fa-f]{6}$/),
    accent: z.string().regex(/^#[0-9A-Fa-f]{6}$/),
  }),
  contact: z.object({
    phone: z.string().min(6),
    phoneDisplay: z.string().min(6),
    email: z.string().email(),
    address: z.object({
      street: z.string().min(1),
      postalCode: z.string().min(4),
      city: z.string().min(1),
      country: z.string().min(2),
    }),
    mapsUrl: z.string().url(),
  }),
  appointmentNotice: z.string().min(1),
  reviews: z.object({
    average: z.number().min(0).max(5),
    count: z.number().int().nonnegative(),
    list: z.array(reviewSchema).min(1),
  }),
  schedule: z.object({
    monday: dayScheduleSchema,
    tuesday: dayScheduleSchema,
    wednesday: dayScheduleSchema,
    thursday: dayScheduleSchema,
    friday: dayScheduleSchema,
    saturday: dayScheduleSchema,
    sunday: dayScheduleSchema,
  }),
  services: z.array(serviceSchema).min(1),
  paymentMethods: z.array(z.string().min(1)).min(1),
  jobs: z.array(jobOfferSchema),
});

export type GarageConfig = z.infer<typeof garageConfigSchema>;
export type DaySchedule = z.infer<typeof dayScheduleSchema>;
export type Review = z.infer<typeof reviewSchema>;
export type Service = z.infer<typeof serviceSchema>;
export type JobOffer = z.infer<typeof jobOfferSchema>;
export type WeekDay = keyof GarageConfig["schedule"];

/* -------------------------------------------------------------------------- */
/*                              DONNÉES GARAGE                                */
/* -------------------------------------------------------------------------- */

const rawConfig: GarageConfig = {
  identity: {
    name: "Garage Dupont",
    legalName: "Garage Dupont SARL",
    siret: "12345678900012",
    capital: "50 000 €",
    manager: "Jean Dupont",
    badge: "Garage Agréé Multimarque",
  },
  branding: {
    primary: "#E50019",   // Rouge Motrio
    secondary: "#1A1A1A", // Charbon foncé pour les titres
    accent: "#FFD100",    // Jaune vif pour les badges
  },
  contact: {
    phone: "+33123456789",
    phoneDisplay: "01 23 45 67 89",
    email: "contact@garage-dupont.fr",
    address: {
      street: "12 avenue de la République",
      postalCode: "75011",
      city: "Paris",
      country: "France",
    },
    mapsUrl: "https://www.google.com/maps/dir/?api=1&destination=12+avenue+de+la+République+75011+Paris",
  },
  appointmentNotice:
    "Prise de rendez-vous uniquement par téléphone ou directement sur place en atelier.",
  reviews: {
    average: 4.7,
    count: 218,
    list: [
      {
        author: "Marie L.",
        rating: 5,
        date: "2025-01-15",
        comment:
          "Accueil très pro, diagnostic rapide et tarif honnête. Je recommande vivement ce garage.",
      },
      {
        author: "Thomas R.",
        rating: 5,
        date: "2024-12-03",
        comment:
          "Prise en charge efficace pour ma révision. Véhicule rendu propre et explications claires.",
      },
      {
        author: "Sophie B.",
        rating: 4,
        date: "2024-11-20",
        comment:
          "Bon rapport qualité-prix. Petite attente au comptoir mais travail impeccable.",
      },
      {
        author: "Karim A.",
        rating: 5,
        date: "2024-10-08",
        comment:
          "Ils ont réparé ma climatisation en une journée. Équipe à l'écoute et pédagogue.",
      },
    ],
  },
  schedule: {
    monday: {
      open: true,
      morningOpen: "08:00",
      morningClose: "12:00",
      afternoonOpen: "14:00",
      afternoonClose: "18:30",
    },
    tuesday: {
      open: true,
      morningOpen: "08:00",
      morningClose: "12:00",
      afternoonOpen: "14:00",
      afternoonClose: "18:30",
    },
    wednesday: {
      open: true,
      morningOpen: "08:00",
      morningClose: "12:00",
      afternoonOpen: "14:00",
      afternoonClose: "18:30",
    },
    thursday: {
      open: true,
      morningOpen: "08:00",
      morningClose: "12:00",
      afternoonOpen: "14:00",
      afternoonClose: "18:30",
    },
    friday: {
      open: true,
      morningOpen: "08:00",
      morningClose: "12:00",
      afternoonOpen: "14:00",
      afternoonClose: "18:00",
    },
    saturday: {
      open: true,
      morningOpen: "09:00",
      morningClose: "12:00",
      afternoonOpen: null,
      afternoonClose: null,
    },
    sunday: {
      open: false,
      morningOpen: null,
      morningClose: null,
      afternoonOpen: null,
      afternoonClose: null,
    },
  },
  services: [
    {
      title: "Entretien & Révision",
      description:
        "Vidange, filtres, bougies : entretien constructeur avec pièces d'origine ou équivalentes.",
      icon: "Wrench",
    },
    {
      title: "Freinage",
      description:
        "Plaquettes, disques, étriers et liquide de frein. Contrôle sécurité offert.",
      icon: "Disc3",
    },
    {
      title: "Pneumatiques",
      description:
        "Montage, équilibrage, géométrie et stockage saisonnier de vos roues.",
      icon: "CircleDot",
    },
    {
      title: "Diagnostic électronique",
      description:
        "Lecture des codes défaut multimarque et recherche de panne approfondie.",
      icon: "CircuitBoard",
    },
    {
      title: "Climatisation",
      description:
        "Recharge de fluide R134a / R1234yf, détection de fuites et désinfection.",
      icon: "Snowflake",
    },
    {
      title: "Carrosserie",
      description:
        "Débosselage, peinture, remplacement de pare-brise et gestion assurance.",
      icon: "Car",
    },
    {
      title: "Prêt de véhicule",
      description:
        "Véhicule de courtoisie gratuit sur réservation pendant l'immobilisation.",
      icon: "KeyRound",
    },
  ],
  paymentMethods: [
    "Carte bancaire",
    "Espèces",
    "Chèque",
    "Paiement 3x / 4x sans frais",
  ],
  jobs: [
    {
      id: "mecanicien-confirme",
      title: "Mécanicien(ne) confirmé(e)",
      contractType: "CDI - Temps plein",
      description:
        "Vous réalisez les opérations d'entretien et de réparation multimarque. Expérience de 3 ans minimum exigée.",
    },
    {
      id: "apprenti-mecanique",
      title: "Apprenti(e) mécanicien(ne)",
      contractType: "Alternance - 24 mois",
      description:
        "Vous préparez un CAP ou Bac Pro en alternance. Encadrement par un tuteur expérimenté.",
    },
  ],
};

/* -------------------------------------------------------------------------- */
/*                       VALIDATION AU CHARGEMENT                             */
/* -------------------------------------------------------------------------- */

const parsed = garageConfigSchema.safeParse(rawConfig);
if (!parsed.success) {
  console.error(
    "❌ Configuration garage invalide :",
    parsed.error.flatten().fieldErrors,
  );
  throw new Error(
    "La configuration du garage (src/config/garage.config.ts) est invalide.",
  );
}

export const garageConfig: GarageConfig = parsed.data;
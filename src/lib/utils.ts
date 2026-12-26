import { clsx, type ClassValue } from "clsx";

/** Fusionne des classes conditionnelles (sans dépendance externe). */
export function cn(...inputs: ClassValue[]): string {
  return clsx(inputs);
}

/** Formate une date ISO en français court (ex: "15 janv. 2025"). */
export function formatFrDate(iso: string): string {
  try {
    return new Intl.DateTimeFormat("fr-FR", {
      day: "numeric",
      month: "short",
      year: "numeric",
    }).format(new Date(iso));
  } catch {
    return iso;
  }
}

/** Encode un numéro de téléphone pour un lien tel:. */
export function telHref(phone: string): string {
  return `tel:${phone.replace(/\s+/g, "")}`;
}
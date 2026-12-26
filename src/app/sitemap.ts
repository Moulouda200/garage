export const dynamic = "force-static";
export const revalidate = false;
import type { MetadataRoute } from "next";

const siteUrl = "https://algerie-by-saleh.pages.dev"; // ← ton URL actuelle

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return [
    {
      url: `${siteUrl}/`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 1,
    },
    // ❌ SUPPRIMÉ :
    // {
    //   url: `${siteUrl}/recrutement`,
    //   lastModified: now,
    //   changeFrequency: "weekly",
    //   priority: 0.7,
    // },
    {
      url: `${siteUrl}/mentions-legales`,
      lastModified: now,
      changeFrequency: "yearly",
      priority: 0.3,
    },
    {
      url: `${siteUrl}/politique-de-confidentialite`,
      lastModified: now,
      changeFrequency: "yearly",
      priority: 0.3,
    },
  ];
}

import type { MetadataRoute } from "next";
import { getServices } from "@/lib/data";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl =
    process.env.NEXT_PUBLIC_SITE_URL || "https://balkesvisual.netlify.app";
  const services = await getServices();

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: baseUrl, changeFrequency: "weekly", priority: 1.0 },
    { url: `${baseUrl}/layanan`, changeFrequency: "weekly", priority: 0.9 },
    { url: `${baseUrl}/portofolio`, changeFrequency: "weekly", priority: 0.9 },
    { url: `${baseUrl}/yearbook`, changeFrequency: "weekly", priority: 0.9 },
    { url: `${baseUrl}/tentang-kami`, changeFrequency: "monthly", priority: 0.7 },
    { url: `${baseUrl}/booking`, changeFrequency: "monthly", priority: 0.8 },
  ];

  const serviceRoutes: MetadataRoute.Sitemap = services.map((service) => ({
    url: `${baseUrl}/layanan/${service.slug}`,
    changeFrequency: "weekly",
    priority: 0.85,
  }));

  return [...staticRoutes, ...serviceRoutes];
}

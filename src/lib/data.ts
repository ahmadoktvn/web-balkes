import { cacheTag } from "next/cache";
import { sanityClient, urlFor } from "@/sanity/client";
import {
  fallbackFaqs,
  fallbackPortfolio,
  fallbackServices,
  fallbackSiteSettings,
  fallbackTestimonials,
} from "./fallback-data";
import type {
  FaqItem,
  PortfolioItem,
  Service,
  SiteSettings,
  Testimonial,
} from "./types";

export async function getSiteSettings(): Promise<SiteSettings> {
  "use cache";
  cacheTag("sanity-content", "siteSettings");
  if (!sanityClient) return fallbackSiteSettings;
  try {
    const data = await sanityClient.fetch<
      (Partial<SiteSettings> & { logo?: unknown; favicon?: unknown }) | null
    >(
      `*[_type == "siteSettings"][0]{
        brandName, logo, favicon, taglineRich, description, whatsappNumber,
        instagramUrl, tiktokUrl, yearbookPortalUrl,
        serviceArea, address, operatingHours, email
      }`
    );
    if (!data) return fallbackSiteSettings;
    const logoUrl = urlFor(data.logo) || undefined;
    const faviconUrl = urlFor(data.favicon) || logoUrl;
    const cleaned = Object.fromEntries(
      Object.entries(data).filter(([k, v]) => {
        if (k === "logo" || k === "favicon") return false;
        return Array.isArray(v)
          ? v.length > 0
          : v !== null && v !== undefined && v !== "";
      })
    ) as Partial<SiteSettings>;
    return {
      ...fallbackSiteSettings,
      ...cleaned,
      ...(logoUrl ? { logoUrl } : {}),
      ...(faviconUrl ? { faviconUrl } : {}),
    };
  } catch {
    return fallbackSiteSettings;
  }
}

export async function getServices(): Promise<Service[]> {
  "use cache";
  cacheTag("sanity-content", "service");
  if (!sanityClient) return fallbackServices;
  try {
    const rows = await sanityClient.fetch<
      Array<
        Omit<Service, "id" | "slug" | "coverImage" | "coverAlt"> & {
          _id: string;
          slug: { current: string };
          coverImage?: { alt?: string; asset?: unknown };
        }
      >
    >(
      `*[_type == "service"] | order(order asc){
        _id, title, slug, category, shortDescription, fullDescription,
        startingPrice, coverImage, packages
      }`
    );
    if (!rows?.length) return fallbackServices;
    return rows.map((row) => ({
      id: row._id,
      title: row.title,
      slug: row.slug?.current || "layanan",
      category: row.category || "foto",
      shortDescription: row.shortDescription || "",
      fullDescription: row.fullDescription || "",
      startingPrice: row.startingPrice || "Hubungi Kami",
      coverImage:
        urlFor(row.coverImage) || "/images/card-editorial.svg",
      coverAlt: row.coverImage?.alt || row.title,
      packages: (row.packages || []).map((pkg) => ({
        name: pkg.name || "Paket",
        priceLabel: pkg.priceLabel || "Hubungi Kami",
        duration: pkg.duration,
        isPopular: Boolean(pkg.isPopular),
        deliverables: pkg.deliverables || [],
      })),
    }));
  } catch {
    return fallbackServices;
  }
}

export async function getServiceBySlug(slug: string): Promise<Service | null> {
  "use cache";
  cacheTag("sanity-content", "service");
  const services = await getServices();
  return services.find((s) => s.slug === slug) || null;
}

export async function getPortfolioItems(): Promise<PortfolioItem[]> {
  "use cache";
  cacheTag("sanity-content", "portfolioItem");
  if (!sanityClient) return fallbackPortfolio;
  try {
    const rows = await sanityClient.fetch<
      Array<
        Omit<PortfolioItem, "id" | "slug" | "imageUrl" | "imageAlt"> & {
          _id: string;
          slug: { current: string };
          image?: { alt?: string; asset?: unknown };
          videoFileUrl?: string;
        }
      >
    >(
      `*[_type == "portfolioItem"] | order(_createdAt desc){
        _id, title, slug, category, mediaType, image, videoUrl,
        "videoFileUrl": videoFile.asset->url,
        clientName, location, description, featured
      }`
    );
    if (!rows?.length) return fallbackPortfolio;
    return rows.map((row) => ({
      id: row._id,
      title: row.title,
      slug: row.slug?.current || row._id,
      category: row.category,
      mediaType: row.mediaType || "photo",
      imageUrl: urlFor(row.image) || "/images/portfolio-wide.svg",
      imageAlt: row.image?.alt || row.title,
      videoUrl: row.videoFileUrl || row.videoUrl,
      clientName: row.clientName,
      location: row.location,
      description: row.description || "",
      featured: Boolean(row.featured),
    }));
  } catch {
    return fallbackPortfolio;
  }
}

export async function getTestimonials(): Promise<Testimonial[]> {
  "use cache";
  cacheTag("sanity-content", "testimonial");
  if (!sanityClient) return fallbackTestimonials;
  try {
    const rows = await sanityClient.fetch<
      Array<Omit<Testimonial, "id"> & { _id: string }>
    >(`*[_type == "testimonial"] | order(_createdAt desc){ _id, clientName, eventType, quote, rating }`);
    if (!rows?.length) return fallbackTestimonials;
    return rows.map((r) => ({ ...r, id: r._id }));
  } catch {
    return fallbackTestimonials;
  }
}

export async function getFaqs(): Promise<FaqItem[]> {
  "use cache";
  cacheTag("sanity-content", "faq");
  if (!sanityClient) return fallbackFaqs;
  try {
    const rows = await sanityClient.fetch<
      Array<Omit<FaqItem, "id"> & { _id: string }>
    >(`*[_type == "faq"] | order(order asc){ _id, question, answer }`);
    if (!rows?.length) return fallbackFaqs;
    return rows.map((r) => ({ ...r, id: r._id }));
  } catch {
    return fallbackFaqs;
  }
}

import type { SchemaTypeDefinition } from "sanity";
import { faqType } from "./faq";
import { portfolioItemType } from "./portfolioItem";
import { serviceType } from "./service";
import { siteSettingsType } from "./siteSettings";
import { testimonialType } from "./testimonial";

export const schema: { types: SchemaTypeDefinition[] } = {
  types: [
    siteSettingsType,
    serviceType,
    portfolioItemType,
    testimonialType,
    faqType,
  ],
};

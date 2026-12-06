import { createClient } from "next-sanity";
import { createImageUrlBuilder } from "@sanity/image-url";
import {
  isSanityConfigured,
  sanityApiVersion,
  sanityDataset,
  sanityProjectId,
} from "./env";

export const sanityClient = isSanityConfigured
  ? createClient({
      projectId: sanityProjectId,
      dataset: sanityDataset,
      apiVersion: sanityApiVersion,
      useCdn: false,
    })
  : null;

const builder = sanityClient ? createImageUrlBuilder(sanityClient) : null;

export function urlFor(source: unknown, maxWidth = 1400): string {
  if (!builder || !source) return "";
  return builder
    .image(source as Parameters<typeof builder.image>[0])
    .width(maxWidth)
    .fit("max")
    .quality(82)
    .auto("format")
    .url();
}

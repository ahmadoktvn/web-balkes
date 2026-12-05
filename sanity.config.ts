import { defineConfig } from "sanity";
import { structureTool } from "sanity/structure";
import { sanityDataset, sanityProjectId } from "./src/sanity/env";
import { schema } from "./src/sanity/schemaTypes";

export default defineConfig({
  basePath: "/studio",
  projectId: sanityProjectId || "placeholder",
  dataset: sanityDataset,
  schema,
  plugins: [structureTool()],
});

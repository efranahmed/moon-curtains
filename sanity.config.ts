"use client";

// Sanity Studio (admin panel) config, served at /studio by src/app/studio/[[...tool]]/page.tsx.
import { defineConfig } from "sanity";
import { structureTool } from "sanity/structure";
import { dataset, projectId } from "./sanity/env";
import { schemaTypes } from "./sanity/schemaTypes";

export default defineConfig({
  name: "moon-curtains",
  title: "Moon Curtains Admin",
  basePath: "/studio",
  projectId,
  dataset,
  schema: { types: schemaTypes },
  plugins: [structureTool()],
});

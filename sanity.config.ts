"use client";

// Sanity Studio (admin panel) config, served at /studio by src/app/studio/[[...tool]]/page.tsx.
import { defineConfig } from "sanity";
import { structureTool } from "sanity/structure";
import { dataset, projectId } from "./sanity/env";
import { schemaTypes, singletonTypes } from "./sanity/schemaTypes";
import { structure } from "./sanity/structure";

export default defineConfig({
  name: "moon-curtains",
  title: "Moon Curtains Admin",
  basePath: "/studio",
  projectId,
  dataset,
  schema: {
    types: schemaTypes,
    // Singletons cannot be created again from the "+" menu.
    templates: (templates) => templates.filter((t) => !singletonTypes.has(t.schemaType)),
  },
  document: {
    // Singletons cannot be deleted or duplicated.
    actions: (actions, { schemaType }) =>
      singletonTypes.has(schemaType) ? actions.filter((a) => a.action !== "delete" && a.action !== "duplicate") : actions,
  },
  plugins: [structureTool({ structure })],
});

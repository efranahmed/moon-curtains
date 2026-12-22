import type { StructureResolver } from "sanity/structure";
import { singletonTypes } from "./schemaTypes";

// Studio sidebar: Site settings + Current offer open a single document (id = type name);
// everything else is a normal list.
export const structure: StructureResolver = (S) =>
  S.list()
    .title("Moon Curtains")
    .items([
      S.listItem().title("Site settings").id("siteSettings").child(S.document().schemaType("siteSettings").documentId("siteSettings")),
      S.listItem().title("Current offer").id("offer").child(S.document().schemaType("offer").documentId("offer")),
      S.divider(),
      ...S.documentTypeListItems().filter((item) => !singletonTypes.has(item.getId() ?? "")),
    ]);

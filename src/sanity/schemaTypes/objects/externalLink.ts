import { defineField, defineType } from "sanity";

export const externalLink = defineType({
  name: "externalLink",
  title: "External Link",
  type: "object",
  fields: [
    defineField({ name: "label", title: "Label", type: "string", validation: (rule) => rule.required() }),
    defineField({ name: "url", title: "URL", type: "url", validation: (rule) => rule.required().uri({ scheme: ["http", "https", "mailto"] }) }),
    defineField({ name: "description", title: "Description", type: "text", rows: 2 }),
  ],
  preview: {
    select: { title: "label", subtitle: "url" },
  },
});
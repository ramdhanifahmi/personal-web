import { WrenchIcon } from "lucide-react";
import { defineField, defineType } from "sanity";

export const usesPage = defineType({
  name: "usesPage",
  title: "Uses Page",
  type: "document",
  icon: WrenchIcon,
  fields: [
    defineField({ name: "title", title: "Title", type: "string", initialValue: "Uses" }),
    defineField({ name: "intro", title: "Intro", type: "text", rows: 3 }),
    defineField({
      name: "groups",
      title: "Tool groups",
      type: "array",
      of: [
        {
          type: "object",
          fields: [
            defineField({ name: "title", title: "Title", type: "string" }),
            defineField({
              name: "items",
              title: "Items",
              type: "array",
              of: [
                {
                  type: "object",
                  fields: [
                    defineField({ name: "name", title: "Name", type: "string" }),
                    defineField({ name: "description", title: "Description", type: "text", rows: 2 }),
                    defineField({ name: "link", title: "Link", type: "url" }),
                  ],
                  preview: { select: { title: "name", subtitle: "description" } },
                },
              ],
            }),
          ],
          preview: { select: { title: "title" } },
        },
      ],
    }),
    defineField({ name: "seo", title: "SEO", type: "seo" }),
  ],
});
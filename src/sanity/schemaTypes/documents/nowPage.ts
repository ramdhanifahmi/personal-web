import { ClockIcon } from "lucide-react";
import { defineField, defineType } from "sanity";

export const nowPage = defineType({
  name: "nowPage",
  title: "Now Page",
  type: "document",
  icon: ClockIcon,
  fields: [
    defineField({ name: "title", title: "Title", type: "string", initialValue: "Now" }),
    defineField({ name: "updatedAt", title: "Updated date", type: "date" }),
    defineField({ name: "intro", title: "Intro", type: "text", rows: 3 }),
    defineField({
      name: "focusAreas",
      title: "Focus areas",
      type: "array",
      of: [
        {
          type: "object",
          fields: [
            defineField({ name: "title", title: "Title", type: "string" }),
            defineField({ name: "description", title: "Description", type: "text", rows: 3 }),
          ],
        },
      ],
    }),
    defineField({ name: "body", title: "Body", type: "blockContent" }),
    defineField({ name: "seo", title: "SEO", type: "seo" }),
  ],
});
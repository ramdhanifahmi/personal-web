import { defineField, defineType } from "sanity";

export const callout = defineType({
  name: "callout",
  title: "Callout",
  type: "object",
  fields: [
    defineField({
      name: "tone",
      title: "Tone",
      type: "string",
      initialValue: "note",
      options: { list: ["note", "tip", "warning", "success"] },
    }),
    defineField({ name: "title", title: "Title", type: "string" }),
    defineField({ name: "body", title: "Body", type: "text", rows: 4, validation: (rule) => rule.required() }),
  ],
  preview: {
    select: { title: "title", subtitle: "tone" },
    prepare: ({ title, subtitle }) => ({ title: title || "Callout", subtitle }),
  },
});
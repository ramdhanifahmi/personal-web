import { defineField, defineType } from "sanity";

export const codeBlock = defineType({
  name: "codeBlock",
  title: "Code Block",
  type: "object",
  fields: [
    defineField({ name: "language", title: "Language", type: "string", initialValue: "typescript" }),
    defineField({ name: "filename", title: "Filename", type: "string" }),
    defineField({ name: "code", title: "Code", type: "text", rows: 12, validation: (rule) => rule.required() }),
  ],
  preview: {
    select: { title: "filename", subtitle: "language" },
    prepare: ({ title, subtitle }) => ({ title: title || "Code block", subtitle }),
  },
});
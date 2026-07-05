import { FileTextIcon } from "lucide-react";
import { defineField, defineType } from "sanity";

export const resume = defineType({
  name: "resume",
  title: "Resume",
  type: "document",
  icon: FileTextIcon,
  fields: [
    defineField({ name: "title", title: "Title", type: "string", initialValue: "Resume" }),
    defineField({ name: "summary", title: "Summary", type: "text", rows: 4 }),
    defineField({ name: "cvFile", title: "CV / Resume PDF", type: "file", options: { accept: ".pdf" } }),
    defineField({
      name: "experience",
      title: "Experience",
      type: "array",
      of: [
        {
          type: "object",
          fields: [
            defineField({ name: "company", title: "Company", type: "string", validation: (rule) => rule.required() }),
            defineField({ name: "role", title: "Role", type: "string", validation: (rule) => rule.required() }),
            defineField({ name: "location", title: "Location", type: "string" }),
            defineField({ name: "startDate", title: "Start date", type: "date" }),
            defineField({ name: "endDate", title: "End date", type: "date" }),
            defineField({ name: "current", title: "Current role", type: "boolean", initialValue: false }),
            defineField({ name: "highlights", title: "Highlights", type: "array", of: [{ type: "string" }] }),
          ],
          preview: { select: { title: "role", subtitle: "company" } },
        },
      ],
    }),
    defineField({
      name: "education",
      title: "Education",
      type: "array",
      of: [
        {
          type: "object",
          fields: [
            defineField({ name: "institution", title: "Institution", type: "string" }),
            defineField({ name: "degree", title: "Degree", type: "string" }),
            defineField({ name: "startDate", title: "Start date", type: "date" }),
            defineField({ name: "endDate", title: "End date", type: "date" }),
          ],
          preview: { select: { title: "institution", subtitle: "degree" } },
        },
      ],
    }),
    defineField({
      name: "skillGroups",
      title: "Skill groups",
      type: "array",
      of: [
        {
          type: "object",
          fields: [
            defineField({ name: "title", title: "Title", type: "string" }),
            defineField({ name: "skills", title: "Skills", type: "array", of: [{ type: "string" }] }),
          ],
        },
      ],
    }),
    defineField({ name: "languages", title: "Languages", type: "array", of: [{ type: "string" }] }),
    defineField({ name: "seo", title: "SEO", type: "seo" }),
  ],
});

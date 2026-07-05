import { BriefcaseBusinessIcon } from "lucide-react";
import { defineField, defineType } from "sanity";

export const project = defineType({
  name: "project",
  title: "Project",
  type: "document",
  icon: BriefcaseBusinessIcon,
  fields: [
    defineField({ name: "title", title: "Title", type: "string", validation: (rule) => rule.required() }),
    defineField({ name: "slug", title: "Slug", type: "slug", options: { source: "title" }, validation: (rule) => rule.required() }),
    defineField({ name: "excerpt", title: "Excerpt", type: "text", rows: 3, validation: (rule) => rule.required().max(220) }),
    defineField({ name: "coverImage", title: "Cover image", type: "imageWithAlt" }),
    defineField({ name: "status", title: "Status", type: "string", options: { list: ["planned", "in-progress", "shipped", "archived"] }, initialValue: "shipped" }),
    defineField({ name: "problem", title: "Problem", type: "text", rows: 4 }),
    defineField({ name: "solution", title: "Solution", type: "text", rows: 4 }),
    defineField({ name: "architecture", title: "Architecture", type: "text", rows: 5 }),
    defineField({ name: "challenges", title: "Challenges", type: "array", of: [{ type: "string" }] }),
    defineField({ name: "lessonsLearned", title: "Lessons learned", type: "array", of: [{ type: "string" }] }),
    defineField({ name: "futureImprovements", title: "Future improvements", type: "array", of: [{ type: "string" }] }),
    defineField({ name: "body", title: "Case study", type: "blockContent" }),
    defineField({ name: "techStack", title: "Tech stack", type: "array", of: [{ type: "string" }] }),
    defineField({ name: "links", title: "Links", type: "array", of: [{ type: "externalLink" }] }),
    defineField({ name: "screenshots", title: "Screenshots", type: "array", of: [{ type: "imageWithAlt" }] }),
    defineField({ name: "featured", title: "Featured", type: "boolean", initialValue: false }),
    defineField({ name: "publishedAt", title: "Published date", type: "date" }),
    defineField({ name: "seo", title: "SEO", type: "seo" }),
  ],
});

import { BookOpenIcon } from "lucide-react";
import { defineField, defineType } from "sanity";

export const bookNote = defineType({
  name: "bookNote",
  title: "Book Note",
  type: "document",
  icon: BookOpenIcon,
  fields: [
    defineField({ name: "title", title: "Title", type: "string", validation: (rule) => rule.required() }),
    defineField({ name: "slug", title: "Slug", type: "slug", options: { source: "title" }, validation: (rule) => rule.required() }),
    defineField({ name: "bookAuthor", title: "Book author", type: "string" }),
    defineField({ name: "excerpt", title: "Excerpt", type: "text", rows: 3 }),
    defineField({ name: "coverImage", title: "Cover image", type: "imageWithAlt" }),
    defineField({ name: "status", title: "Status", type: "string", options: { list: ["reading", "finished", "paused"] } }),
    defineField({ name: "rating", title: "Rating", type: "number", validation: (rule) => rule.min(1).max(5) }),
    defineField({ name: "publishedAt", title: "Published date", type: "date" }),
    defineField({ name: "tags", title: "Tags", type: "array", of: [{ type: "reference", to: [{ type: "tag" }] }] }),
    defineField({ name: "body", title: "Notes", type: "blockContent" }),
    defineField({ name: "seo", title: "SEO", type: "seo" }),
  ],
});
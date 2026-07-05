import { author } from "@/sanity/schemaTypes/documents/author";
import { bookNote } from "@/sanity/schemaTypes/documents/bookNote";
import { category } from "@/sanity/schemaTypes/documents/category";
import { nowPage } from "@/sanity/schemaTypes/documents/nowPage";
import { post } from "@/sanity/schemaTypes/documents/post";
import { project } from "@/sanity/schemaTypes/documents/project";
import { resume } from "@/sanity/schemaTypes/documents/resume";
import { tag } from "@/sanity/schemaTypes/documents/tag";
import { usesPage } from "@/sanity/schemaTypes/documents/usesPage";
import { blockContent } from "@/sanity/schemaTypes/objects/blockContent";
import { callout } from "@/sanity/schemaTypes/objects/callout";
import { codeBlock } from "@/sanity/schemaTypes/objects/codeBlock";
import { externalLink } from "@/sanity/schemaTypes/objects/externalLink";
import { imageWithAlt } from "@/sanity/schemaTypes/objects/imageWithAlt";
import { seo } from "@/sanity/schemaTypes/objects/seo";

export const schemaTypes = [
  author,
  post,
  project,
  bookNote,
  resume,
  nowPage,
  usesPage,
  category,
  tag,
  seo,
  imageWithAlt,
  blockContent,
  codeBlock,
  callout,
  externalLink,
];
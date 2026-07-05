import { sanityFetch } from "@/sanity/client";
import type { Resume } from "@/types/content";

const publicResumeFilter = `_type == "resume" && !(_id in path("drafts.**"))`;

const seoProjection = `seo{title, description, image{..., asset->{url, metadata{dimensions, lqip}}}}`;

export const resumeQuery = `*[${publicResumeFilter}] | order(_updatedAt desc)[0]{
  _id,
  title,
  summary,
  cvFile{asset->{url, originalFilename}},
  experience[]{company, role, location, startDate, endDate, current, highlights},
  education[]{institution, degree, startDate, endDate},
  skillGroups[]{title, skills},
  languages,
  ${seoProjection}
}`;

export async function getResume() {
  return await sanityFetch<Resume>({ query: resumeQuery });
}


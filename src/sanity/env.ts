export const sanityEnv = {
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID ?? "",
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET ?? "production",
  apiVersion: process.env.NEXT_PUBLIC_SANITY_API_VERSION ?? "2026-07-05",
  readToken: process.env.SANITY_API_READ_TOKEN,
};

export const hasSanityProject = Boolean(sanityEnv.projectId);
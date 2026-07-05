import { createClient } from "next-sanity";

import { hasSanityProject, sanityEnv } from "@/sanity/env";

export const client = createClient({
  projectId: sanityEnv.projectId || "missing-project-id",
  dataset: sanityEnv.dataset,
  apiVersion: sanityEnv.apiVersion,
  useCdn: false,
});

export const previewClient = createClient({
  projectId: sanityEnv.projectId || "missing-project-id",
  dataset: sanityEnv.dataset,
  apiVersion: sanityEnv.apiVersion,
  useCdn: false,
  token: sanityEnv.readToken,
  perspective: "previewDrafts",
});

export async function sanityFetch<QueryResponse>({
  query,
  params = {},
  preview = false,
}: {
  query: string;
  params?: Record<string, string | number | boolean | null | string[] | number[] | boolean[]>;
  preview?: boolean;
}): Promise<QueryResponse | null> {
  if (!hasSanityProject) {
    return null;
  }

  return (preview ? previewClient : client).fetch<QueryResponse>(query, params);
}


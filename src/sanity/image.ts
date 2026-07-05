import imageUrlBuilder, { type SanityImageSource } from "@sanity/image-url";

import { hasSanityProject, sanityEnv } from "@/sanity/env";

const builder = hasSanityProject
  ? imageUrlBuilder({ projectId: sanityEnv.projectId, dataset: sanityEnv.dataset })
  : null;

export function urlForImage(source: SanityImageSource) {
  if (!builder) {
    return null;
  }

  return builder.image(source).auto("format").fit("max");
}
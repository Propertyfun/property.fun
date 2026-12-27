import type { Metadata, ResolvingMetadata } from "next";
import { site } from "@/config";

/** Search and sharing details for any page other than the home page. */
export async function pageMetadata(
  page: { name: string; description: string; path: string },
  parent: ResolvingMetadata,
): Promise<Metadata> {
  const title = `${page.name} | ${site.name}`;
  const url = `${site.url}${page.path}/`;
  const { description } = page;
  // Setting openGraph replaces the site's, so carry its share image over
  const { openGraph } = await parent;

  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      url,
      siteName: site.name,
      title,
      description,
      locale: "en_GB",
      images: openGraph?.images,
    },
    twitter: { card: "summary_large_image", title, description },
  };
}

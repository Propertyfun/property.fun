import type { MetadataRoute } from "next";
import { site } from "@/config";

export const dynamic = "force-static";

/** Add each new page here as it launches. */
export default function sitemap(): MetadataRoute.Sitemap {
  return ["", "terms/", "privacy/", "contact/"].map((path) => ({
    url: `${site.url}${path}`,
  }));
}

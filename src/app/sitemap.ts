import type { MetadataRoute } from "next";
import { site } from "@/config";

export const dynamic = "force-static";

/** Add each new page here as it launches. */
export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: site.url }];
}

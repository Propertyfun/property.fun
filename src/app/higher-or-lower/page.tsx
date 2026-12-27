import type { Metadata, ResolvingMetadata } from "next";
import { HigherOrLower } from "@/games/higher-or-lower/higher-or-lower";
import { pageMetadata } from "@/metadata";

export async function generateMetadata(
  _props: PageProps<"/higher-or-lower">,
  parent: ResolvingMetadata,
): Promise<Metadata> {
  const metadata = await pageMetadata(
    {
      name: "Higher or Lower",
      description:
        "Does the next home cost more or less? Test your knowledge of UK house prices.",
      path: "higher-or-lower",
    },
    parent,
  );
  // Hidden from search until launch. When it's ready, remove `robots` and add
  // the page to sitemap.ts.
  return { ...metadata, robots: { index: false } };
}

export default function Page() {
  return <HigherOrLower />;
}

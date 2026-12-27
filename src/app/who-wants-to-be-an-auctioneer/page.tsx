import type { Metadata, ResolvingMetadata } from "next";
import { Auctioneer } from "@/games/auctioneer/auctioneer";
import { pageMetadata } from "@/metadata";

export async function generateMetadata(
  _props: PageProps<"/who-wants-to-be-an-auctioneer">,
  parent: ResolvingMetadata,
): Promise<Metadata> {
  const metadata = await pageMetadata(
    {
      name: "Who Wants to Be an Auctioneer?",
      description:
        "Fifteen auction questions, three lifelines and a pretend million. Do you know your lots?",
      path: "who-wants-to-be-an-auctioneer",
    },
    parent,
  );
  // Hidden from search until launch. When it's ready, remove `robots` and add
  // the page to sitemap.ts.
  return { ...metadata, robots: { index: false } };
}

export default function Page() {
  return <Auctioneer />;
}

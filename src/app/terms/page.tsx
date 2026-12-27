import type { Metadata, ResolvingMetadata } from "next";
import Link from "next/link";
import { DataCredit } from "@/components/data-credit";
import { TextPage } from "@/components/text-page";
import { site } from "@/config";
import { pageMetadata } from "@/metadata";

export function generateMetadata(
  _props: PageProps<"/terms">,
  parent: ResolvingMetadata,
): Promise<Metadata> {
  return pageMetadata(
    {
      name: "Terms",
      description: `The terms for using ${site.name} and its games.`,
      path: "terms",
    },
    parent,
  );
}

export default function Terms() {
  return (
    <TextPage title="Terms" updated="27 December 2026">
      <p>
        These terms apply when you use {site.name} and its games. By using the
        site, you agree to them. If you don’t agree, please don’t use it.
      </p>

      <h2>Who we are</h2>
      <p>
        {site.name} is run by {site.owner}, who is “we” and “us” in these terms.
        You can reach us at <a href={`mailto:${site.email}`}>{site.email}</a>.
      </p>

      <h2>Playing the games</h2>
      <p>
        The games are free and just for fun. There’s nothing to buy, no betting
        and no prizes.
      </p>
      <p>
        {site.name} is intended for people aged 13 and over. If you’re under 13,
        please don’t use the site.
      </p>
      <p>Please don’t:</p>
      <ul>
        <li>break the law or harm other people through the site</li>
        <li>disrupt the site or get around its security</li>
        <li>
          use bots, scripts or other automated tools to interfere with the
          games, or to collect data from the site without our permission
        </li>
        <li>
          try to access systems or information you aren’t authorised to access
        </li>
      </ul>

      <h2>House prices are not advice</h2>
      <p>
        Prices in the games are rounded averages for an area. They may be out of
        date or contain mistakes, and they don’t tell you what any one home is
        worth. Don’t rely on them to buy, sell, rent, value or borrow against a
        property. Speak to a qualified professional instead.
      </p>

      <h2>Quiz answers are not advice</h2>
      <p>
        Quiz questions simplify the law and industry practice, and may be out of
        date or contain mistakes. Don’t rely on them when buying, selling or
        running an auction. Any money shown in a quiz is pretend.
      </p>

      <h2>Who owns what</h2>
      <p>
        The code for {site.name} is open source. You can copy, change and share
        it under the terms in our{" "}
        <a
          href={`${site.source}/blob/main/LICENSING.md`}
          target="_blank"
          rel="noopener"
        >
          licensing guide
        </a>
        . If those terms and this page disagree about the code, the open source
        licence applies.
      </p>
      <p>
        The {site.name} name and logo aren’t open source. Unless we’ve given you
        permission, you must not use them for your own site, game or product.
        You’re welcome to share links and screenshots.
      </p>
      <p>
        House prices come from the UK House Price Index, which anyone can reuse
        under its own licence. <DataCredit /> {site.name} is not affiliated with
        or endorsed by HM Land Registry.
      </p>

      <h2>Other websites</h2>
      <p>
        We link to some websites we don’t run, such as LinkedIn. We aren’t
        responsible for what’s on them.
      </p>

      <h2>If something goes wrong</h2>
      <p>
        We provide {site.name} for entertainment and make no promises that it
        will always be available, accurate or free of errors. We may change or
        remove any part of it, and saved scores may be lost.
      </p>
      <p>
        To the extent permitted by law, we aren’t liable for losses arising from
        your use of the site that were not reasonably foreseeable, or for
        indirect or business losses.
      </p>
      <p>
        Nothing in these terms excludes or limits liability where doing so would
        be unlawful, including liability for death or personal injury caused by
        negligence, and for fraud or fraudulent misrepresentation. Nothing in
        them affects your statutory rights as a consumer.
      </p>

      <h2>Changes to these terms</h2>
      <p>
        We may update these terms from time to time. The latest version will
        always be on this page, with the date of the most recent update shown at
        the top. Changes apply from the date they are published.
      </p>

      <h2>The law that applies</h2>
      <p>
        The law of England and Wales applies to these terms. If you live
        elsewhere in the UK, you can also bring a claim in your local courts.
      </p>

      <p>
        Our <Link href="/privacy">privacy page</Link> explains how we handle
        personal information.
      </p>
    </TextPage>
  );
}

import type { Metadata, ResolvingMetadata } from "next";
import { TextPage } from "@/components/text-page";
import { site } from "@/config";
import { pageMetadata } from "@/metadata";

export function generateMetadata(
  _props: PageProps<"/privacy">,
  parent: ResolvingMetadata,
): Promise<Metadata> {
  return pageMetadata(
    {
      name: "Privacy",
      description: `What information ${site.name} uses, and your rights over it.`,
      path: "privacy",
    },
    parent,
  );
}

export default function Privacy() {
  return (
    <TextPage title="Privacy" updated="27 December 2026">
      <p>
        We collect as little as we can. There are no accounts, no adverts, no
        analytics and no tracking cookies on {site.name}.
      </p>

      <h2>Who is responsible</h2>
      <p>
        {site.owner} runs {site.name} and is responsible for your personal
        information (the “data controller”). Contact us at{" "}
        <a href={`mailto:${site.email}`}>{site.email}</a>.
      </p>

      <h2>Your scores</h2>
      <p>
        Games save your best score in your own browser so it’s there next time.
        It’s never sent to us. You can delete it by clearing this site’s data in
        your browser settings.
      </p>

      <h2>When you visit</h2>
      <p>
        The site is hosted by GitHub. Like any web host, it receives your IP
        address and basic details about your browser, and it logs IP addresses
        for security. Our reason for using this (the “lawful basis”) is our
        legitimate interest in running a safe, working website.
      </p>
      <p>
        GitHub is based in the United States, so this information may be handled
        outside the UK. The{" "}
        <a
          href="https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement"
          target="_blank"
          rel="noopener"
        >
          GitHub privacy statement
        </a>{" "}
        explains how it’s protected.
      </p>

      <h2>When you email us</h2>
      <p>
        We receive your email address and whatever you tell us. We use it only
        to reply and deal with your message, which is our legitimate interest.
        Our email provider handles it for us. We keep it for as long as we need
        to deal with your message, then delete it.
      </p>

      <h2>Links to other sites</h2>
      <p>
        If you follow a link to another site, such as LinkedIn, its own privacy
        policy applies.
      </p>

      <h2>Your rights</h2>
      <p>Under UK data protection law, you can ask us to:</p>
      <ul>
        <li>give you a copy of the information we hold about you</li>
        <li>correct it or delete it</li>
        <li>limit how we use it, or stop using it</li>
      </ul>
      <p>
        Email <a href={`mailto:${site.email}`}>{site.email}</a> and we’ll reply
        within one month. It’s free. If you’re unhappy with how we’ve handled
        your information, you can complain to the{" "}
        <a
          href="https://ico.org.uk/make-a-complaint/"
          target="_blank"
          rel="noopener"
        >
          Information Commissioner’s Office
        </a>
        .
      </p>

      <h2>Changes</h2>
      <p>
        We’ll update this page before we start using information in a new way,
        for example if we add accounts. The date at the top shows when it last
        changed.
      </p>
    </TextPage>
  );
}

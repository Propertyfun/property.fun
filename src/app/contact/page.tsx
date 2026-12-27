import type { Metadata, ResolvingMetadata } from "next";
import { buttonClass } from "@/components/button";
import { LinkedInIcon } from "@/components/linkedin-icon";
import { TextPage } from "@/components/text-page";
import { site } from "@/config";
import { pageMetadata } from "@/metadata";

export function generateMetadata(
  _props: PageProps<"/contact">,
  parent: ResolvingMetadata,
): Promise<Metadata> {
  return pageMetadata(
    {
      name: "Contact",
      description: `Get in touch with ${site.name}.`,
      path: "contact",
    },
    parent,
  );
}

export default function Contact() {
  return (
    <TextPage title="Contact">
      <h2>Email us</h2>
      <p>
        Found a bug, have an idea for a game or want to work together? We’d love
        to hear from you.
      </p>
      <a href={`mailto:${site.email}`} className={buttonClass}>
        {site.email}
      </a>

      <h2>Follow along</h2>
      <p>We’ll share new games on LinkedIn as they launch.</p>
      <a
        href={site.linkedin}
        target="_blank"
        rel="noopener"
        className={buttonClass}
      >
        <LinkedInIcon className="size-[1.15em]" />
        Follow us on LinkedIn
      </a>
    </TextPage>
  );
}

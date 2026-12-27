import Image from "next/image";
import logo from "@/assets/logo.webp";
import { buttonClass } from "@/components/button";
import { FooterLinks } from "@/components/footer-links";
import { LinkedInIcon } from "@/components/linkedin-icon";
import { Scene } from "@/components/scene";
import { site } from "@/config";

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${site.url}#website`,
      name: site.name,
      url: site.url,
      description: site.description,
      publisher: { "@id": `${site.url}#organization` },
    },
    {
      "@type": "Organization",
      "@id": `${site.url}#organization`,
      name: site.name,
      url: site.url,
      logo: `${site.url}apple-icon.png`,
      sameAs: [site.linkedin],
    },
  ],
};

export default function Home() {
  return (
    <main className="relative flex min-h-svh flex-col items-center overflow-hidden px-5 pt-[2svh] pb-[max(3svh,env(safe-area-inset-bottom))] text-center">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
        }}
      />
      <div className="relative aspect-[1254/1045] mt-auto w-[min(100vw-16px,70svh,860px)] flex-none [@media(max-height:480px)]:w-[60svh]">
        <Scene />
        <h1>
          <Image
            src={logo}
            alt={site.name}
            preload
            className="relative block size-full origin-[50%_60%] animate-pop motion-reduce:animate-none"
          />
        </h1>
      </div>

      <div className="relative mt-[clamp(4px,1.4svh,16px)] flex flex-col items-center gap-[clamp(8px,2.2svh,22px)]">
        {/* An estate agent's board, in the red of the roof */}
        <p className="-rotate-2 rounded-[0.4em] border-[0.13em] border-navy bg-roof px-[0.7em] pt-[0.22em] pb-[0.28em] text-board leading-[1.1] font-bold">
          Coming soon
        </p>
        <p className="max-w-[32em] text-about leading-[1.4] font-medium text-balance">
          {site.description}
        </p>
        <a
          href={site.linkedin}
          target="_blank"
          rel="noopener"
          className={`${buttonClass} hover:-translate-y-0.5`}
        >
          <LinkedInIcon className="size-[1.15em]" />
          Follow us on LinkedIn
        </a>
      </div>
      <FooterLinks className="relative mt-auto pt-[1.5svh] text-sm font-medium" />
    </main>
  );
}

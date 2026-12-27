import Link from "next/link";
import { site } from "@/config";

const links = [
  { href: "/terms", label: "Terms" },
  { href: "/privacy", label: "Privacy" },
  { href: "/contact", label: "Contact" },
];

const linkClass =
  "underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white";

/** The licence needs the copyright notice and source link to stay visible. */
export function FooterLinks({ className = "" }: { className?: string }) {
  return (
    <nav aria-label="Site information" className={className}>
      <ul className="flex flex-wrap justify-center gap-x-[1.2em] gap-y-1">
        <li>© {site.name}</li>
        {links.map(({ href, label }) => (
          <li key={href}>
            <Link href={href} className={linkClass}>
              {label}
            </Link>
          </li>
        ))}
        <li>
          <a
            href={site.source}
            target="_blank"
            rel="noopener"
            className={linkClass}
          >
            GitHub
          </a>
        </li>
      </ul>
    </nav>
  );
}

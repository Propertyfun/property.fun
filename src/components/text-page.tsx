import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import logo from "@/assets/logo.webp";
import { site } from "@/config";
import { FooterLinks } from "./footer-links";

/** Layout for pages that are mostly text, such as the terms. */
export function TextPage({
  title,
  updated,
  children,
}: {
  title: string;
  updated?: string;
  children: ReactNode;
}) {
  return (
    <div className="mx-auto flex min-h-svh max-w-3xl flex-col px-4 pt-4 pb-6">
      <header>
        <Link
          href="/"
          className="inline-block rounded-lg focus-visible:outline-4 focus-visible:outline-white"
        >
          <Image
            src={logo}
            alt={`${site.name} home`}
            preload
            className="h-20 w-auto"
          />
        </Link>
      </header>
      <main className="flex-1 pt-6 pb-10">
        <h1 className="text-[2.5rem] leading-tight font-bold">{title}</h1>
        {updated && <p className="mt-1 font-medium">Last updated {updated}</p>}
        <div className="mt-6 space-y-4 rounded-3xl border-4 border-navy bg-white p-6 text-[1.0625rem] leading-relaxed text-navy sm:p-10 [&_h2]:mt-8 [&_h2]:text-[1.375rem] [&_h2]:leading-snug [&_h2]:font-bold [&_h2:first-child]:mt-0 [&_li]:mt-1.5 [&_p_a,&_li_a]:font-medium [&_p_a]:underline [&_li_a]:underline [&_ul]:list-disc [&_ul]:pl-6">
          {children}
        </div>
      </main>
      <FooterLinks className="font-medium" />
    </div>
  );
}

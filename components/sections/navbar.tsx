import Image from "next/image";
import type { Image as SanityImage } from "sanity";
import { urlFor } from "@/sanity/lib/image";

type NavLink = {
  label: string;
  href: string;
};

type NavbarProps = {
  logoText?: string;
  logo?: SanityImage;
  navLinks?: NavLink[];
  ctaLabel?: string;
};

export function Navbar({ logoText, logo, navLinks, ctaLabel }: NavbarProps) {
  const logoUrl = logo ? urlFor(logo).fit("max").width(520).url() : null;

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/60 bg-white/80 backdrop-blur-xl">
      <div className="container-shell flex items-center justify-between gap-5 py-3">
        <a href="#home" className="flex items-center">
          {logoUrl ? (
            <Image
              src={logoUrl}
              alt={logoText ?? "Xpocareers"}
              width={260}
              height={74}
              className="h-auto w-[150px] sm:w-[180px]"
              priority
            />
          ) : (
            <span className="text-lg font-semibold tracking-tight text-midnight">
              {logoText ?? "Xpocareers"}
            </span>
          )}
        </a>
        <nav className="hidden items-center gap-5 text-sm font-medium text-slate-600 lg:flex">
          {navLinks?.length ? (
            navLinks.map((link) => (
              <a key={link.href} href={link.href} className="transition hover:text-sapphire">
                {link.label}
              </a>
            ))
          ) : (
            <span>No navigation links available.</span>
          )}
        </nav>
        <a
          href="#contact"
          className="rounded-full bg-midnight px-4 py-2.5 text-sm font-semibold text-white shadow-glow transition hover:bg-sapphire"
        >
          {ctaLabel ?? "Book Session"}
        </a>
      </div>
    </header>
  );
}

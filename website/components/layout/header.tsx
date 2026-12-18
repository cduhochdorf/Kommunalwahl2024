/**
 * Site header with the brand logo, search field, primary navigation and a mobile menu.
 *
 * @module
 */
"use client";

import { SITE } from "@/lib/site-config";
import { Menu, X } from "lucide-react";
import Link from "next/link";
import { useState, type ReactElement } from "react";
import SiteSearch from "../search/site-search";
import ThemeToggle from "../theme/theme-toggle";
import BrandLogo from "./brand-logo";

/** Primary navigation links shown in the header (desktop and mobile menu). */
const navLinks = [
  { href: "/", label: "Startseite" },
  { href: "/kandidaten", label: "Kandidaten" },
  { href: "/#programm", label: "Wahlprogramm" },
];

/**
 * Sticky site header with the brand, search field, primary navigation and theme toggle;
 * collapses into a toggleable mobile menu on small screens.
 */
export default function Header(): ReactElement {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b-2 border-accent bg-white/80 backdrop-blur dark:bg-brand-900/80">
      <div className="container-page flex h-20 items-center justify-between">
        <Link href="/" aria-label={`${SITE.shortName} Startseite`}>
          <BrandLogo />
        </Link>

        <nav className="hidden items-center gap-6 md:flex">
          <SiteSearch className="w-40 lg:w-56" />
          {navLinks.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="link-text text-sm text-neutral-600 hover:text-neutral-900 dark:text-neutral-300 dark:hover:text-white"
            >
              {l.label}
            </Link>
          ))}
          <ThemeToggle />
        </nav>

        <div className="flex items-center gap-1 md:hidden">
          <ThemeToggle />
          <button
            onClick={() => setOpen(!open)}
            aria-label="Menü"
            aria-expanded={open}
            className="rounded-md p-2 text-neutral-700 dark:text-neutral-300"
          >
            {open ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {open && (
        <div className="border-t border-neutral-200 dark:border-brand-700 md:hidden">
          <div className="container-page flex flex-col gap-3 py-4">
            <SiteSearch onNavigate={() => setOpen(false)} />
            {navLinks.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="link-text py-1 text-neutral-700 hover:text-neutral-900 dark:text-neutral-300 dark:hover:text-white"
              >
                {l.label}
              </Link>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}

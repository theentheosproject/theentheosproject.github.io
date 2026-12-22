"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { questionsText } from "@/data/questions";
import { site } from "@/data/site";

const rooms = [
  { href: "/", label: site.nav.front },
  { href: questionsText.path, label: questionsText.label },
  { href: site.bgd.path, label: site.nav.bgd },
];

/** The rooms of this site, and who set it up: said before anything else on the page but 988. */
export default function SiteHeader() {
  const here = usePathname().replace(/\/?$/, "/");
  const { before, name, href, after } = site.friend;
  return (
    <header className="frame site-header">
      <div className="site-header-row">
        <Link href="/" className="site-name">
          {site.organisation} <span>on GitHub</span>
        </Link>
        <nav aria-label={site.nav.label}>
          <ul>
            {rooms.map((r) => (
              <li key={r.href}>
                <Link href={r.href} aria-current={here === r.href ? "page" : undefined}>
                  {r.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
      <p className="friend">
        {before}
        <a href={href} className="text-link">
          {name}
        </a>
        {after}
      </p>
    </header>
  );
}

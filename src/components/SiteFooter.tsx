import Link from "next/link";
import GiveWindow from "@/components/GiveWindow";
import { site } from "@/data/site";

export default function SiteFooter() {
  const { notAdvice, readOn, links } = site.foot;
  return (
    <footer className="frame site-footer">
      <p>
        {notAdvice} {readOn} <time dateTime="2026-12-22">{site.read}</time>.
      </p>
      <ul>
        <li>
          <GiveWindow />
        </li>
        {links.map((link) => (
          <li key={link.href}>
            <Link href={link.href} className="text-link">
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </footer>
  );
}

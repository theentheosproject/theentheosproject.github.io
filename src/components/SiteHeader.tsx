import Link from "next/link";
import { site } from "@/data/site";

/** Who set the page up, said before anything else on it but 988. */
export default function SiteHeader() {
  const { before, name, href, after } = site.friend;
  return (
    <header className="frame site-header">
      <Link href="/" className="site-name">
        {site.organisation} <span>on GitHub</span>
      </Link>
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

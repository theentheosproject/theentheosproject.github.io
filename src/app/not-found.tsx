import type { Metadata } from "next";
import Link from "next/link";
import { questionsText } from "@/data/questions";
import { site } from "@/data/site";

export const metadata: Metadata = { title: site.notFound.title };

/* A wrong address. The door back is the largest thing on it, and the 988 line is still the first. */
export default function NotFound() {
  const { title, line, door, others } = site.notFound;
  return (
    <div className="frame front">
      <div className="threshold">
        <div className="threshold-words">
          <h1>{title}</h1>
          <p className="lead">{line}</p>
          <p className="lost-others">{others}</p>
          <ul className="lost-doors">
            <li>
              <a href={site.front.door.href} className="text-link">
                {site.front.door.address}
              </a>
            </li>
            <li>
              <Link href={questionsText.path} className="text-link">
                {questionsText.label}
              </Link>
            </li>
            <li>
              <Link href={site.bgd.path} className="text-link">
                {site.bgd.label}
              </Link>
            </li>
          </ul>
        </div>
        <Link href="/" className="great-door">
          <span className="great-door-light" aria-hidden="true">
            <span className="great-door-leaf" />
          </span>
          <span className="great-door-words">
            <span className="great-door-label">{door.label}</span>
            <span className="great-door-address">{door.note}</span>
          </span>
        </Link>
      </div>
    </div>
  );
}

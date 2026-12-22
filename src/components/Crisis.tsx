import { site } from "@/data/site";

/** The first line of every page: 988, and the way to his own page. It never moves. */
export default function Crisis() {
  const { line, call, text, page } = site.crisis;
  return (
    <aside aria-label={line} className="crisis">
      <p className="frame crisis-row">
        <strong>{line}</strong>
        <span className="crisis-links">
          <a href="tel:988">{call}</a>
          <a href="sms:988">{text}</a>
          <a href={page.href}>{page.label}</a>
        </span>
      </p>
    </aside>
  );
}

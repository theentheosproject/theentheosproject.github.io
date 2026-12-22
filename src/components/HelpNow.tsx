import { useEffect, useRef } from "react";
import { helper } from "@/data/helper";
import { site } from "@/data/site";

/** The companion's first answer to anyone who sounds as if they are in trouble. It comes above everything else in it. */
export default function HelpNow({ take }: { take: boolean }) {
  const here = useRef<HTMLDivElement>(null);
  // `take`: the button that was pressed is gone, so the keyboard comes here. While someone types it stays in the box.
  useEffect(() => {
    if (take) here.current?.focus({ preventScroll: true });
  }, [take]);
  const { line, call, text, page } = site.crisis;
  return (
    <div ref={here} className="help-now" role="alert" tabIndex={-1}>
      <p className="help-now-line">{line}</p>
      <p className="help-now-links">
        <a href="tel:988">{call}</a>
        <a href="sms:988">{text}</a>
      </p>
      <p>
        <a href={page.href}>{page.label}</a>
      </p>
      <p>{helper.crisis.danger}</p>
      <p className="help-now-small">{helper.crisis.notHere}</p>
    </div>
  );
}

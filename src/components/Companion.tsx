"use client";

import Link from "next/link";
import { useEffect, useId, useRef, useState, useSyncExternalStore, type KeyboardEvent } from "react";
import CompanionDoor from "@/components/CompanionDoor";
import HelpNow from "@/components/HelpNow";
import { helper, type FixedReply } from "@/data/helper";
import { inTrouble } from "@/lib/guard";
import type { Found } from "@/lib/records";
import { lookUp, search, warmUp } from "@/lib/search";

/* ---- the one thing remembered, in this browser only: is the companion open, or minimized? Not kept, and not read, for a
   visitor who has asked this site not to remember (the cookie at the foot of the page), or whose browser asks it. */
type State = "new" | "open" | "minimized";
const KEY = "theentheosproject-companion";
const ANSWER = "theentheosproject-remember";
const mayKeep = () =>
  (navigator as Navigator & { globalPrivacyControl?: boolean }).globalPrivacyControl !== true && window.localStorage.getItem(ANSWER) !== "no";
let now: State | null = null;
const listeners = new Set<() => void>();
function read(): State {
  if (now) return now;
  try {
    const kept = mayKeep() ? window.localStorage.getItem(KEY) : null;
    now = kept === "open" || kept === "minimized" ? kept : "new";
  } catch {
    now = "new";
  }
  return now;
}
function keep(state: State) {
  now = state;
  try {
    if (mayKeep()) window.localStorage.setItem(KEY, state);
  } catch {
    /* storage is blocked: the choice lasts until the page is closed */
  }
  listeners.forEach((tell) => tell());
}
const listen = (tell: () => void) => {
  listeners.add(tell);
  return () => void listeners.delete(tell);
};

const MOST = 6;

function Go({ href, children }: { href: string; children: React.ReactNode }) {
  return href.startsWith("/") ? <Link href={href}>{children}</Link> : <a href={href}>{children}</a>;
}

/**
 * A small doorway that lives in the corner of every page. It opens into a panel (a sheet from the bottom on a phone),
 * and can be minimized again. No model, no request to any other site: see src/data/helper.ts for what it may say.
 */
export default function Companion() {
  const state = useSyncExternalStore<State | null>(listen, read, () => null);
  const [text, setText] = useState("");
  const [found, setFound] = useState<Found[]>([]);
  const [reply, setReply] = useState<FixedReply | null>(null);
  const [struggling, setStruggling] = useState(false);
  const [said, setSaid] = useState("");
  const box = useRef<HTMLInputElement>(null);
  const door = useRef<HTMLButtonElement>(null);
  const answer = useRef<HTMLDivElement>(null);
  const results = useRef<HTMLUListElement>(null);
  const turn = useRef(0);
  /** Move the keyboard only when the person opened or closed it, never when a page loads. */
  const move = useRef(false);
  const id = useId();

  const open = state === "open";
  const trouble = struggling || inTrouble(text);

  useEffect(() => {
    if (!move.current) return;
    move.current = false;
    if (open) box.current?.focus({ preventScroll: true });
    else door.current?.focus({ preventScroll: true });
  }, [open]);

  useEffect(() => {
    if (reply) answer.current?.focus({ preventScroll: true });
  }, [reply]);

  // Before the script runs there is nothing to press, so nothing is drawn.
  if (state === null) return null;

  function set(next: State) {
    move.current = true;
    keep(next);
  }

  async function type(value: string) {
    setText(value);
    setReply(null);
    setStruggling(false);
    const mine = ++turn.current;
    if (inTrouble(value) || !value.trim()) {
      setFound([]);
      setSaid("");
      return;
    }
    setFound(lookUp(value));
    const list = await search(value);
    if (mine !== turn.current) return;
    setFound(list);
    const n = Math.min(list.length, MOST);
    setSaid(n === 0 ? helper.said.none : n === 1 ? helper.said.one : helper.said.found.replace("{n}", String(n)));
  }

  function startAgain() {
    void type("");
    box.current?.focus();
  }

  const links = () => [...(results.current?.querySelectorAll<HTMLAnchorElement>("a") ?? [])];
  function onKeyDown(e: KeyboardEvent<HTMLElement>) {
    if (e.nativeEvent.isComposing) return;
    if (e.key === "Escape") {
      e.preventDefault();
      if (text || reply || struggling) startAgain();
      else set("minimized");
      return;
    }
    const at = links().indexOf(document.activeElement as HTMLAnchorElement);
    const inBox = document.activeElement === box.current;
    if (e.key === "ArrowDown" && (inBox || at >= 0)) {
      e.preventDefault();
      links()[at + 1]?.focus();
    } else if (e.key === "ArrowUp" && at >= 0) {
      e.preventDefault();
      if (at === 0) box.current?.focus();
      else links()[at - 1].focus();
    } else if (e.key === "Enter" && inBox) {
      e.preventDefault();
      links()[0]?.focus();
    }
  }

  if (!open)
    return (
      <div className="companion-rest">
        {state === "new" ? (
          <span className="companion-tag" aria-hidden="true">
            <strong>{helper.title}</strong> · {helper.tag}
          </span>
        ) : null}
        <button ref={door} type="button" className="companion-button" aria-label={helper.open} aria-expanded="false" onClick={() => set("open")}>
          <CompanionDoor mood="resting" />
        </button>
      </div>
    );

  const typed = text.trim() !== "";
  const shown = found.slice(0, MOST);
  return (
    <section className="companion" aria-label={`${helper.title}, ${helper.tag}`} onKeyDown={onKeyDown}>
      {trouble ? <HelpNow take={struggling} /> : null}
      <header className="companion-top">
        <CompanionDoor mood={trouble ? "still" : shown.length || reply ? "found" : "open"} />
        <p className="companion-name">
          <strong>{helper.title}</strong>
          <span>{helper.tag}</span>
        </p>
        <button type="button" className="companion-min" onClick={() => set("minimized")}>
          <span aria-hidden="true" className="companion-min-line" />
          {helper.minimise}
        </button>
      </header>

      <div className="companion-body">
        <div className="companion-ask">
          <label htmlFor={`${id}-box`}>{helper.label}</label>
          <div className="companion-field">
            <input
              id={`${id}-box`}
              ref={box}
              type="text"
              autoComplete="off"
              enterKeyHint="search"
              maxLength={300}
              placeholder={helper.placeholder}
              aria-describedby={`${id}-private`}
              value={text}
              onFocus={() => void warmUp()}
              onChange={(e) => void type(e.target.value)}
            />
            {typed ? (
              <button type="button" onClick={startAgain}>
                {helper.clear}
              </button>
            ) : null}
          </div>
        </div>
        <p className="sr-only" role="status">
          {said}
        </p>

        {trouble ? null : typed ? (
          shown.length ? (
            <ul ref={results} className="companion-found">
              {shown.map((r) => (
                <li key={r.id}>
                  <Go href={r.url}>
                    <span className="companion-found-title">{r.title}</span>
                    <span className="companion-found-text">{r.text}</span>
                    <span className="companion-found-where">{r.his ? helper.his : helper.here}</span>
                  </Go>
                </li>
              ))}
            </ul>
          ) : (
            <p className="companion-say">
              {helper.nothing} <Go href={helper.nothingLink.href}>{helper.nothingLink.label}</Go>
            </p>
          )
        ) : reply ? (
          <div ref={answer} tabIndex={-1} className="companion-reply">
            <p className="companion-asked">{reply.ask}</p>
            <p>{reply.say}</p>
            <ul>
              {reply.links.map((l) => (
                <li key={l.href}>
                  <Go href={l.href}>{l.label}</Go>
                </li>
              ))}
            </ul>
            <button type="button" className="companion-chip" onClick={startAgain}>
              {helper.back}
            </button>
          </div>
        ) : (
          <div className="companion-start">
            <p id={`${id}-or`}>{helper.or}</p>
            <ul aria-labelledby={`${id}-or`}>
              {helper.replies.map((r) => (
                <li key={r.ask}>
                  <button type="button" className="companion-chip" onClick={() => setReply(r)}>
                    {r.ask}
                  </button>
                </li>
              ))}
              <li>
                <button type="button" className="companion-chip" onClick={() => setStruggling(true)}>
                  {helper.struggling}
                </button>
              </li>
            </ul>
          </div>
        )}
      </div>

      <footer className="companion-foot">
        <p>{helper.what}</p>
        <p id={`${id}-private`}>{helper.privacy}</p>
      </footer>
    </section>
  );
}

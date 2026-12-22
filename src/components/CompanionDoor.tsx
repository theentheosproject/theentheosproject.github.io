/**
 * The companion's picture: this home's own doorway, a little open, and one small light that waits in it. Drawn for this
 * home in harbor. It is not a face, not a likeness of anyone, and not his mark.
 */
export default function CompanionDoor({ mood }: { mood: "resting" | "open" | "found" | "still" }) {
  return (
    <svg viewBox="10 7 44 50" className="companion-door" data-mood={mood} aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="companion-way" x1="0" y1="1" x2="0" y2="0">
          <stop offset="0" className="companion-way-foot" />
          <stop offset="1" className="companion-way-top" />
        </linearGradient>
        <radialGradient id="companion-glow">
          <stop offset="0" stopColor="white" stopOpacity=".95" />
          <stop offset=".35" className="companion-glow-mid" />
          <stop offset="1" className="companion-glow-end" />
        </radialGradient>
      </defs>
      <path className="companion-spill" d="M22 50H42L52 60H12z" />
      <path className="companion-way" d="M21 50V22a11 11 0 0 1 22 0v28z" fill="url(#companion-way)" />
      <g className="companion-leaf">
        <path d="M21 50V22a11 11 0 0 1 22 0v28z" />
        <circle cx="38.5" cy="35" r="1.4" className="companion-knob" />
      </g>
      <path className="companion-frame" d="M21 50V22a11 11 0 0 1 22 0v28" />
      <path className="companion-frame" d="M12 50H52" />
      <g className="companion-light">
        <circle cx="35" cy="33" r="11" fill="url(#companion-glow)" />
        <circle cx="35" cy="33" r="3" className="companion-spark" />
      </g>
    </svg>
  );
}

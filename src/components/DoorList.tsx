import type { Door } from "@/data/site";

/** Links to his own pages. Every one leaves this site for his. */
export default function DoorList({ doors }: { doors: Door[] }) {
  return (
    <ul className="doors">
      {doors.map((door) => (
        <li key={door.href}>
          <a href={door.href} className="door-row">
            <span className="door-label">{door.label}</span>
            <span className="door-note">{door.note}</span>
          </a>
        </li>
      ))}
    </ul>
  );
}

import Link from "next/link";
import DoorList from "@/components/DoorList";
import HisWords from "@/components/HisWords";
import { questionsText } from "@/data/questions";
import { site } from "@/data/site";

/* The front page: his name for it, his words, one large door to his site, and a few smaller ones. */
export default function HomePage() {
  const { front, doors, bgd } = site;
  return (
    <div className="frame front">
      <div className="threshold">
        <div className="threshold-words">
          <h1>{front.title}</h1>
          <p className="lead">{front.lead}</p>
          <HisWords words={[front.quote]} from={front.quoteFrom} />
        </div>
        <a href={front.door.href} className="great-door">
          <span className="great-door-light" aria-hidden="true">
            <span className="great-door-leaf" />
          </span>
          <span className="great-door-words">
            <span className="great-door-label">{front.door.label}</span>
            <span className="great-door-address">{front.door.address}</span>
          </span>
        </a>
      </div>
      <section aria-labelledby="rooms">
        <h2 id="rooms">{front.roomsTitle}</h2>
        <DoorList doors={doors} />
        <p className="aside-link">
          <Link href={bgd.path} className="text-link">
            {bgd.label}
          </Link>
          <Link href={questionsText.path} className="text-link">
            {questionsText.label}
          </Link>
        </p>
      </section>
    </div>
  );
}

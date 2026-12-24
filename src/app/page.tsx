import Link from "next/link";
import DoorList from "@/components/DoorList";
import HisWords from "@/components/HisWords";
import { questionsText } from "@/data/questions";
import { site } from "@/data/site";

/* The front page: his name for it, his words, one large door to his site, and a few smaller ones. */
export default function HomePage() {
  const { front, doors, bgd, video } = site;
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
      <section aria-labelledby="video" className="video">
        <h2 id="video">{video.sectionTitle}</h2>
        <div className="video-row">
          <a href={video.href} className="video-link">
            <span className="video-still">
              {/* eslint-disable-next-line @next/next/no-img-element -- a static export: no image server */}
              <img src={video.still.src} alt="" width={video.still.width} height={video.still.height} loading="lazy" />
              <span className="video-play" aria-hidden="true" />
            </span>
            <span className="video-title">{video.title}</span>
            <span className="video-open">{video.open}</span>
          </a>
          <p className="video-note">
            {video.channel} {video.off}
          </p>
        </div>
      </section>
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

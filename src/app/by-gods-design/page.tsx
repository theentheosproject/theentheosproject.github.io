import type { Metadata } from "next";
import Link from "next/link";
import DoorList from "@/components/DoorList";
import HisWords from "@/components/HisWords";
import { site } from "@/data/site";

export const metadata: Metadata = { title: site.bgd.title, description: site.bgd.lead };

/* A page of pointers: where he writes about BGD, on his own site. */
export default function BgdPage() {
  const { bgd } = site;
  return (
    <div className="frame inner">
      <h1>{bgd.title}</h1>
      <p className="lead">{bgd.lead}</p>
      <HisWords words={[bgd.umbrella, bgd.half]} from={bgd.quoteFrom} />
      <DoorList doors={bgd.doors} />
      <p className="aside-link">
        <Link href="/" className="text-link">
          {bgd.back}
        </Link>
      </p>
    </div>
  );
}

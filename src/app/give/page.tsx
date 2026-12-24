import type { Metadata } from "next";
import GiveWays from "@/components/GiveWays";
import { give } from "@/data/give";

export const metadata: Metadata = { title: give.title, description: give.kept };

/* The same words the window at the foot of every page shows, on a page of their own. Nothing here takes anything. */
export default function GivePage() {
  return (
    <div className="frame inner">
      <h1>{give.title}</h1>
      <div className="give-page">
        <GiveWays heading="h2" />
      </div>
    </div>
  );
}

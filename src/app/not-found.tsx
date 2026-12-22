import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/data/site";

export const metadata: Metadata = { title: site.notFound.title };

export default function NotFound() {
  return (
    <div className="frame inner">
      <h1>{site.notFound.title}</h1>
      <p className="lead">{site.notFound.line}</p>
      <p className="aside-link">
        <Link href="/" className="text-link">
          {site.notFound.back}
        </Link>
      </p>
    </div>
  );
}

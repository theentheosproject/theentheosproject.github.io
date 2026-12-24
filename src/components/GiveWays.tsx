import { give } from "@/data/give";

/**
 * What the Give page and the Give window both show: the ways in src/data/give.ts and nothing else, or its kept words
 * while there are none. `heading` is the level that fits under the title above it.
 */
export default function GiveWays({ heading: Heading }: { heading: "h2" | "h3" }) {
  return (
    <>
      {give.ways.length === 0 ? (
        <div className="give-kept">
          <p>{give.kept}</p>
          <p className="give-small">
            {give.readOn} {give.read}.
          </p>
        </div>
      ) : (
        <>
          <p>{give.lead}</p>
          <ul className="give-ways">
            {give.ways.map((way) => (
              <li key={way.href}>
                <Heading>{way.name}</Heading>
                <p className="give-small">
                  {way.where} Read {way.read}.
                </p>
                <a href={way.href} className="text-link">
                  {way.open}
                </a>
              </li>
            ))}
          </ul>
        </>
      )}
      <p>{give.funding}</p>
      <p className="give-foot">{give.foot}</p>
    </>
  );
}

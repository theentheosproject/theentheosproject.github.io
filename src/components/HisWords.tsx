interface HisWordsProps {
  words: string[];
  from: { label: string; href: string };
}

/** His own words, exactly, with the page they come from. The only serif on the site: when the type changes, he is speaking. */
export default function HisWords({ words, from }: HisWordsProps) {
  return (
    <figure className="his-words">
      <blockquote cite={from.href}>
        {words.map((line) => (
          <p key={line}>“{line}”</p>
        ))}
      </blockquote>
      <figcaption>
        His words, from{" "}
        <a href={from.href} className="text-link">
          {from.label}
        </a>
      </figcaption>
    </figure>
  );
}

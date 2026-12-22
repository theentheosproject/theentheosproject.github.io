import type { Metadata } from "next";
import Link from "next/link";
import { questions, questionsText } from "@/data/questions";

export const metadata: Metadata = { title: questionsText.title, description: questionsText.lead };

/* Short answers. Where a question is about his work, the answer is his page, or a few of his own words. */
export default function QuestionsPage() {
  return (
    <div className="frame inner">
      <h1>{questionsText.title}</h1>
      <p className="lead">{questionsText.lead}</p>
      {questions.map((group) => (
        <section key={group.id} id={group.id} aria-labelledby={`${group.id}-title`} className="questions">
          <h2 id={`${group.id}-title`}>{group.title}</h2>
          <dl>
            {group.items.map((q) => (
              <div key={q.id} id={q.id} className="question">
                <dt>{q.ask}</dt>
                <dd>
                  <p>{q.say}</p>
                  {q.quote ? (
                    <figure>
                      <blockquote cite={q.quote.href}>“{q.quote.words}”</blockquote>
                      <figcaption>
                        {questionsText.from}{" "}
                        <a href={q.quote.href} className="text-link">
                          {q.quote.label}
                        </a>
                      </figcaption>
                    </figure>
                  ) : null}
                  {q.links?.map((l) => (
                    <p key={l.href}>
                      {l.href.startsWith("/") ? (
                        <Link href={l.href} className="text-link">
                          {l.label}
                        </Link>
                      ) : (
                        <a href={l.href} className="text-link">
                          {l.label}
                        </a>
                      )}
                    </p>
                  ))}
                </dd>
              </div>
            ))}
          </dl>
        </section>
      ))}
    </div>
  );
}

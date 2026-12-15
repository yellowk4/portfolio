import type { Metadata } from 'next';
import Link from 'next/link';
import Reveal from '@/components/Reveal';
import { getNotes } from '@/lib/content';

export const metadata: Metadata = {
  title: 'Notes',
  description: '실무와 실생활에서 얻은 지식·아이디어 기록',
};

export default function Notes() {
  const notes = getNotes();

  return (
    <div>
      <Reveal>
        <h1 className="text-2xl font-bold tracking-tight">Notes</h1>
        <p className="mt-3 text-sm leading-6 text-ink-muted">
          실무와 실생활에서 얻은 지식과 아이디어를 기록합니다.
        </p>
      </Reveal>
      <Reveal delay={80}>
        <ul className="mt-8 divide-y divide-line border-y border-line">
          {notes.map((note) => (
            <li key={note.slug}>
              <Link href={`/notes/${note.slug}`} className="group block py-5">
                <article>
                  <div className="flex items-baseline justify-between gap-4">
                    <h2 className="text-[0.9375rem] font-semibold tracking-tight transition-colors group-hover:text-accent">
                      {note.title}
                    </h2>
                    <time
                      dateTime={note.date}
                      className="shrink-0 text-xs text-ink-faint"
                    >
                      {note.date}
                    </time>
                  </div>
                  {note.summary && (
                    <p className="mt-1.5 line-clamp-2 text-sm leading-6 text-ink-muted">
                      {note.summary}
                    </p>
                  )}
                  {note.tags.length > 0 && (
                    <ul className="mt-2.5 flex flex-wrap gap-1.5" aria-label="태그">
                      {note.tags.map((tag) => (
                        <li
                          key={tag}
                          className="rounded-md border border-line px-2 py-0.5 text-xs text-ink-muted"
                        >
                          {tag}
                        </li>
                      ))}
                    </ul>
                  )}
                </article>
              </Link>
            </li>
          ))}
        </ul>
      </Reveal>
    </div>
  );
}

import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import Markdown from '@/components/Markdown';
import { getNote, getNotes } from '@/lib/content';

type Props = { params: Promise<{ slug: string }> };

// 빌드 시점에 md 파일 목록으로 상세 페이지를 전부 미리 생성한다
export function generateStaticParams() {
  return getNotes().map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const note = getNote(slug);
  if (!note) return {};
  return { title: note.title, description: note.summary };
}

export default async function NoteDetail({ params }: Props) {
  const { slug } = await params;
  const note = getNote(slug);
  if (!note) notFound();

  return (
    <article>
      <header className="border-b border-line pb-8">
        <Link
          href="/notes"
          className="text-sm text-ink-muted transition-colors hover:text-ink"
        >
          ← Notes
        </Link>
        <h1 className="mt-4 text-2xl font-bold leading-snug tracking-tight">
          {note.title}
        </h1>
        <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-ink-faint">
          <time dateTime={note.date}>{note.date}</time>
          {note.tags.length > 0 && (
            <ul className="flex flex-wrap gap-1.5" aria-label="태그">
              {note.tags.map((tag) => (
                <li
                  key={tag}
                  className="rounded-md border border-line px-2 py-0.5 text-ink-muted"
                >
                  {tag}
                </li>
              ))}
            </ul>
          )}
        </div>
      </header>
      <div className="pt-8">
        <Markdown>{note.body}</Markdown>
      </div>
    </article>
  );
}

import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import DayChecklist from '@/components/DayChecklist';
import { getStudyWeek, getStudyWeeks } from '@/lib/content';

type Props = { params: Promise<{ slug: string }> };

// 빌드 시점에 md 파일 목록으로 주차 페이지를 전부 미리 생성한다
export function generateStaticParams() {
  return getStudyWeeks().map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const week = getStudyWeek(slug);
  if (!week) return {};
  return { title: week.title, description: week.summary };
}

export default async function StudyWeekPage({ params }: Props) {
  const { slug } = await params;
  const week = getStudyWeek(slug);
  if (!week) notFound();

  const weeks = getStudyWeeks();
  const index = weeks.findIndex((w) => w.slug === slug);
  const prev = index > 0 ? weeks[index - 1] : undefined;
  const next = index < weeks.length - 1 ? weeks[index + 1] : undefined;

  return (
    <article>
      <header className="border-b border-line pb-8">
        <Link href="/study" className="text-sm text-ink-muted transition-colors hover:text-ink">
          ← Study
        </Link>
        <h1 className="mt-4 text-2xl font-bold leading-snug tracking-tight">{week.title}</h1>
        <p className="mt-3 text-sm leading-6 text-ink-muted">{week.summary}</p>
      </header>

      <div className="pt-8">
        <DayChecklist slug={week.slug} days={week.days} />
      </div>

      <nav className="mt-10 flex items-center justify-between border-t border-line pt-6 text-sm" aria-label="주차 이동">
        {prev ? (
          <Link href={`/study/${prev.slug}`} className="text-ink-muted transition-colors hover:text-ink">
            ← {prev.title}
          </Link>
        ) : (
          <span />
        )}
        {next ? (
          <Link href={`/study/${next.slug}`} className="text-ink-muted transition-colors hover:text-ink">
            {next.title} →
          </Link>
        ) : (
          <span />
        )}
      </nav>
    </article>
  );
}

import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import DayCheck from '@/components/DayCheck';
import Markdown from '@/components/Markdown';
import { getStudyDayDetail, getStudyDayDetails } from '@/lib/content';

type Props = { params: Promise<{ day: string }> };

const KIND_LABELS = {
  daily: '예제',
  mini: '미니 프로젝트',
  review: '백지 복습',
} as const;

// 빌드 시점에 84일 문제 페이지를 전부 미리 생성한다
export function generateStaticParams() {
  return getStudyDayDetails().map(({ day }) => ({ day: String(day) }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { day } = await params;
  const detail = getStudyDayDetail(Number(day));
  if (!detail) return {};
  return { title: `Day ${detail.day} — ${detail.title}`, description: detail.pass };
}

export default async function StudyDayPage({ params }: Props) {
  const { day } = await params;
  const detail = getStudyDayDetail(Number(day));
  if (!detail) notFound();

  const all = getStudyDayDetails();
  const index = all.findIndex((d) => d.day === detail.day);
  const prev = index > 0 ? all[index - 1] : undefined;
  const next = index < all.length - 1 ? all[index + 1] : undefined;
  const weekSlug = `week-${String(detail.week).padStart(2, '0')}`;

  return (
    <article>
      <header className="border-b border-line pb-8">
        <Link
          href={`/study/${weekSlug}`}
          className="text-sm text-ink-muted transition-colors hover:text-ink"
        >
          ← {detail.week}주차 문제 목록
        </Link>
        <p className="mt-4 flex flex-wrap items-center gap-2 text-xs text-ink-faint">
          <span className="font-semibold text-ink-muted">Day {detail.day}</span>
          <span
            className={`rounded-md px-1.5 py-0.5 ${
              detail.kind === 'daily' ? 'border border-line' : 'bg-accent-soft text-accent'
            }`}
          >
            {KIND_LABELS[detail.kind]}
          </span>
        </p>
        <h1 className="mt-2 text-2xl font-bold leading-snug tracking-tight">{detail.title}</h1>
      </header>

      <div className="prose-body pt-8">
        <Markdown>{detail.body}</Markdown>
      </div>

      <div className="mt-8 rounded-xl bg-surface-raised p-4 sm:p-5">
        <p className="text-xs font-semibold uppercase tracking-wide text-ink-faint">통과 기준</p>
        <p className="mt-1.5 text-sm leading-6">{detail.pass}</p>
      </div>

      <div className="mt-4">
        <DayCheck weekSlug={weekSlug} day={detail.day} />
      </div>

      <nav
        className="mt-10 flex items-center justify-between gap-4 border-t border-line pt-6 text-sm"
        aria-label="문제 이동"
      >
        {prev ? (
          <Link
            href={`/study/day/${prev.day}`}
            className="min-w-0 text-ink-muted transition-colors hover:text-ink"
          >
            ← Day {prev.day}
          </Link>
        ) : (
          <span />
        )}
        {next ? (
          <Link
            href={`/study/day/${next.day}`}
            className="min-w-0 text-right text-ink-muted transition-colors hover:text-ink"
          >
            Day {next.day} →
          </Link>
        ) : (
          <span />
        )}
      </nav>
    </article>
  );
}

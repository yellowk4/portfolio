'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import type { StudyDay } from '@/lib/content';
import { readWeekRecord } from '@/components/StudyProgress';

/**
 * 홈의 "오늘의 과제" 바로가기.
 * 완료 체크는 이 브라우저(localStorage)에만 있어서 서버는 누가 어디까지
 * 풀었는지 모른다. 그래서 화면이 뜬 뒤에 주차별 기록을 읽어,
 * 아직 안 푼 가장 앞의 Day를 찾아 그 문제 페이지로 연결한다.
 * 기록이 없으면(처음 방문) Day 1이 오늘의 과제다.
 */

export type TodayTaskDay = Pick<StudyDay, 'day' | 'title' | 'kind'> & { week: number };

const KIND_LABELS: Record<StudyDay['kind'], string> = {
  daily: '예제',
  mini: '미니 프로젝트',
  review: '백지 복습',
};

export default function TodayTask({ days }: { days: TodayTaskDay[] }) {
  // null은 아직 localStorage를 읽기 전이라는 뜻. 이때는 완료 0건으로 그려서
  // 서버가 만든 HTML과 첫 화면이 어긋나지 않게 한다(hydration 불일치 방지).
  const [doneSet, setDoneSet] = useState<Set<number> | null>(null);

  useEffect(() => {
    const done = new Set<number>();
    for (const week of new Set(days.map((d) => d.week))) {
      const slug = `week-${String(week).padStart(2, '0')}`;
      for (const key of Object.keys(readWeekRecord(slug))) {
        done.add(Number(key));
      }
    }
    setDoneSet(done);
  }, [days]);

  const sorted = [...days].sort((a, b) => a.day - b.day);
  const done = doneSet ?? new Set<number>();
  const next = sorted.find((d) => !done.has(d.day));
  const doneCount = doneSet ? sorted.filter((d) => done.has(d.day)).length : 0;

  const baseClass =
    'group block rounded-xl bg-surface-raised px-5 py-4 transition-colors hover:bg-accent-soft/60';

  // 84일을 전부 체크한 상태: 다음 문제가 없으니 커리큘럼 전체로 연결한다
  if (!next) {
    return (
      <Link href="/study" className={baseClass}>
        <span className="text-xs font-semibold uppercase tracking-wide text-ink-faint">
          오늘의 과제
        </span>
        <span className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm">
          <span className="font-medium">84일 커리큘럼을 모두 완료했습니다</span>
          <span className="ml-auto font-medium text-accent transition-opacity group-hover:opacity-80">
            전체 보기 →
          </span>
        </span>
      </Link>
    );
  }

  return (
    <Link href={`/study/day/${next.day}`} className={baseClass}>
      <span className="flex items-baseline justify-between gap-4">
        <span className="text-xs font-semibold uppercase tracking-wide text-ink-faint">
          오늘의 과제
        </span>
        <span className="shrink-0 text-xs text-ink-faint">
          진행 {doneCount} / {sorted.length}
        </span>
      </span>
      <span className="mt-2 flex flex-wrap items-center gap-x-2 gap-y-1.5 text-sm">
        <span className="font-semibold text-ink-muted">Day {next.day}</span>
        <span
          className={`rounded-md px-1.5 py-0.5 text-xs ${
            next.kind === 'daily' ? 'border border-line text-ink-faint' : 'bg-accent-soft text-accent'
          }`}
        >
          {KIND_LABELS[next.kind]}
        </span>
        <span className="font-medium">{next.title}</span>
        <span className="ml-auto pl-2 font-medium text-accent transition-opacity group-hover:opacity-80">
          풀러 가기 →
        </span>
      </span>
    </Link>
  );
}

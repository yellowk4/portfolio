'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import type { StudyDay } from '@/lib/content';
import { readWeekRecord, type WeekRecord } from '@/components/StudyProgress';

/**
 * 주차 상세의 과제 체크리스트.
 * - 과제·통과 기준은 빌드 시점에 md에서 읽어 와 props로 받는다 (풀 때 AI·서버 호출 없음)
 * - 완료 체크와 한 줄 기록은 이 브라우저(localStorage)에만 저장된다
 * - 한 줄 기록은 커리큘럼의 "기록 3분" 단계: 막힌 지점과 배운 것을 남긴다
 */

const KIND_LABELS: Record<StudyDay['kind'], string> = {
  daily: '예제',
  mini: '미니 프로젝트',
  review: '백지 복습',
};

export default function DayChecklist({ slug, days }: { slug: string; days: StudyDay[] }) {
  const [record, setRecord] = useState<WeekRecord>({});
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    setRecord(readWeekRecord(slug));
    setLoaded(true);
  }, [slug]);

  function save(next: WeekRecord) {
    setRecord(next);
    try {
      localStorage.setItem(`study:${slug}`, JSON.stringify(next));
    } catch {
      // 시크릿 모드 등 저장이 막힌 환경이면 화면 상태로만 유지된다
    }
  }

  function toggle(day: number) {
    const key = String(day);
    const next = { ...record };
    if (next[key]) {
      delete next[key];
    } else {
      // toISOString()은 UTC라 자정 전후에 날짜가 하루 어긋난다 — 로컬 날짜로 만든다
      const now = new Date();
      const date = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(
        now.getDate(),
      ).padStart(2, '0')}`;
      next[key] = { date, note: '' };
    }
    save(next);
  }

  function setNote(day: number, note: string) {
    const key = String(day);
    if (!record[key]) return;
    save({ ...record, [key]: { ...record[key], note } });
  }

  const doneCount = Object.keys(record).length;

  return (
    <div>
      <p className="mb-4 text-sm text-ink-muted" aria-live="polite">
        진행 {loaded ? doneCount : 0} / {days.length}
        <span className="ml-2 text-xs text-ink-faint">
          (기록은 이 브라우저에만 저장됩니다)
        </span>
      </p>
      <ol className="space-y-3">
        {days.map((d) => {
          const done = Boolean(record[String(d.day)]);
          return (
            <li
              key={d.day}
              className={`rounded-xl border p-4 transition-colors sm:p-5 ${
                done ? 'border-accent/40 bg-accent-soft/40' : 'border-line'
              }`}
            >
              <div className="flex items-start gap-3">
                <input
                  id={`day-${d.day}`}
                  type="checkbox"
                  checked={done}
                  onChange={() => toggle(d.day)}
                  className="mt-1 h-4 w-4 shrink-0 accent-[var(--color-accent)]"
                  aria-label={`Day ${d.day} 완료 표시`}
                />
                <div className="min-w-0 flex-1">
                  <label htmlFor={`day-${d.day}`} className="block cursor-pointer">
                    <span className="flex flex-wrap items-center gap-2 text-xs text-ink-faint">
                      <span className="font-semibold text-ink-muted">Day {d.day}</span>
                      <span
                        className={`rounded-md px-1.5 py-0.5 ${
                          d.kind === 'daily'
                            ? 'border border-line'
                            : 'bg-accent-soft text-accent'
                        }`}
                      >
                        {KIND_LABELS[d.kind]}
                      </span>
                      {done && record[String(d.day)].date && (
                        <span>완료 {record[String(d.day)].date}</span>
                      )}
                    </span>
                    <span
                      className={`mt-1.5 block text-[0.9375rem] font-medium leading-snug ${
                        done ? 'text-ink-muted' : ''
                      }`}
                    >
                      {d.title}
                    </span>
                  </label>
                  <p className="mt-1.5 text-sm text-ink-muted">
                    <span className="text-ink-faint">통과 기준</span> — {d.pass}
                  </p>
                  <Link
                    href={`/study/day/${d.day}`}
                    className="mt-2 inline-block text-sm font-medium text-accent transition-opacity hover:opacity-80"
                  >
                    문제 보기 →
                  </Link>
                  {done && (
                    <input
                      type="text"
                      value={record[String(d.day)].note}
                      onChange={(e) => setNote(d.day, e.target.value)}
                      placeholder="기록 3분: 막힌 지점과 오늘 배운 것 한 줄"
                      className="mt-3 w-full rounded-lg border border-line bg-surface px-3 py-2 text-sm outline-none placeholder:text-ink-faint focus:border-accent"
                    />
                  )}
                </div>
              </div>
            </li>
          );
        })}
      </ol>
    </div>
  );
}

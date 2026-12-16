'use client';

import { useEffect, useState } from 'react';
import { readWeekRecord, type WeekRecord } from '@/components/StudyProgress';

/**
 * 문제 상세 페이지의 완료 체크 1칸.
 * 주차 체크리스트(DayChecklist)와 같은 localStorage 키(study:week-NN)를 쓰므로
 * 어느 쪽에서 체크해도 진행률·완료 표시가 함께 맞춰진다.
 */
export default function DayCheck({ weekSlug, day }: { weekSlug: string; day: number }) {
  const [record, setRecord] = useState<WeekRecord>({});
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    setRecord(readWeekRecord(weekSlug));
    setLoaded(true);
  }, [weekSlug]);

  function save(next: WeekRecord) {
    setRecord(next);
    try {
      localStorage.setItem(`study:${weekSlug}`, JSON.stringify(next));
    } catch {
      // 시크릿 모드 등 저장이 막힌 환경이면 화면 상태로만 유지된다
    }
  }

  const key = String(day);
  const done = loaded && Boolean(record[key]);

  function toggle() {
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

  function setNote(note: string) {
    if (!record[key]) return;
    save({ ...record, [key]: { ...record[key], note } });
  }

  return (
    <div
      className={`rounded-xl border p-4 sm:p-5 ${
        done ? 'border-accent/40 bg-accent-soft/40' : 'border-line'
      }`}
    >
      <label className="flex cursor-pointer items-center gap-3">
        <input
          type="checkbox"
          checked={done}
          onChange={toggle}
          className="h-4 w-4 shrink-0 accent-[var(--color-accent)]"
        />
        <span className="text-sm font-medium">
          {done ? '완료했습니다' : '다 풀었으면 체크'}
          {done && record[key].date && (
            <span className="ml-2 text-xs font-normal text-ink-faint">
              완료 {record[key].date}
            </span>
          )}
        </span>
      </label>
      {done && (
        <input
          type="text"
          value={record[key].note}
          onChange={(e) => setNote(e.target.value)}
          placeholder="기록 3분: 막힌 지점과 오늘 배운 것 한 줄"
          className="mt-3 w-full rounded-lg border border-line bg-surface px-3 py-2 text-sm outline-none placeholder:text-ink-faint focus:border-accent"
        />
      )}
      <p className="mt-2 text-xs text-ink-faint">기록은 이 브라우저에만 저장됩니다.</p>
    </div>
  );
}

'use client';

import { useEffect, useState } from 'react';

/**
 * 커리큘럼 목록에서 주차별 진행 상황을 보여 주는 작은 뱃지.
 * 완료 기록은 이 브라우저의 localStorage에만 있으므로(서버 전송 없음),
 * 서버가 그린 HTML에는 없고 화면이 뜬 뒤에 읽어서 채운다.
 */

/** localStorage 키 study:{slug}에 저장하는 모양: 완료한 day 번호 → {date, note} */
export type WeekRecord = Record<string, { date: string; note: string }>;

export function readWeekRecord(slug: string): WeekRecord {
  try {
    return JSON.parse(localStorage.getItem(`study:${slug}`) ?? '{}') as WeekRecord;
  } catch {
    return {};
  }
}

export default function StudyProgress({ slug, total }: { slug: string; total: number }) {
  const [done, setDone] = useState<number | null>(null);

  useEffect(() => {
    setDone(Object.keys(readWeekRecord(slug)).length);
  }, [slug]);

  if (done === null || done === 0) {
    return <span className="shrink-0 text-xs text-ink-faint">시작 전</span>;
  }

  const complete = done >= total;
  return (
    <span
      className={`shrink-0 rounded-full border px-2.5 py-0.5 text-xs ${
        complete ? 'border-accent text-accent' : 'border-line text-ink-muted'
      }`}
    >
      {done}/{total}
      {complete && ' 완료'}
    </span>
  );
}

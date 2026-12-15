import type { Metadata } from 'next';
import Link from 'next/link';
import Reveal from '@/components/Reveal';
import StudyProgress from '@/components/StudyProgress';
import { getStudyWeeks } from '@/lib/content';

export const metadata: Metadata = {
  title: 'Study',
  description:
    '프론트엔드 데일리 트레이닝 — AI가 출제한 84일 실전 예제를 AI 없이 풀고, 푼 뒤에만 AI 리뷰를 받는 커리큘럼',
};

const ROUTINE = [
  { step: '설계 5분', desc: '입력, 출력, 예외 상황을 주석으로 먼저 적는다' },
  { step: '구현 25분', desc: 'AI와 자동완성을 끄고 직접 짠다. 공식 문서(MDN, React 문서) 검색은 허용' },
  { step: '리뷰 10분', desc: '완성한 코드를 AI에게 보여주고 버그, 엣지 케이스, 더 나은 구조를 묻는다' },
  { step: '재작성 7분', desc: '지적받은 부분을 복사하지 않고 직접 다시 짠다' },
  { step: '기록 3분', desc: '막힌 지점과 오늘 배운 것을 한 줄씩 남긴다' },
] as const;

const AI_RULES = [
  '구현 25분 동안은 AI에게 코드를 요청하지 않는다',
  '막히면 정답 대신 힌트만 요청한다 — "코드는 주지 말고 어떤 개념을 봐야 하는지만"',
  'AI가 준 코드는 한 줄씩 설명할 수 있을 때만 내 코드에 넣는다',
] as const;

const STUCK_RULES = [
  '10분은 혼자 버틴다 — 문제를 더 작은 단계로 쪼개 주석으로 적는다',
  '공식 문서를 찾아본다',
  'AI에게 힌트만 요청한다. 코드는 받지 않는다',
  '그래도 안 되면 AI의 답을 읽고 창을 닫은 뒤, 다음 날 같은 예제를 처음부터 다시 짠다',
] as const;

export default function Study() {
  const weeks = getStudyWeeks();
  const totalDays = weeks.reduce((sum, w) => sum + w.days.length, 0);

  return (
    <div>
      <Reveal>
        <h1 className="text-2xl font-bold tracking-tight">Study — 프론트엔드 데일리 트레이닝</h1>
        <p className="mt-3 text-sm leading-6 text-ink-muted">
          {totalDays}일 동안 매일 실전 예제 하나를{' '}
          <strong className="font-semibold text-ink">AI 없이 먼저 구현</strong>하고, 그 뒤에 AI로
          리뷰받는 훈련입니다. 목표는 AI를 계속 쓰면서도 AI 없이 코드를 짤 수 있는 상태를 유지하는
          것. 과제 출제와 커리큘럼 설계는 AI(Claude)가 했고, 푸는 건 사람입니다. 완료 체크와 한 줄
          기록은 이 브라우저에만 저장됩니다.
        </p>
      </Reveal>

      <Reveal delay={60}>
        <section aria-labelledby="routine" className="mt-8">
          <h2 id="routine" className="text-sm font-semibold">
            매일 루틴 — 하루 50분
          </h2>
          <ol className="mt-3 grid gap-2 sm:grid-cols-2">
            {ROUTINE.map(({ step, desc }, i) => (
              <li
                key={step}
                className={`rounded-lg border border-line p-3 text-sm ${
                  i === ROUTINE.length - 1 ? 'sm:col-span-2' : ''
                }`}
              >
                <span className="font-semibold text-accent">{step}</span>
                <span className="ml-2 text-ink-muted">{desc}</span>
              </li>
            ))}
          </ol>
          <p className="mt-2 text-xs text-ink-faint">
            평일 5일은 예제 하나씩, 토요일은 미니 프로젝트, 일요일은 백지 복습. 백지 복습을 30분 안에
            못 끝내면 그 주 예제 중 막힌 것 2개를 다시 한 뒤 다음 주로 넘어간다.
          </p>
        </section>
      </Reveal>

      <Reveal delay={100}>
        <section aria-labelledby="rules" className="mt-8 grid gap-4 sm:grid-cols-2">
          <div className="rounded-xl border border-line bg-surface-raised p-5">
            <h2 id="rules" className="text-sm font-semibold">
              AI 사용 규칙
            </h2>
            <ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm leading-6 text-ink-muted">
              {AI_RULES.map((rule) => (
                <li key={rule}>{rule}</li>
              ))}
            </ul>
          </div>
          <div className="rounded-xl border border-line bg-surface-raised p-5">
            <h2 className="text-sm font-semibold">막혔을 때, 이 순서로</h2>
            <ol className="mt-3 list-decimal space-y-1.5 pl-5 text-sm leading-6 text-ink-muted">
              {STUCK_RULES.map((rule) => (
                <li key={rule}>{rule}</li>
              ))}
            </ol>
          </div>
        </section>
      </Reveal>

      <Reveal delay={140}>
        <section aria-labelledby="roadmap" className="mt-10">
          <h2 id="roadmap" className="text-sm font-semibold">
            12주 로드맵 — 언어 기본기 3주 → React 실무 6주 → 설계·AI 협업 3주
          </h2>
          <ol className="mt-4 space-y-3">
            {weeks.map((w) => (
              <li key={w.slug}>
                <Link
                  href={`/study/${w.slug}`}
                  className="group block rounded-xl border border-line p-4 transition-colors hover:border-ink-faint sm:p-5"
                >
                  <div className="flex items-center justify-between gap-4">
                    <div className="flex min-w-0 items-center gap-3">
                      <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-line text-xs font-semibold text-ink-muted">
                        {w.week}
                      </span>
                      <h3 className="truncate text-[0.9375rem] font-semibold tracking-tight transition-colors group-hover:text-accent">
                        {w.title}
                      </h3>
                    </div>
                    <StudyProgress slug={w.slug} total={w.days.length} />
                  </div>
                  <p className="mt-2 pl-10 text-sm leading-6 text-ink-muted">{w.summary}</p>
                </Link>
              </li>
            ))}
          </ol>
        </section>
      </Reveal>

      <Reveal delay={180}>
        <section className="mt-10 rounded-xl border border-line p-5 text-sm leading-6 text-ink-muted">
          <h2 className="text-sm font-semibold text-ink">4주마다 점검</h2>
          <ul className="mt-2 list-disc space-y-1 pl-5">
            <li>지난 4주 예제 중 3개를 무작위로 골라 AI 없이 다시 구현할 수 있다</li>
            <li>AI가 준 코드에서 문제를 찾아낸 기록이 주 1건 이상 있다</li>
            <li>막힌 지점 기록에서 같은 주제가 반복되면, 그 주제를 다음 주 복습에 넣었다</li>
          </ul>
        </section>
      </Reveal>
    </div>
  );
}

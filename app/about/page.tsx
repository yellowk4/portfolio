import type { Metadata } from 'next';
import Reveal from '@/components/Reveal';

export const metadata: Metadata = {
  title: 'About',
  description: '프론트엔드 개발자 김영훈 소개 — 경험, 기술 스택, 일하는 방식',
};

/** 이력서(2026-11) 기반. 회사명·고객사명은 익명 처리, 수치는 실측 그대로 */
const EXPERIENCES = [
  {
    period: '2026.05 ~ 운영 중',
    title: 'EDM·뉴스레터 AI 자동화 시스템 구축·상시 운영',
    description:
      'Jira 이슈 완료를 자동 감지해 분석·제작·5중 검증·보고까지 무인 수행하는 시스템을 혼자 설계·구축. 85건 처리, 자동 성공률 82%, 평균 9분 11초. 건당 1~3시간이던 수작업을 "AI 제작 + 사람 검수 10분"으로 전환.',
  },
  {
    period: '2026.03 ~ 진행 중',
    title: '사내 어드민(Atlas) — 채팅·게이미피케이션·화상회의 관리',
    description:
      '세 프로젝트를 거치며 상태 관리를 useState → 커스텀 훅 → react-query v4로 단계적으로 재설계. URL 파라미터 소유권 규약으로 같은 계열 버그의 재발을 구조적으로 차단(+81/−92 순감소). 연간 동료 PR 약 50건 리뷰.',
  },
  {
    period: '2026.08 ~ 10',
    title: '10개 저장소 빌드 시스템 Gulp → Vite 전환',
    description:
      '전환 전후 산출물이 1바이트도 다르지 않은지(재귀 diff 0) 자동 검증하는 게이트를 먼저 구축, 통과한 저장소만 Gulp 제거. 최대 5,246개 파일(943MB)까지 검증하며 10곳 전체를 서비스 영향 사고 0건으로 완료.',
  },
  {
    period: '2026.11',
    title: '제약사 신규 연수원 제작 + 이미지 CDN 자동배포 구축',
    description:
      'Figma 시안 기반 PC/모바일 54개 파일 제작. headless Chrome 캡처 ↔ Figma 렌더 픽셀 대조로 화면별 검증. 수동 업로드하던 이미지를 master 푸시만으로 CDN(S3) 자동 반영되도록 파이프라인 구축.',
  },
] as const;

const STACKS = [
  {
    group: '프론트엔드',
    items: ['React 18', 'TypeScript', '@tanstack/react-query v4', 'MobX', 'SCSS'],
  },
  {
    group: '빌드·인프라',
    items: ['Vite', 'Node.js 20', 'Docker', 'Jenkins', 'AWS S3/CDN'],
  },
  {
    group: '협업·도구',
    items: ['Bitbucket PR 리뷰', 'Jira · Confluence', 'Figma'],
  },
  {
    group: 'AI 자동화',
    items: ['Claude Code 기반 자동화 설계·운영', '다중 자동 검증 파이프라인', 'Slack 알림 연동', '배치 서버 상시 운영'],
  },
] as const;

const PRINCIPLES = [
  {
    title: '버그는 증상이 아니라 원인 계층에서 고친다',
    description:
      '같은 유형이 재발하지 않도록 규칙(단일 원천, URL 소유권 규약)으로 만들어 남깁니다.',
  },
  {
    title: '전환·개편은 자동 검증 게이트를 먼저 만든다',
    description:
      'Vite 전환의 diff 0, 자동화 시스템의 5중 검증, 시안 픽셀 대조 — "맞음"을 기계가 증명하게 합니다. 이 사이트도 같은 기준으로 점검해 Lighthouse 접근성·권장사항·SEO 100입니다(2026.12 실측).',
  },
  {
    title: '결정과 트러블슈팅을 문서로 축적한다',
    description:
      '운영 중 발견한 문제는 원인과 놓친 기준까지 기록합니다. 이 사이트의 Notes 메뉴도 그 연장입니다.',
  },
] as const;

export default function About() {
  return (
    <div className="space-y-16">
      <section>
        <Reveal>
          <h1 className="text-2xl font-bold tracking-tight">About</h1>
          <figure className="mt-6 max-w-2xl border-l-2 border-accent pl-5">
            <blockquote className="text-xl font-bold leading-snug tracking-tight">
              &ldquo;양은 결코 배신하지 않는다.&rdquo;
            </blockquote>
            <figcaption className="mt-2 text-xs text-ink-faint">
              『반복의 쓸모』에서
            </figcaption>
            <p className="mt-4 text-[0.9375rem] leading-7 text-ink-muted">
              반복이 쌓여 사람을 만든다고 믿습니다. 85건의 무인 처리도, 10개
              저장소의 무사고 전환도 한 번의 영리함이 아니라 쌓아 온 반복에서
              나왔습니다. 같은 문제를 만나면, 지난번보다 한 단계 높은 구조로
              다시 풉니다.
            </p>
          </figure>
        </Reveal>
        <Reveal delay={80}>
          <p className="mt-8 max-w-2xl text-[0.9375rem] leading-7 text-ink-muted">
            국내 교육 기업에서 사내 어드민의 채팅·게이미피케이션·화상회의 관리
            시스템을 React + TypeScript로 개발하는 프론트엔드 개발자입니다. 기능
            구현과 함께 팀 공통 구조(공통 훅, 상태 관리 패턴, 빌드·배포 체계)
            설계를 담당해 왔고, 2026년에는 AI 기반 업무 자동화 시스템을 직접
            구축해 상시 운영 단계까지 끌어올렸습니다. &ldquo;지금 동작하는가&rdquo;를
            넘어 &ldquo;다른 환경에서도, 오래 운영해도, 실패하면 어떻게
            되는가&rdquo;를 설계 기준으로 삼으려 노력합니다.
          </p>
        </Reveal>
      </section>

      <section aria-labelledby="exp-heading">
        <Reveal>
          <h2 id="exp-heading" className="text-lg font-semibold tracking-tight">
            주요 경험
          </h2>
        </Reveal>
        <ol className="mt-6 space-y-8 border-l border-line pl-6">
          {EXPERIENCES.map((exp, i) => (
            <Reveal key={exp.title} delay={i * 60}>
              <li className="relative">
                {/* 타임라인 점 */}
                <span
                  aria-hidden
                  className="absolute -left-[1.84rem] top-1.5 size-2.5 rounded-full border-2 border-surface bg-accent"
                />
                <p className="text-xs font-medium text-ink-faint">{exp.period}</p>
                <h3 className="mt-1 text-[0.9375rem] font-semibold tracking-tight">
                  {exp.title}
                </h3>
                <p className="mt-1.5 text-sm leading-6 text-ink-muted">
                  {exp.description}
                </p>
              </li>
            </Reveal>
          ))}
        </ol>
      </section>

      <section aria-labelledby="stack-heading">
        <Reveal>
          <h2 id="stack-heading" className="text-lg font-semibold tracking-tight">
            기술 스택
          </h2>
        </Reveal>
        <div className="mt-5 grid gap-4 sm:grid-cols-2">
          {STACKS.map((stack, i) => (
            <Reveal key={stack.group} delay={i * 60}>
              <div className="h-full rounded-xl bg-surface-raised p-5">
                <h3 className="text-xs font-semibold uppercase tracking-wide text-ink-faint">
                  {stack.group}
                </h3>
                <ul className="mt-3 flex flex-wrap gap-1.5">
                  {stack.items.map((item) => (
                    <li
                      key={item}
                      className="rounded-md border border-line bg-surface px-2 py-1 text-xs"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section aria-labelledby="principles-heading">
        <Reveal>
          <h2 id="principles-heading" className="text-lg font-semibold tracking-tight">
            일하는 방식
          </h2>
        </Reveal>
        <ul className="mt-5 space-y-5">
          {PRINCIPLES.map((p, i) => (
            <Reveal key={p.title} delay={i * 60}>
              <li className="rounded-xl border border-line p-5">
                <h3 className="text-sm font-semibold">{p.title}</h3>
                <p className="mt-1.5 text-sm leading-6 text-ink-muted">
                  {p.description}
                </p>
              </li>
            </Reveal>
          ))}
        </ul>
      </section>
    </div>
  );
}

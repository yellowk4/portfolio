import Link from 'next/link';
import Reveal from '@/components/Reveal';
import ProjectCard from '@/components/ProjectCard';
import { getProjects, getNotes } from '@/lib/content';

/** 홈의 3축 역량 소개. 내용은 이력서의 사실 기반 성과에서 발췌 */
const STRENGTHS = [
  {
    title: '웹퍼블리싱',
    description:
      'Figma 시안을 픽셀 대조로 검증하며 재현합니다. 시맨틱 마크업과 접근성, 반응형까지가 퍼블리싱의 범위라고 생각합니다.',
  },
  {
    title: '프론트엔드',
    description:
      'React + TypeScript로 사내 어드민을 개발합니다. 상태 관리 패턴과 공통 훅, 빌드·배포 체계 같은 팀 공통 구조 설계를 담당해 왔습니다.',
  },
  {
    title: 'AI 활용',
    description:
      'AI 업무 자동화 시스템을 직접 설계해 상시 운영 중입니다. 생성보다 다중 자동 검증, 즉 신뢰 장치의 설계에 무게를 둡니다.',
  },
] as const;

export default function Home() {
  const featured = getProjects().filter((p) => p.featured);
  const latestNotes = getNotes().slice(0, 2);

  return (
    <div className="space-y-20">
      {/* 히어로 */}
      <section className="pt-6 sm:pt-10">
        <Reveal>
          <p className="text-sm font-medium text-accent">
            Frontend Developer · 김영훈
          </p>
          <h1 className="mt-3 text-3xl font-bold leading-snug tracking-tight sm:text-4xl sm:leading-snug">
            동작하는 화면을 넘어,
            <br />
            오래 운영해도 무너지지 않는 구조를 만듭니다.
          </h1>
          <p className="mt-5 max-w-xl text-[0.9375rem] leading-7 text-ink-muted">
            국내 교육 기업에서 사내 어드민을 React + TypeScript로 개발하는
            프론트엔드 개발자입니다. 기능 구현과 함께 팀 공통 구조를 설계하고,
            2026년에는 AI 업무 자동화 시스템을 구축해 상시 운영 단계까지
            끌어올렸습니다.
          </p>
          <div className="mt-7 flex gap-3">
            <Link
              href="/projects"
              className="rounded-lg bg-ink px-4 py-2 text-sm font-medium text-surface transition-opacity hover:opacity-85"
            >
              프로젝트 보기
            </Link>
            <Link
              href="/about"
              className="rounded-lg border border-line px-4 py-2 text-sm font-medium transition-colors hover:bg-surface-raised"
            >
              소개
            </Link>
          </div>
        </Reveal>
      </section>

      {/* 3축 역량 */}
      <section aria-labelledby="strengths-heading">
        <Reveal>
          <h2 id="strengths-heading" className="text-lg font-semibold tracking-tight">
            세 가지 축
          </h2>
        </Reveal>
        <div className="mt-5 grid gap-4 sm:grid-cols-3">
          {STRENGTHS.map((item, i) => (
            <Reveal key={item.title} delay={i * 80}>
              <div className="h-full rounded-xl bg-surface-raised p-5">
                <h3 className="text-sm font-semibold">{item.title}</h3>
                <p className="mt-2 text-[0.8125rem] leading-6 text-ink-muted">
                  {item.description}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* 대표 프로젝트 */}
      <section aria-labelledby="featured-heading">
        <Reveal>
          <div className="flex items-baseline justify-between">
            <h2 id="featured-heading" className="text-lg font-semibold tracking-tight">
              대표 프로젝트
            </h2>
            <Link
              href="/projects"
              className="text-sm text-ink-muted transition-colors hover:text-ink"
            >
              전체 보기 →
            </Link>
          </div>
        </Reveal>
        <div className="mt-5 space-y-4">
          {featured.map((project, i) => (
            <Reveal key={project.slug} delay={i * 80}>
              <ProjectCard project={project} />
            </Reveal>
          ))}
        </div>
      </section>

      {/* 최신 노트 */}
      <section aria-labelledby="notes-heading">
        <Reveal>
          <div className="flex items-baseline justify-between">
            <h2 id="notes-heading" className="text-lg font-semibold tracking-tight">
              최근 기록
            </h2>
            <Link
              href="/notes"
              className="text-sm text-ink-muted transition-colors hover:text-ink"
            >
              전체 보기 →
            </Link>
          </div>
        </Reveal>
        <ul className="mt-5 divide-y divide-line border-y border-line">
          {latestNotes.map((note) => (
            <li key={note.slug}>
              <Link
                href={`/notes/${note.slug}`}
                className="group flex items-baseline justify-between gap-4 py-4"
              >
                <span className="text-sm transition-colors group-hover:text-accent">
                  {note.title}
                </span>
                <time dateTime={note.date} className="shrink-0 text-xs text-ink-faint">
                  {note.date}
                </time>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}

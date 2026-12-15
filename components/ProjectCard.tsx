import Link from 'next/link';
import { SKILL_LABELS, type Project } from '@/lib/content';

/** 홈·프로젝트 목록에서 함께 쓰는 프로젝트 카드 */
export default function ProjectCard({ project }: { project: Project }) {
  return (
    <Link
      href={`/projects/${project.slug}`}
      className="group block rounded-xl border border-line p-5 transition-colors hover:border-ink-faint sm:p-6"
    >
      <article>
        <div className="mb-2 flex flex-wrap items-center gap-1.5">
          {project.skills.map((skill) => (
            <span
              key={skill}
              className="rounded-full bg-accent-soft px-2 py-0.5 text-[0.6875rem] font-medium text-accent"
            >
              {SKILL_LABELS[skill]}
            </span>
          ))}
          <span className="ml-auto text-xs text-ink-faint">{project.period}</span>
        </div>
        <h3 className="text-[0.9375rem] font-semibold tracking-tight transition-colors group-hover:text-accent">
          {project.title}
        </h3>
        <p className="mt-1.5 line-clamp-2 text-sm leading-6 text-ink-muted">
          {project.summary}
        </p>
      </article>
    </Link>
  );
}

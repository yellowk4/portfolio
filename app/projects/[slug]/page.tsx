import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import Markdown from '@/components/Markdown';
import { getProject, getProjects, SKILL_LABELS } from '@/lib/content';

type Props = { params: Promise<{ slug: string }> };

// 빌드 시점에 md 파일 목록으로 상세 페이지를 전부 미리 생성한다
export function generateStaticParams() {
  return getProjects().map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};
  return { title: project.title, description: project.summary };
}

export default async function ProjectDetail({ params }: Props) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  return (
    <article>
      <header className="border-b border-line pb-8">
        <Link
          href="/projects"
          className="text-sm text-ink-muted transition-colors hover:text-ink"
        >
          ← Projects
        </Link>
        <h1 className="mt-4 text-2xl font-bold leading-snug tracking-tight">
          {project.title}
        </h1>
        <p className="mt-3 text-sm leading-6 text-ink-muted">{project.summary}</p>
        <dl className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs">
          <div className="flex items-center gap-2">
            <dt className="text-ink-faint">기간</dt>
            <dd>{project.period}</dd>
          </div>
          <div className="flex items-center gap-2">
            <dt className="text-ink-faint">역량</dt>
            <dd className="flex gap-1.5">
              {project.skills.map((skill) => (
                <span
                  key={skill}
                  className="rounded-full bg-accent-soft px-2 py-0.5 font-medium text-accent"
                >
                  {SKILL_LABELS[skill]}
                </span>
              ))}
            </dd>
          </div>
        </dl>
        {project.tags.length > 0 && (
          <ul className="mt-3 flex flex-wrap gap-1.5" aria-label="키워드">
            {project.tags.map((tag) => (
              <li
                key={tag}
                className="rounded-md border border-line px-2 py-0.5 text-xs text-ink-muted"
              >
                {tag}
              </li>
            ))}
          </ul>
        )}
      </header>
      <div className="pt-8">
        <Markdown>{project.body}</Markdown>
      </div>
    </article>
  );
}

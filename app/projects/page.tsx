import type { Metadata } from 'next';
import Reveal from '@/components/Reveal';
import ProjectCard from '@/components/ProjectCard';
import { getProjects } from '@/lib/content';

export const metadata: Metadata = {
  title: 'Projects',
  description: '웹퍼블리싱 · 프론트엔드 · AI 활용 프로젝트 모음',
};

export default function Projects() {
  const projects = getProjects();

  return (
    <div>
      <Reveal>
        <h1 className="text-2xl font-bold tracking-tight">Projects</h1>
        <p className="mt-3 text-sm leading-6 text-ink-muted">
          실제 업무에서 설계·구축·운영한 작업들입니다. 모든 수치는 실측
          기준이며, 회사·고객사명은 익명 처리했습니다.
        </p>
      </Reveal>
      <div className="mt-8 space-y-4">
        {projects.map((project, i) => (
          <Reveal key={project.slug} delay={Math.min(i, 3) * 70}>
            <ProjectCard project={project} />
          </Reveal>
        ))}
      </div>
    </div>
  );
}

import fs from 'node:fs';
import path from 'node:path';
import matter from 'gray-matter';

/**
 * content/ 폴더의 마크다운 파일을 읽어 오는 공용 모듈.
 * 글 추가 = md 파일 추가. 빌드 시점에만 실행되므로(서버 컴포넌트)
 * 배포 후에는 전부 정적 HTML이 되어 별도 서버나 DB가 필요 없다.
 */

const CONTENT_DIR = path.join(process.cwd(), 'content');

/** 역량 축: 퍼블리싱 / 프론트엔드 / AI 활용 */
export type Skill = 'publishing' | 'frontend' | 'ai';

export const SKILL_LABELS: Record<Skill, string> = {
  publishing: '웹퍼블리싱',
  frontend: '프론트엔드',
  ai: 'AI 활용',
};

export type Project = {
  slug: string;
  title: string;
  summary: string;
  period: string;
  skills: Skill[];
  tags: string[];
  /** 목록 정렬 순서 (작을수록 위) */
  order: number;
  /** 홈 화면 대표 프로젝트로 노출할지 */
  featured: boolean;
  /** 마크다운 본문 */
  body: string;
};

export type Note = {
  slug: string;
  title: string;
  summary: string;
  date: string; // YYYY-MM-DD
  tags: string[];
  body: string;
};

/** gray-matter는 'date: 2026-12-15'를 Date 객체로 바꿔 버리므로 YYYY-MM-DD 문자열로 되돌린다 */
function toDateString(value: unknown): string {
  if (value instanceof Date) return value.toISOString().slice(0, 10);
  return String(value ?? '');
}

function readDir(dir: string): { slug: string; data: Record<string, unknown>; body: string }[] {
  const target = path.join(CONTENT_DIR, dir);
  if (!fs.existsSync(target)) return [];

  return fs
    .readdirSync(target)
    .filter((file) => file.endsWith('.md'))
    .map((file) => {
      const raw = fs.readFileSync(path.join(target, file), 'utf-8');
      // gray-matter: 파일 맨 위 --- 사이의 메타 정보(frontmatter)와 본문을 분리해 준다
      const { data, content } = matter(raw);
      return { slug: file.replace(/\.md$/, ''), data, body: content };
    });
}

export function getProjects(): Project[] {
  return readDir('projects')
    .map(({ slug, data, body }) => ({
      slug,
      title: String(data.title ?? slug),
      summary: String(data.summary ?? ''),
      period: String(data.period ?? ''),
      skills: (data.skills ?? []) as Skill[],
      tags: (data.tags ?? []) as string[],
      order: Number(data.order ?? 99),
      featured: Boolean(data.featured),
      body,
    }))
    .sort((a, b) => a.order - b.order);
}

export function getProject(slug: string): Project | undefined {
  return getProjects().find((p) => p.slug === slug);
}

export function getNotes(): Note[] {
  return readDir('notes')
    .map(({ slug, data, body }) => ({
      slug,
      title: String(data.title ?? slug),
      summary: String(data.summary ?? ''),
      date: toDateString(data.date),
      tags: (data.tags ?? []) as string[],
      body,
    }))
    .sort((a, b) => (a.date < b.date ? 1 : -1)); // 최신 글이 먼저
}

export function getNote(slug: string): Note | undefined {
  return getNotes().find((n) => n.slug === slug);
}

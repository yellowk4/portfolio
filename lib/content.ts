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

/**
 * Study: "프론트엔드 데일리 트레이닝" 커리큘럼.
 * AI가 출제한 84일(12주) 과제를 md 파일(주차당 1개)로 두고,
 * 사이트는 과제 보기 + 완료 체크 + 한 줄 기록(브라우저 저장) 프로그램을 제공한다.
 */
export type StudyDay = {
  day: number;
  /** daily: 평일 예제, mini: 토요일 미니 프로젝트, review: 일요일 백지 복습 */
  kind: 'daily' | 'mini' | 'review';
  title: string;
  /** 통과 기준 — 스스로 채점하는 기준 */
  pass: string;
};

export type StudyWeek = {
  slug: string;
  week: number;
  title: string;
  summary: string;
  days: StudyDay[];
  body: string;
};

/**
 * 날짜별 문제 상세: content/study/days/day-NN.md 한 파일이 문제 하나.
 * 본문에 문제 설명·요구사항·예시·힌트를 담는다 (코딩테스트 연습 문제 형식).
 */
export type StudyDayDetail = StudyDay & {
  /** 이 문제가 속한 주차 번호 → week-NN slug로 연결 */
  week: number;
  /** 문제 본문 (마크다운) */
  body: string;
};

export function getStudyDayDetails(): StudyDayDetail[] {
  return readDir('study/days')
    .map(({ data, body }) => ({
      day: Number(data.day ?? 0),
      week: Number(data.week ?? 0),
      kind: (data.kind ?? 'daily') as StudyDay['kind'],
      title: String(data.title ?? ''),
      pass: String(data.pass ?? ''),
      body,
    }))
    .sort((a, b) => a.day - b.day);
}

export function getStudyDayDetail(day: number): StudyDayDetail | undefined {
  return getStudyDayDetails().find((d) => d.day === day);
}

export function getStudyWeeks(): StudyWeek[] {
  return readDir('study')
    .map(({ slug, data, body }) => ({
      slug,
      week: Number(data.week ?? 99),
      title: String(data.title ?? slug),
      summary: String(data.summary ?? ''),
      days: (data.days ?? []) as StudyDay[],
      body,
    }))
    .sort((a, b) => a.week - b.week);
}

export function getStudyWeek(slug: string): StudyWeek | undefined {
  return getStudyWeeks().find((w) => w.slug === slug);
}

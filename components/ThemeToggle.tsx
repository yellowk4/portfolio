'use client';

import { useEffect, useState } from 'react';

type Theme = 'light' | 'dark';

/** 지금 화면에 실제로 적용 중인 테마를 읽는다 (저장된 선택 > OS 설정 순) */
function getEffectiveTheme(): Theme {
  const saved = document.documentElement.dataset.theme;
  if (saved === 'light' || saved === 'dark') return saved;
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

/**
 * 헤더의 라이트/다크 전환 버튼.
 * - 누르면 <html data-theme="...">를 바꿔 CSS 토큰이 통째로 교체된다
 * - 선택은 localStorage("theme")에 저장되어 다음 방문에도 유지 (layout의 초기화 스크립트가 읽음)
 * - 아직 아무것도 고르지 않았다면 OS 설정을 따르고, OS가 바뀌면 아이콘도 따라간다
 */
export default function ThemeToggle() {
  // 서버 렌더 시점에는 사용자의 테마를 알 수 없으므로, 마운트 후에 읽어 아이콘을 정한다
  const [theme, setTheme] = useState<Theme | null>(null);

  useEffect(() => {
    setTheme(getEffectiveTheme());

    // 명시적 선택이 없는 동안 OS 테마가 바뀌면 아이콘을 맞춘다
    const media = window.matchMedia('(prefers-color-scheme: dark)');
    const onChange = () => {
      if (!document.documentElement.dataset.theme) {
        setTheme(media.matches ? 'dark' : 'light');
      }
    };
    media.addEventListener('change', onChange);
    return () => media.removeEventListener('change', onChange);
  }, []);

  function toggle() {
    const next: Theme = getEffectiveTheme() === 'dark' ? 'light' : 'dark';
    document.documentElement.dataset.theme = next;
    setTheme(next);
    try {
      localStorage.setItem('theme', next);
    } catch {
      // 저장이 막힌 환경(시크릿 모드 등)이면 이번 방문에서만 유지된다
    }
  }

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={theme === 'dark' ? '라이트 모드로 전환' : '다크 모드로 전환'}
      title={theme === 'dark' ? '라이트 모드로 전환' : '다크 모드로 전환'}
      className="flex h-8 w-8 items-center justify-center rounded-md text-ink-muted transition-colors hover:bg-surface-raised hover:text-ink"
    >
      {/* 마운트 전에는 아이콘을 비워 서버/클라이언트 불일치를 피한다 */}
      {theme === 'dark' ? (
        /* 해 아이콘 — 현재 다크, 누르면 라이트로 */
        <svg aria-hidden width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
          <circle cx="12" cy="12" r="4" />
          <path d="M12 2v2m0 16v2M4.9 4.9l1.4 1.4m11.4 11.4 1.4 1.4M2 12h2m16 0h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
        </svg>
      ) : theme === 'light' ? (
        /* 달 아이콘 — 현재 라이트, 누르면 다크로 */
        <svg aria-hidden width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" />
        </svg>
      ) : (
        <span aria-hidden className="block h-4 w-4" />
      )}
    </button>
  );
}

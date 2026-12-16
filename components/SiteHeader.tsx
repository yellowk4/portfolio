'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import ThemeToggle from '@/components/ThemeToggle';

const NAV_ITEMS = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'About' },
  { href: '/projects', label: 'Projects' },
  { href: '/notes', label: 'Notes' },
  { href: '/study', label: 'Study' },
  { href: '/contact', label: 'Contact' },
] as const;

export default function SiteHeader() {
  const pathname = usePathname();
  // 모바일 햄버거 메뉴가 열려 있는지. 데스크톱(sm 이상)에서는 쓰이지 않는다.
  const [open, setOpen] = useState(false);

  // 메뉴에서 링크를 누르면 주소(pathname)가 바뀌므로, 그걸 신호로 메뉴를 닫는다
  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  // 키보드 사용자를 위해 Esc로도 닫을 수 있게 한다
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open]);

  // 현재 페이지와 메뉴를 비교해 활성 표시를 한다.
  // '/projects/auto-email' 같은 하위 경로에서도 'Projects' 메뉴가 켜져 있어야 하므로
  // 홈(/)만 정확히 일치로 보고, 나머지는 시작 경로가 같은지로 판단한다.
  const isActive = (href: string) =>
    href === '/' ? pathname === '/' : pathname.startsWith(href);

  const linkClass = (active: boolean) =>
    active
      ? 'font-medium text-ink'
      : 'text-ink-muted hover:bg-surface-raised hover:text-ink';

  return (
    <header className="sticky top-0 z-10 border-b border-line bg-surface/80 backdrop-blur-md">
      <div className="mx-auto flex h-14 max-w-3xl items-center justify-between px-5">
        <Link
          href="/"
          className="text-sm font-semibold tracking-tight"
          aria-label="YH. 홈으로 이동"
        >
          YH<span className="text-accent">.</span>
        </Link>
        <div className="flex items-center gap-1 sm:gap-2">
          {/* 데스크톱: 가로 메뉴. 모바일에서는 숨기고 아래 햄버거 버튼으로 대체한다 */}
          <nav aria-label="주 메뉴" className="hidden sm:block">
            <ul className="flex items-center gap-1">
              {NAV_ITEMS.map(({ href, label }) => {
                const active = isActive(href);
                return (
                  <li key={href}>
                    <Link
                      href={href}
                      aria-current={active ? 'page' : undefined}
                      className={`rounded-md px-3 py-1.5 text-sm transition-colors ${linkClass(active)}`}
                    >
                      {label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>
          <ThemeToggle />
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? '메뉴 닫기' : '메뉴 열기'}
            className="flex h-8 w-8 items-center justify-center rounded-md text-ink-muted transition-colors hover:bg-surface-raised hover:text-ink sm:hidden"
          >
            {open ? (
              // 닫기(X) 아이콘
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                aria-hidden="true"
              >
                <path d="M6 6l12 12M18 6L6 18" />
              </svg>
            ) : (
              // 햄버거(줄 3개) 아이콘
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                aria-hidden="true"
              >
                <path d="M4 7h16M4 12h16M4 17h16" />
              </svg>
            )}
          </button>
        </div>
      </div>
      {/* 모바일: 햄버거를 눌렀을 때만 펼쳐지는 세로 메뉴 */}
      {open && (
        <nav id="mobile-nav" aria-label="주 메뉴" className="border-t border-line sm:hidden">
          <ul className="mx-auto max-w-3xl space-y-0.5 px-3 py-2">
            {NAV_ITEMS.map(({ href, label }) => {
              const active = isActive(href);
              return (
                <li key={href}>
                  <Link
                    href={href}
                    aria-current={active ? 'page' : undefined}
                    className={`block rounded-md px-3 py-2.5 text-sm transition-colors ${linkClass(active)}`}
                  >
                    {label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      )}
    </header>
  );
}

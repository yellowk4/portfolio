'use client';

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

  // 현재 페이지와 메뉴를 비교해 활성 표시를 한다.
  // '/projects/auto-email' 같은 하위 경로에서도 'Projects' 메뉴가 켜져 있어야 하므로
  // 홈(/)만 정확히 일치로 보고, 나머지는 시작 경로가 같은지로 판단한다.
  const isActive = (href: string) =>
    href === '/' ? pathname === '/' : pathname.startsWith(href);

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
          <nav aria-label="주 메뉴">
            <ul className="flex items-center gap-1">
            {NAV_ITEMS.map(({ href, label }) => {
              const active = isActive(href);
              return (
                <li key={href}>
                  <Link
                    href={href}
                    aria-current={active ? 'page' : undefined}
                    className={`rounded-md px-2.5 py-1.5 text-[0.8125rem] transition-colors sm:px-3 sm:text-sm ${
                      active
                        ? 'font-medium text-ink'
                        : 'text-ink-muted hover:bg-surface-raised hover:text-ink'
                    }`}
                  >
                    {label}
                  </Link>
                </li>
              );
            })}
            </ul>
          </nav>
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}

import './globals.css';
import type { Metadata } from 'next';
import SiteHeader from '@/components/SiteHeader';

export const metadata: Metadata = {
  title: {
    default: '김영훈 — 프론트엔드 개발자',
    template: '%s — 김영훈',
  },
  description:
    '웹퍼블리싱, 프론트엔드 개발, AI 업무 자동화를 다루는 프론트엔드 개발자 김영훈의 포트폴리오',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    // data-theme을 아래 스크립트가 렌더 전에 붙이므로, 서버가 모르는 속성 차이를 React가 문제 삼지 않게 한다
    <html lang="ko" suppressHydrationWarning>
      <body className="flex min-h-dvh flex-col">
        {/* 저장된 테마 선택을 첫 화면이 그려지기 전에 적용한다 — 새로고침 시 번쩍임(엉뚱한 테마가 잠깐 보임) 방지.
            선택이 없으면 아무것도 하지 않아 CSS의 OS 설정(prefers-color-scheme)이 그대로 적용된다 */}
        <script
          dangerouslySetInnerHTML={{
            __html:
              "(function(){try{var t=localStorage.getItem('theme');if(t==='light'||t==='dark'){document.documentElement.dataset.theme=t;}}catch(e){}})();",
          }}
        />
        {/* 키보드 사용자가 Tab 한 번으로 메뉴를 건너뛰고 본문으로 갈 수 있는 숨김 링크 */}
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-20 focus:rounded-md focus:bg-accent focus:px-4 focus:py-2 focus:text-sm focus:text-white"
        >
          본문으로 건너뛰기
        </a>
        <SiteHeader />
        <main id="main" className="mx-auto w-full max-w-3xl flex-1 px-5 py-14">
          {children}
        </main>
        <footer className="border-t border-line">
          <div className="mx-auto flex max-w-3xl items-center justify-between px-5 py-8 text-xs text-ink-faint">
            <p>© 2026 Younghun Kim</p>
            <a
              href="https://github.com/yellowk4"
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-ink"
            >
              GitHub
            </a>
          </div>
        </footer>
      </body>
    </html>
  );
}

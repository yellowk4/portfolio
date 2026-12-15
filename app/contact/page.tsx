import type { Metadata } from 'next';
import Reveal from '@/components/Reveal';

export const metadata: Metadata = {
  title: 'Contact',
  description: '연락처 및 링크',
};

const LINKS = [
  {
    label: 'GitHub',
    value: 'github.com/yellowk4',
    href: 'https://github.com/yellowk4',
    description: '이 사이트를 포함한 작업 저장소',
  },
] as const;

export default function Contact() {
  return (
    <div>
      <Reveal>
        <h1 className="text-2xl font-bold tracking-tight">Contact</h1>
        <p className="mt-3 text-sm leading-6 text-ink-muted">
          아래 채널로 연락하실 수 있습니다.
        </p>
      </Reveal>
      <Reveal delay={80}>
        <ul className="mt-8 space-y-4">
          {LINKS.map((link) => (
            <li key={link.label}>
              <a
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between rounded-xl border border-line p-5 transition-colors hover:border-ink-faint"
              >
                <div>
                  <p className="text-sm font-semibold">{link.label}</p>
                  <p className="mt-0.5 text-xs text-ink-muted">{link.description}</p>
                </div>
                <span className="text-sm text-ink-muted transition-colors group-hover:text-accent">
                  {link.value} ↗
                </span>
              </a>
            </li>
          ))}
        </ul>
      </Reveal>
    </div>
  );
}

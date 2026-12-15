'use client';

import { useEffect, useRef, type ReactNode } from 'react';

type RevealProps = {
  children: ReactNode;
  /** 등장 지연(ms). 연속된 카드들이 살짝 시차를 두고 나타나게 할 때 사용 */
  delay?: number;
  className?: string;
};

/**
 * 화면에 스크롤되어 들어오는 순간 자식을 살짝 떠오르게 하는 래퍼.
 * IntersectionObserver(요소가 화면에 보이는지 감시하는 브라우저 기능)로
 * 보이는 순간 한 번만 is-visible 클래스를 붙이고 감시를 끝낸다.
 * 실제 모션은 globals.css의 .reveal 규칙이 담당하고,
 * '움직임 줄이기' 사용자는 CSS 쪽에서 전환이 꺼지므로 여기선 신경 쓰지 않아도 된다.
 */
export default function Reveal({ children, delay = 0, className = '' }: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add('is-visible');
          observer.disconnect();
        }
      },
      { threshold: 0.1 },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`reveal ${className}`}
      style={delay ? { transitionDelay: `${delay}ms` } : undefined}
    >
      {children}
    </div>
  );
}

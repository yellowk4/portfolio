import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';

/**
 * 마크다운 본문을 HTML로 렌더링하는 공용 컴포넌트.
 * remark-gfm: 표·취소선·체크리스트 같은 GitHub 확장 문법을 지원한다.
 * 스타일은 globals.css의 .prose-body 규칙이 담당한다.
 */
export default function Markdown({ children }: { children: string }) {
  return (
    <div className="prose-body">
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        components={{
          // 그림은 ![캡션](주소) 하나로 그림 + 아래 캡션까지 그려 준다.
          // 다이어그램이 밝은 배경 기준으로 그려져 있어서 다크 모드에서도
          // 흰 배경 카드 위에 올려 글자가 묻히지 않게 한다.
          // (마크다운 그림은 문단(p) 안에 들어가므로 div 대신 span을 쓴다 —
          //  p 안에 div가 오면 HTML 규칙 위반이라 React가 경고를 낸다)
          img: ({ src, alt }) => (
            <span className="my-6 block">
              <img
                // GitHub Pages처럼 사이트가 /portfolio 아래에 배포되면
                // 마크다운에 적은 /diagrams/... 앞에 그 경로를 붙여 준다
                src={
                  typeof src === 'string'
                    ? `${process.env.NEXT_PUBLIC_BASE_PATH ?? ''}${src}`
                    : undefined
                }
                alt={alt ?? ''}
                loading="lazy"
                className="w-full rounded-lg border border-line bg-white p-2 sm:p-3"
              />
              {alt && (
                <span
                  aria-hidden="true"
                  className="mt-2 block text-center text-xs leading-5 text-ink-faint"
                >
                  {alt}
                </span>
              )}
            </span>
          ),
        }}
      >
        {children}
      </ReactMarkdown>
    </div>
  );
}

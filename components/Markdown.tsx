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
      <ReactMarkdown remarkPlugins={[remarkGfm]}>{children}</ReactMarkdown>
    </div>
  );
}

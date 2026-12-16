---
day: 43
week: 7
kind: daily
title: "App Router로 목록과 상세 페이지 라우팅"
pass: "동적 경로와 404 처리"
---

## 문제

Next.js App Router로 게시글 목록(`/posts`)과 상세(`/posts/[id]`)를 만든다. 파일 구조가 곧 라우팅이라는 규칙과, 없는 글에 대한 404 처리를 익힌다.

## 요구사항

- `app/posts/page.tsx`(목록), `app/posts/[id]/page.tsx`(상세) 구조로 만든다
- 데이터는 로컬 배열 또는 JSON 파일 10개면 충분하다
- 상세에서 `params`로 id를 받는다 — 최신 Next.js에서 `params`는 Promise이므로 `await`로 받는다
- 존재하지 않는 id는 `notFound()`를 호출해 404 페이지를 보여준다
- `not-found.tsx`로 커스텀 404 화면을 만들고, 목록으로 돌아가는 링크를 둔다
- 이동은 전부 `<Link>`로 (전체 새로고침 없음을 네트워크 탭으로 확인)

## 예시

```tsx
// app/posts/[id]/page.tsx
export default async function PostPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const post = getPost(id);
  if (!post) notFound();
  return <article>…</article>;
}
```

## 힌트

- `<a>`와 `<Link>`로 각각 이동해 보고 네트워크 탭 차이를 비교해 보면 "클라이언트 내비게이션"이 무슨 뜻인지 보인다.

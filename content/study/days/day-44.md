---
day: 44
week: 7
kind: daily
title: "서버 컴포넌트에서 데이터 조회, 클라이언트 컴포넌트 분리"
pass: "클라이언트 번들에 조회 코드 없음"
---

## 문제

서버 컴포넌트(기본값)와 클라이언트 컴포넌트(`'use client'`)의 경계를 설계한다. 데이터 조회는 서버에서, 클릭·입력 같은 상호작용만 클라이언트에서 — 조회 코드가 브라우저 번들에 포함되지 않게 한다.

## 요구사항

- 게시글 상세를 서버 컴포넌트에서 조회해 렌더링한다 (컴포넌트 함수 자체를 async로)
- "좋아요 버튼"만 클라이언트 컴포넌트로 분리하고, 서버에서 받은 초기값을 props로 넘긴다
- 조회 함수에 비밀 문자열(가짜 API 키)을 넣고, 브라우저 개발자 도구 소스/네트워크에서 그 문자열이 **보이지 않음**을 확인한다
- `'use client'`를 페이지 최상단에 붙이면 무엇이 달라지는지 실험하고 주석으로 기록한다

## 예시

```tsx
// app/posts/[id]/page.tsx — 서버 컴포넌트 (use client 없음)
export default async function PostPage({ params }) {
  const post = await fetchPost((await params).id); // 서버에서만 실행
  return (<article>…<LikeButton initialCount={post.likes} /></article>);
}
```

## 힌트

- 경계의 방향이 중요하다: 서버가 클라이언트를 품을 수는 있어도, 클라이언트 컴포넌트가 import한 것은 전부 클라이언트로 끌려간다.
- "이 컴포넌트에 onClick이 필요한가?"가 분리 기준으로 쓸 만한 첫 질문이다.

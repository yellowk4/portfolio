---
day: 48
week: 7
kind: mini
title: "미니 프로젝트: 블로그(목록, 상세, 검색, 메타 태그)"
pass: "상세 페이지가 정적 생성됨"
---

## 문제

이번 주 내용을 묶어 작은 블로그를 만든다. 글은 마크다운 파일로 두고, 상세 페이지는 빌드 시점에 미리 HTML로 만들어지는 정적 생성(SSG)을 적용한다.

## 요구사항

- `content/*.md` 글 5개 이상 (frontmatter: 제목, 날짜, 요약)
- 목록은 최신순, 상세는 마크다운 렌더링
- `generateStaticParams`로 상세 페이지를 빌드 때 전부 생성 — `npm run build` 출력에서 ●(SSG) 표시 확인
- `generateMetadata`로 글마다 `<title>`과 description 설정
- 클라이언트 검색: 제목·요약 대상, 디바운스 적용 (4주차 훅 재사용)

## 예시

```text
npm run build
→ Route (app)                 Size
   ● /posts/[slug]            … (5/5 static)
```

## 힌트

- 이 포트폴리오 사이트의 Notes 메뉴가 정확히 이 구조다. 막히면 구조만 참고하고 코드는 보지 말 것.
- "검색은 왜 클라이언트 컴포넌트여야 하는가?"에 답해 보자 — 어제까지의 경계 감각 복습이다.

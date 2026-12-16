---
day: 64
week: 10
kind: daily
title: "6주차 프로젝트를 기능 단위 폴더 구조로 재배치"
pass: "기능 간 직접 import 없음"
---

## 문제

파일 종류별(components/, hooks/, utils/)로 쌓인 6주차 프로젝트를 기능 단위(features/search, features/cart…)로 재배치한다. 폴더 구조는 취향이 아니라 의존성 규칙이라는 것을 경험하는 과제다.

## 요구사항

- 구조: `features/<기능>/` 아래 그 기능의 컴포넌트·훅·API·타입을 모은다. 여러 기능이 쓰는 것만 `shared/`로
- 각 기능은 `index.ts` 한 파일로만 바깥에 공개한다 (public API)
- 기능 A가 기능 B의 내부 파일을 직접 import하지 않는다 — 필요하면 B의 index를 통해서만
- 이동 후 동작이 전과 동일해야 한다 (9주차 테스트가 그대로 통과하는지로 검증)
- 재배치하며 발견한 "어디에도 못 두겠는 파일"을 기록한다 — 그 파일이 설계 부채의 위치다

## 예시

```text
features/
  products/   index.ts, ProductList.tsx, useProducts.ts, api.ts
  search/     index.ts, SearchBar.tsx, useSearch.ts
shared/
  ui/         Button.tsx, Skeleton.tsx
  lib/        fetchCached.ts
```

## 힌트

- "직접 import 금지"를 사람 의지로 지키기는 어렵다 — ESLint `no-restricted-imports`로 기계가 막게 해 보자 (이 커리큘럼 밖 주제지만 맛보기로).

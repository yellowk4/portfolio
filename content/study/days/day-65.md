---
day: 65
week: 10
kind: daily
title: "API 계층 분리: 컴포넌트에서 fetch 제거"
pass: "컴포넌트가 URL을 모름"
---

## 문제

컴포넌트 안에 흩어진 fetch 호출을 API 계층으로 모은다. 컴포넌트는 "무엇이 필요한지"만 말하고, "어디서 어떻게 가져오는지"(URL, 헤더, 에러 형식)는 API 모듈만 안다.

## 요구사항

- `features/*/api.ts`에 도메인 함수로 정리: `getProducts(params)`, `toggleLike(id)` — 반환 타입 명시
- 공통 요청 처리(기본 URL, 에러를 ApiResponse로 변환)는 `shared/lib/http.ts` 한 곳에
- 컴포넌트·훅에서 `fetch`, URL 문자열, 응답 JSON 구조 접근이 전부 사라진다 (`grep fetch src/features/*/components`로 0건 확인)
- 서버 응답 필드명이 바뀌는 상황을 가정해 한 곳만 고치면 되는지 실험한다 (응답 → 앱 내부 타입 변환 함수)
- 3주차 타입 가드를 http 계층에 연결해 "검증된 데이터만 컴포넌트에 도달"하게 한다

## 예시

```ts
// features/products/api.ts
export async function getProducts(params: ProductQuery): Promise<Product[]> {
  const res = await http.get('/products', { params });
  return res.map(toProduct); // 서버 형식 → 앱 내부 형식 변환
}
```

## 힌트

- 분리의 효과를 재는 질문: "서버가 `user_name`을 `userName`으로 바꾸면 몇 개 파일을 고치는가?" 답이 1이면 성공이다.

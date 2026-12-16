---
day: 25
week: 4
kind: daily
title: "useFetch: 로딩, 에러, 취소 처리"
pass: "빠른 재요청에도 마지막 응답만 표시"
---

## 문제

URL을 받아 `{ data, loading, error }`를 돌려주는 `useFetch(url)`를 만든다. 핵심 난관은 경쟁 상태(race condition): URL이 빠르게 바뀔 때 먼저 보낸 요청의 "늦은 응답"이 나중 화면을 덮어쓰면 안 된다.

## 요구사항

- 요청 시작 시 `loading: true`, 완료 시 데이터 또는 에러를 설정한다
- URL이 바뀌면 이전 요청을 `AbortController`로 취소한다
- 컴포넌트가 사라질 때도 진행 중인 요청을 취소한다 (unmount 후 setState 경고 없음)
- 취소로 인한 에러는 에러로 표시하지 않는다
- 지연이 다른 가짜 API 두 개로 "늦은 응답이 덮어쓰지 않음"을 직접 재현·확인한다

## 예시

```tsx
const { data, loading, error } = useFetch(`/api/users/${userId}`);
// userId를 1 → 2로 빠르게 바꿈
// 1번 응답이 늦게 도착해도 화면은 2번 데이터를 유지해야 한다
```

## 힌트

- 취소는 effect 클린업에서 `controller.abort()` 한 줄이다. "URL 변경 = 이전 effect의 클린업 실행"이라는 동작 순서가 이 문제의 전부다.
- abort된 fetch는 `AbortError`라는 이름으로 reject된다 — 에러 분기에서 이름을 확인하자.

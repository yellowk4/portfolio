---
day: 20
week: 3
kind: mini
title: "미니 프로젝트: 타입 안전한 API 클라이언트(경로별 요청, 응답 타입)"
pass: "경로를 틀리면 컴파일 에러"
---

## 문제

경로마다 응답 타입이 정해진 API 클라이언트를 만든다. `api.get('/users')`는 `User[]`를, `api.get('/me')`는 `User`를 돌려주고, 등록되지 않은 경로는 컴파일 단계에서 거부된다.

## 요구사항

- 경로 → 응답 타입 매핑을 타입으로 선언한다 (최소 3개 경로)
- `api.get(path)`의 반환 타입이 경로에 따라 자동 결정된다
- 등록 안 된 경로 문자열은 컴파일 에러
- 응답은 Day 15의 `ApiResponse<T>` 형태로 감싸고, Day 18의 타입 가드로 런타임 검증까지 연결한다
- 실제 서버 대신 가짜 fetch(지연 후 고정 데이터 반환)로 동작을 확인한다

## 예시

```ts
type ApiRoutes = {
  '/users': User[];
  '/me': User;
  '/stats': { total: number };
};

const users = await api.get('/users'); // ApiResponse<User[]>
await api.get('/user');                // 컴파일 에러 — 등록 안 된 경로
```

## 힌트

- Day 19의 에미터와 똑같은 패턴이다: `K extends keyof ApiRoutes`를 함수 제네릭으로.
- "타입은 컴파일 때, 가드는 런타임에" — 둘이 각각 무엇을 막아 주는지 경험하는 것이 이 과제의 목적이다.

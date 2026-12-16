---
day: 17
week: 3
kind: daily
title: "유틸 타입 직접 구현: Partial, Pick, Omit, ReturnType"
pass: "내장 타입과 결과 동일"
---

## 문제

타입스크립트 내장 유틸 타입을 쓰지 않고 같은 동작의 `MyPartial<T>`, `MyPick<T, K>`, `MyOmit<T, K>`, `MyReturnType<T>`를 직접 만든다. 매핑 타입과 `infer`가 어떻게 동작하는지 몸으로 익히는 문제다.

## 요구사항

- 각 타입이 내장 버전과 같은 결과를 내는지 비교 테스트 타입으로 확인한다
- `MyPartial`: 모든 속성을 선택적으로
- `MyPick` / `MyOmit`: 키 골라내기 / 빼기 (`MyOmit`은 `MyPick` 없이도 풀어 보기)
- `MyReturnType`: 함수 타입에서 반환 타입 추출 (`infer` 사용)

## 예시

```ts
type User = { id: number; name: string };

// 결과가 같은지 "양방향 extends"로 검사하는 테스트 타입
type Same<A, B> = A extends B ? (B extends A ? true : false) : false;

type T1 = Same<MyPartial<User>, Partial<User>>;             // true여야 함
type T2 = Same<MyReturnType<() => User>, ReturnType<() => User>>; // true여야 함
```

## 힌트

- 매핑 타입의 기본 꼴은 `{ [P in keyof T]: T[P] }`다. 여기에 `?`, `as`, `Exclude`를 하나씩 끼워 보자.
- `MyReturnType`은 "T가 함수 꼴이면 반환 자리를 R로 이름 붙여 꺼낸다"를 조건부 타입으로 쓰면 된다.

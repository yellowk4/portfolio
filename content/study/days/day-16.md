---
day: 16
week: 3
kind: daily
title: "제네릭 함수: pick, omit, groupBy에 타입 입히기"
pass: "잘못된 키 전달 시 컴파일 에러"
---

## 문제

1주차에 만든 유틸에 타입을 입힌다. `pick(obj, keys)`, `omit(obj, keys)`, `groupBy(list, key)`가 "존재하는 키만" 받도록 제네릭으로 제한한다.

## 요구사항

- `pick(user, ['name'])`은 되고 `pick(user, ['nmae'])`(오타)는 **컴파일 에러**
- `pick`의 반환 타입은 고른 키만 남은 객체 타입이어야 한다 (hover로 확인)
- `omit`은 반대로 뺀 키가 사라진 타입
- `groupBy(list, 'date')`에서 `'date'`는 요소의 키로 제한되고, 반환은 `Record<string, 요소[]>`
- 구현은 1주차 코드를 재사용해도 된다 — 오늘의 과제는 타입 시그니처다

## 예시

```ts
const user = { id: 1, name: '김', role: 'admin' };

const a = pick(user, ['id', 'name']); // 타입: { id: number; name: string }
a.role;                               // 컴파일 에러 — 골라내지 않은 키
pick(user, ['email']);                // 컴파일 에러 — 없는 키
```

## 힌트

- 핵심 도구는 `K extends keyof T` 제약과 내장 `Pick<T, K>` / `Omit<T, K>` 타입이다.
- 키 "배열"이므로 두 번째 인자는 `K[]`가 된다.

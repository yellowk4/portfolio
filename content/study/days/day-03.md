---
day: 3
week: 1
kind: daily
title: "깊은 복사와 깊은 비교(deepClone, isEqual)"
pass: "중첩 객체, 배열, Date 처리"
---

## 문제

중첩 구조까지 완전히 복사하는 `deepClone(value)`과, 두 값이 구조적으로 같은지 판단하는 `isEqual(a, b)`를 작성한다. `structuredClone`, `JSON.parse(JSON.stringify())`, 라이브러리는 쓰지 않는다.

## 요구사항

- 객체 안의 객체, 배열 안의 객체처럼 몇 단계든 중첩된 구조를 처리한다
- `Date`는 같은 시각의 새 `Date` 인스턴스로 복사하고, 비교 시에는 시각이 같으면 같다고 판단한다
- 복사본을 수정해도 원본이 바뀌지 않아야 한다
- 원시값(숫자, 문자열, null, undefined)은 그대로 반환·비교한다

## 예시

```js
const original = { user: { name: '김', tags: ['a', 'b'] }, at: new Date('2026-12-01') };
const copy = deepClone(original);
copy.user.tags.push('c');
original.user.tags; // → ['a', 'b'] (영향 없음)

isEqual({ a: [1, { b: 2 }] }, { a: [1, { b: 2 }] }); // → true
isEqual({ a: 1 }, { a: 1, b: undefined });           // → false (키 개수 다름)
```

## 힌트

- 두 함수 모두 "자기 자신을 다시 호출"하는 재귀 구조다. 종료 조건(원시값)을 먼저 적어라.
- `typeof null === 'object'`라는 함정이 있다. 분기 순서에 주의.

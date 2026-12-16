---
day: 2
week: 1
kind: daily
title: "groupBy 직접 구현: 주문 목록을 날짜별로 묶기"
pass: "키 함수와 키 문자열 둘 다 지원"
---

## 문제

배열을 받아 특정 기준으로 묶은 객체를 돌려주는 `groupBy(list, key)`를 작성한다. `key` 자리에는 속성 이름 문자열도, 요소를 받아 키를 돌려주는 함수도 올 수 있어야 한다.

## 요구사항

- `groupBy(orders, 'date')`처럼 속성 이름(문자열)을 받으면 그 속성값으로 묶는다
- `groupBy(orders, (o) => o.date.slice(0, 7))`처럼 함수를 받으면 반환값으로 묶는다
- 원본 배열을 변경하지 않는다
- 빈 배열이면 빈 객체 `{}`를 반환한다

## 예시

```js
const orders = [
  { id: 1, date: '2026-12-01', amount: 1000 },
  { id: 2, date: '2026-12-01', amount: 2000 },
  { id: 3, date: '2026-12-02', amount: 3000 },
];

groupBy(orders, 'date');
// → { '2026-12-01': [{id:1,…},{id:2,…}], '2026-12-02': [{id:3,…}] }

groupBy(orders, (o) => (o.amount >= 2000 ? 'big' : 'small'));
// → { small: [{id:1,…}], big: [{id:2,…},{id:3,…}] }
```

## 힌트

- 함수 첫머리에서 `key`를 "항상 함수"로 통일해 두면 본문이 하나로 끝난다 (`typeof key === 'function'`).
- 결과 객체에 해당 키 배열이 아직 없을 때의 처리가 핵심이다.

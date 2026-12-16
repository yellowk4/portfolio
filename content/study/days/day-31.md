---
day: 31
week: 5
kind: daily
title: "useReducer로 장바구니 상태 관리"
pass: "액션이 유니온 타입으로 정의됨"
---

## 문제

담기·빼기·수량 변경·비우기가 있는 장바구니를 `useReducer`로 관리한다. "상태를 바꾸는 모든 방법"을 액션이라는 이름 붙은 명령으로 모으는 연습이다.

## 요구사항

- 액션을 구분된 유니온 타입으로 선언한다: `ADD_ITEM`, `REMOVE_ITEM`, `CHANGE_QUANTITY`, `CLEAR`
- 리듀서는 순수 함수 — 기존 상태를 직접 수정하지 않고 새 객체를 반환한다
- 이미 담긴 상품을 또 담으면 수량이 +1 된다
- 수량을 0으로 바꾸면 항목이 제거된다
- 합계는 상태에 저장하지 않고 렌더 시 계산한다 (Day 1 함수 재사용 가능)

## 예시

```ts
type CartAction =
  | { type: 'ADD_ITEM'; item: Product }
  | { type: 'REMOVE_ITEM'; id: string }
  | { type: 'CHANGE_QUANTITY'; id: string; quantity: number }
  | { type: 'CLEAR' };

dispatch({ type: 'CHANGE_QUANTITY', id: 'p1', quantity: 0 });
// → p1이 목록에서 사라짐
```

## 힌트

- `switch (action.type)`의 각 분기에서 action의 타입이 자동으로 좁혀진다 — 3주차 구분된 유니온이 실전에서 쓰이는 순간이다.
- "합계를 왜 상태에 안 넣는가?"에 답해 보자. 같은 사실을 두 곳에 들고 있을 때 생기는 버그가 답이다.

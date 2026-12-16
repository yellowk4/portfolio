---
day: 1
week: 1
kind: daily
title: "장바구니 합계: map, filter, reduce로 할인과 배송비 계산"
pass: "빈 배열, 수량 0에서도 정확한 합계"
---

## 문제

쇼핑몰 장바구니 배열을 받아 결제 요약을 계산하는 함수 `getCartSummary(items)`를 작성한다. 반복문 대신 `filter`, `map`, `reduce`를 조합해서 푼다.

## 요구사항

- 품절 상품(`soldOut: true`)은 계산에서 제외한다
- 상품 금액은 `price × quantity`로 계산한다
- 상품 금액 합계(subtotal)가 50,000원 이상이면 10%를 할인한다
- 할인 적용 후 금액이 30,000원 미만이면 배송비 3,000원을 더한다 (빈 장바구니는 모든 값 0)
- 반환 형태: `{ itemCount, subtotal, discount, shippingFee, total }` (itemCount는 수량 합)
- `for`·`while` 문 금지, 라이브러리 금지

## 예시

```js
getCartSummary([
  { name: '키보드', price: 30000, quantity: 2, soldOut: false },
  { name: '마우스', price: 15000, quantity: 0, soldOut: false },
  { name: '모니터', price: 150000, quantity: 1, soldOut: true },
]);
// → { itemCount: 2, subtotal: 60000, discount: 6000, shippingFee: 0, total: 54000 }

getCartSummary([]);
// → { itemCount: 0, subtotal: 0, discount: 0, shippingFee: 0, total: 0 }
```

## 힌트

- `reduce`의 초기값을 생략하면 빈 배열에서 에러가 난다. 빈 배열이 왜 통과 기준에 있는지 생각해 보자.
- 한 줄로 잇지 말고 단계를 변수로 나눠도 된다: 걸러낸 배열 → 금액 배열 → 합계.

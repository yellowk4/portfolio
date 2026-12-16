---
day: 4
week: 1
kind: daily
title: "클로저로 카운터와 once, memoize 만들기"
pass: "memoize가 같은 인자에 캐시를 반환"
---

## 문제

함수가 끝난 뒤에도 내부 변수를 기억하는 성질(클로저)을 이용해 세 가지를 만든다: 호출할 때마다 1씩 커지는 `createCounter()`, 딱 한 번만 실행되는 `once(fn)`, 같은 인자의 결과를 저장했다가 재사용하는 `memoize(fn)`.

## 요구사항

- `createCounter()`는 `increase`, `decrease`, `value()`를 가진 객체를 반환하고, 외부에서 숫자를 직접 바꿀 방법이 없어야 한다
- `once(fn)`이 반환한 함수는 두 번째 호출부터 첫 결과를 그대로 돌려준다
- `memoize(fn)`은 같은 인자로 부르면 원본 `fn`을 다시 실행하지 않는다 (실행 횟수를 세어 확인)
- 전역 변수 금지 — 상태는 전부 클로저 안에 둔다

## 예시

```js
let calls = 0;
const slowDouble = (n) => { calls += 1; return n * 2; };
const fast = memoize(slowDouble);

fast(10); // 20, calls === 1
fast(10); // 20, calls === 1  ← 다시 실행하지 않음
fast(7);  // 14, calls === 2
```

## 힌트

- `memoize`의 저장소로는 `Map`이 적합하다. "인자 → 결과"를 어떻게 키로 만들지 먼저 정하자.
- 인자가 여러 개라면? 오늘은 인자 1개만 지원해도 통과다. 여러 개 지원은 스스로에게 내는 보너스 문제.

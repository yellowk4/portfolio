---
day: 22
week: 4
kind: daily
title: "useToggle, useCounter, usePrevious"
pass: "불필요한 리렌더 없음"
---

## 문제

작은 커스텀 훅 3개를 만든다. 켜고 끄는 `useToggle(initial)`, 증감하는 `useCounter(initial, step)`, 이전 렌더의 값을 기억하는 `usePrevious(value)`. 훅의 기본기(상태, 참조, 함수 재사용)를 점검하는 문제다.

## 요구사항

- `useToggle`: `[value, toggle]` 반환. `toggle`은 렌더마다 새로 만들어지지 않아야 한다
- `useCounter`: `{ count, increase, decrease, reset }` 반환, step 기본값 1
- `usePrevious`: 렌더가 끝난 뒤의 값을 기억했다가 다음 렌더에서 돌려준다 (첫 렌더는 `undefined`)
- 데모 화면에서 각 훅을 사용하고, 콘솔 로그로 불필요한 리렌더가 없는지 확인한다

## 예시

```tsx
function Price({ value }: { value: number }) {
  const prev = usePrevious(value);
  const diff = prev === undefined ? '-' : value - prev;
  return <p>현재 {value} (이전 대비 {diff})</p>;
}
```

## 힌트

- `toggle`을 고정하려면 `useCallback` + 함수형 업데이트(`setValue(v => !v)`) 조합이 필요하다. 왜 함수형이어야 하는지 생각해 보자.
- `usePrevious`의 재료는 `useRef` + `useEffect`다. "렌더 후에 저장된다"는 타이밍이 핵심.

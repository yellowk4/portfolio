---
day: 5
week: 1
kind: daily
title: "debounce와 throttle 구현"
pass: "검색 입력에 붙여 호출 횟수 확인"
---

## 문제

연속 호출을 제어하는 두 함수를 작성한다. `debounce(fn, ms)`는 "입력이 멈추고 ms가 지나면" 마지막 호출 한 번만 실행하고, `throttle(fn, ms)`는 "아무리 많이 불러도 ms에 한 번"만 실행한다.

## 요구사항

- 두 함수 모두 원본 `fn`에 인자와 `this`를 그대로 전달한다
- `debounce`: 대기 중에 다시 호출되면 타이머를 처음부터 다시 잰다
- `throttle`: 첫 호출은 즉시 실행한다
- 검색 입력창(input)에 붙여서, 콘솔에 실행 횟수를 찍어 눈으로 차이를 확인한다

## 예시

```js
const log = (v) => console.log('검색:', v);
input.addEventListener('input', debounce((e) => log(e.target.value), 300));
// "리액트"를 빠르게 타이핑 → 콘솔에는 "검색: 리액트" 1번만 찍힘

window.addEventListener('scroll', throttle(() => console.log('스크롤'), 1000));
// 계속 스크롤해도 1초에 1번만 찍힘
```

## 힌트

- `debounce`의 재료는 `setTimeout`과 `clearTimeout` 두 개뿐이다.
- "타이머 ID를 어디에 보관해야 다음 호출에서 지울 수 있나?"가 어제 배운 클로저와 연결된다.

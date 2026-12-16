---
day: 6
week: 1
kind: mini
title: "미니 프로젝트: 위 함수들을 유틸 라이브러리로 묶고 사용 예시 작성"
pass: "함수마다 예시 3개"
---

## 문제

이번 주에 만든 함수들(getCartSummary, groupBy, deepClone, isEqual, createCounter, once, memoize, debounce, throttle)을 하나의 유틸 라이브러리로 정리한다. 남이 받아서 바로 쓸 수 있는 상태가 목표다.

## 요구사항

- `utils.js` 한 파일(또는 기능별 파일 + index)로 모으고 `export`로 내보낸다
- 함수마다 "어떤 입력 → 어떤 출력"인지 보여주는 사용 예시를 3개씩 작성한다 (정상 1, 경계 1, 실수하기 쉬운 경우 1)
- 예시는 실행 가능한 코드로 남긴다 — 주석으로 기대 결과를 적고 직접 실행해 확인
- 이번 주에 발견한 버그가 있으면 고치고, 어떤 입력에서 깨졌는지 예시에 포함한다

## 예시

```js
// examples/groupBy.example.js
import { groupBy } from '../utils.js';

console.log(groupBy([], 'date'));            // {} — 빈 배열
console.log(groupBy(orders, 'date'));        // 날짜별 묶음
console.log(groupBy(orders, (o) => o.type)); // 함수 키
```

## 힌트

- "경계 예시"가 생각나지 않으면 각 문제의 통과 기준을 다시 보자 — 빈 배열, 수량 0, 같은 인자 재호출이 전부 경계다.

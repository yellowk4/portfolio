---
day: 9
week: 2
kind: daily
title: "재시도 fetch: 실패 시 3회까지 간격을 늘려 재요청"
pass: "타임아웃과 취소(AbortController) 포함"
---

## 문제

네트워크는 가끔 실패한다. 실패하면 간격을 늘려 가며(1초 → 2초 → 4초) 최대 3회까지 다시 시도하는 `fetchWithRetry(url, options)`를 작성한다.

## 요구사항

- 응답이 오류(네트워크 실패 또는 5xx)면 재시도하고, 4xx는 재시도 없이 바로 실패 처리한다
- 재시도 간격은 1000ms에서 시작해 2배씩 늘린다
- `options.timeout`(ms)을 넘기면 그 시간 안에 응답이 없을 때 요청을 중단한다
- `options.signal`로 외부에서 `AbortController` 취소를 걸 수 있다 — 취소되면 재시도도 멈춘다
- 3회 모두 실패하면 마지막 에러를 reject한다

## 예시

```js
const controller = new AbortController();

fetchWithRetry('/api/items', { timeout: 3000, signal: controller.signal })
  .then((res) => res.json())
  .catch((err) => console.log('최종 실패 또는 취소:', err));

// 사용자가 화면을 떠나면
controller.abort();
```

## 힌트

- "n초 기다리기"는 `setTimeout`을 Promise로 감싼 `sleep(ms)` 함수로 만들어 두면 깔끔하다.
- 타임아웃은 `AbortController`를 하나 더 만들어 `setTimeout`에서 `abort()`하는 방식이 표준적이다.

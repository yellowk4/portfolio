---
day: 58
week: 9
kind: daily
title: "가짜 타이머로 debounce 테스트"
pass: "실제 대기 없이 통과"
---

## 문제

debounce 테스트에서 진짜 300ms를 기다리면 테스트가 느려지고 불안정해진다. Vitest의 가짜 타이머로 시간을 "감아서" 즉시 검증한다.

## 요구사항

- `vi.useFakeTimers()`로 타이머를 가짜로 바꾸고, 끝나면 `vi.useRealTimers()`로 복구한다
- 검증 시나리오 4개 이상: ① 호출 직후엔 실행 안 됨 ② 300ms 경과 후 1회 실행 ③ 대기 중 재호출 시 타이머 리셋 ④ 마지막 인자로 호출됨
- `vi.advanceTimersByTime(ms)`로 시간을 전진시킨다 — `setTimeout` 실제 대기 금지
- 콜백 검증은 `vi.fn()` 목 함수의 호출 횟수·인자로 한다
- 전체 테스트가 1초 안에 끝나는지 확인

## 예시

```ts
it('대기 중 재호출하면 타이머가 리셋된다', () => {
  const fn = vi.fn();
  const debounced = debounce(fn, 300);
  debounced('a');
  vi.advanceTimersByTime(200);
  debounced('b');              // 리셋
  vi.advanceTimersByTime(200); // 총 400ms지만 리셋 후 200ms
  expect(fn).not.toHaveBeenCalled();
  vi.advanceTimersByTime(100);
  expect(fn).toHaveBeenCalledWith('b');
});
```

## 힌트

- 가짜 타이머의 본질은 "시간을 데이터로 만든 것"이다. 흐르는 시간을 기다리는 대신 원하는 지점으로 점프한다.

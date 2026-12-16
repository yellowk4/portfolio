---
day: 61
week: 9
kind: daily
title: "커스텀 훅 테스트: useFetch, useForm"
pass: "취소와 에러 경로 포함"
---

## 문제

컴포넌트 없이 훅만 따로 테스트한다. `renderHook`으로 4주차 useFetch와 5주차 useForm을 검증하되, 성공 경로보다 취소·에러 경로를 집중적으로 다룬다.

## 요구사항

- `renderHook`과 `act`로 훅을 실행·조작한다
- useFetch: ① 성공 시 data 설정 ② 실패 시 error 설정 ③ URL 변경 시 이전 요청 취소(늦은 응답이 무시됨) ④ unmount 후 상태 변경 없음
- useForm: ① handleChange로 값 갱신 ② blur 후 에러 노출 ③ invalid 제출 시 onSubmit 미호출 + 전 필드 touched ④ valid 제출 시 onSubmit이 값과 함께 호출
- 비동기 검증은 `waitFor`로 — 임의의 setTimeout 대기 금지

## 예시

```ts
it('URL이 바뀌면 이전 응답을 무시한다', async () => {
  const { result, rerender } = renderHook(({ url }) => useFetch(url), {
    initialProps: { url: '/slow' },
  });
  rerender({ url: '/fast' });
  await waitFor(() => expect(result.current.data).toEqual(fastData));
  // slow 응답이 늦게 와도 data는 fastData 유지
});
```

## 힌트

- 훅 테스트가 어렵게 느껴지면 훅이 너무 많은 일을 한다는 신호일 수 있다 — 테스트는 설계 감사다.

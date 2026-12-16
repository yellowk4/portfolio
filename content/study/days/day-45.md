---
day: 45
week: 7
kind: daily
title: "loading, error 파일과 Suspense로 단계별 표시"
pass: "느린 영역만 따로 로딩"
---

## 문제

페이지 전체가 가장 느린 데이터를 기다리게 하지 말고, 빠른 부분은 먼저 보여주고 느린 영역만 따로 로딩시킨다. App Router의 `loading.tsx`, `error.tsx` 파일 규칙과 `<Suspense>`를 쓴다.

## 요구사항

- 빠른 데이터(0.2초)와 느린 데이터(2초)를 반환하는 조회 함수 두 개를 만든다
- `loading.tsx`: 라우트 진입 시 페이지 수준 로딩 화면
- 느린 영역 컴포넌트를 `<Suspense fallback={…}>`로 감싸, 빠른 내용이 먼저 보이고 느린 영역만 스켈레톤이 뜨게 한다
- `error.tsx`로 라우트 수준 에러 화면 + reset 버튼 (조회 함수에 실패 스위치를 심어 확인)
- 두 방식의 차이(페이지 전체 대기 vs 영역별 대기)를 화면 녹화나 글로 기록한다

## 예시

```tsx
export default async function Page() {
  const quick = await getQuickStats(); // 빠른 건 기다렸다 바로
  return (
    <>
      <Stats data={quick} />
      <Suspense fallback={<ChartSkeleton />}>
        <SlowChart />  {/* 2초짜리는 이 안에서 따로 */}
      </Suspense>
    </>
  );
}
```

## 힌트

- Suspense가 동작하려면 "느린 await"가 Suspense **안쪽** 컴포넌트에 있어야 한다. 바깥에서 await하면 전체가 기다린다 — 이 차이를 직접 재현해 보는 것이 오늘의 핵심.

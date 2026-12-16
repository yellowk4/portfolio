---
day: 40
week: 6
kind: daily
title: "에러 바운더리와 공통 에러 화면"
pass: "한 컴포넌트 오류가 전체를 죽이지 않음"
---

## 문제

렌더링 중 한 컴포넌트가 던진 에러는 기본적으로 앱 전체를 하얗게 만든다. 에러를 구역 단위로 가두는 ErrorBoundary를 만들어, 고장난 위젯 자리에만 에러 화면이 나오게 한다.

## 요구사항

- 클래스 컴포넌트로 ErrorBoundary를 구현한다 (`getDerivedStateFromError`, `componentDidCatch` — 아직 훅으로는 못 만든다)
- fallback UI를 props로 주입받고, [다시 시도]를 누르면 해당 구역을 다시 렌더한다
- 일부러 에러를 던지는 `BuggyWidget`(버튼 클릭 시 N% 확률로 렌더 에러)을 만들어 시험한다
- 위젯 3개 중 1개가 죽어도 나머지 2개는 정상 동작 — 바운더리를 어느 단위로 감쌀지가 설계다
- 이벤트 핸들러 안의 에러는 바운더리에 잡히지 않음을 확인하고 주석으로 기록한다

## 예시

```tsx
<Dashboard>
  <ErrorBoundary fallback={<WidgetError />}><SalesWidget /></ErrorBoundary>
  <ErrorBoundary fallback={<WidgetError />}><BuggyWidget /></ErrorBoundary>
</Dashboard>
// BuggyWidget이 죽어도 SalesWidget은 살아 있다
```

## 힌트

- [다시 시도]는 바운더리의 에러 상태를 리셋하면 된다. 자식의 상태까지 초기화하려면 `key`를 바꾸는 기법이 있다.
- "어디까지 한 바운더리로 묶나"의 기준은 '같이 죽어도 되는 단위'다.

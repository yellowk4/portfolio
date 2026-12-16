---
day: 24
week: 4
kind: daily
title: "useLocalStorage: 탭 간 동기화 포함"
pass: "다른 탭에서 바꾸면 반영"
---

## 문제

`useState`처럼 쓰지만 값이 localStorage에 저장되는 `useLocalStorage(key, initial)`를 만든다. 같은 사이트를 두 탭에 열고 한쪽에서 바꾸면 다른 탭에도 반영되어야 한다.

## 요구사항

- 반환 형태는 `useState`와 동일: `[value, setValue]`
- 첫 렌더에 저장된 값이 있으면 그 값으로, 없으면 `initial`로 시작한다
- 값 변경 시 JSON으로 직렬화해 저장한다 (객체도 지원)
- 다른 탭에서 같은 키가 바뀌면 `storage` 이벤트를 받아 상태를 갱신한다
- 저장이 막힌 환경(시크릿 모드 등)에서도 에러 없이 state로만 동작한다

## 예시

```tsx
const [theme, setTheme] = useLocalStorage('theme', 'light');

// 탭 A에서 setTheme('dark') →
// 탭 B의 theme도 'dark'로 바뀐다 (storage 이벤트)
```

## 힌트

- `storage` 이벤트는 "다른 탭"에서 바꿨을 때만 온다 — 내 탭의 변경은 setValue가 책임진다. 이 비대칭을 모르면 한참 헤맨다.
- 이벤트 리스너 등록과 해제는 `useEffect`의 클린업 짝으로.

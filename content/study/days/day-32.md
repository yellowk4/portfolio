---
day: 32
week: 5
kind: daily
title: "Context로 테마와 로그인 상태 공유"
pass: "값이 바뀔 때 필요한 곳만 리렌더"
---

## 문제

props를 여러 단계 내려보내지 않고 트리 어디서나 읽을 수 있도록, 테마(라이트/다크)와 로그인 상태를 Context로 공유한다. 단, Context는 값이 바뀌면 구독자 전원이 리렌더되므로 "쪼개기"가 오늘의 진짜 과제다.

## 요구사항

- ThemeContext와 AuthContext를 **별도로** 만든다 (테마 변경이 로그인 구독자를 리렌더시키면 안 됨)
- 각 Provider에서 전달하는 value 객체가 렌더마다 새로 만들어지지 않게 한다
- `useTheme()`, `useAuth()` 훅으로 감싸고, Provider 밖에서 쓰면 명확한 에러를 던진다
- 콘솔 로그로 "테마 토글 시 테마 구독 컴포넌트만 리렌더"를 확인한다

## 예시

```tsx
function Header() {
  const { theme, toggle } = useTheme(); // AuthContext 변경에는 반응하지 않음
  return <button onClick={toggle}>{theme === 'dark' ? '라이트로' : '다크로'}</button>;
}
```

## 힌트

- value 고정은 `useMemo`로. 의존성에 무엇을 넣어야 하는지가 복습 포인트다.
- "Provider 밖 사용 에러"는 Context 기본값을 `null`로 두고 훅에서 검사하면 된다 — 사용처 실수를 컴파일이 아닌 런타임 어디에서 잡을지의 설계다.

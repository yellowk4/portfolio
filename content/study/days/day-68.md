---
day: 68
week: 10
kind: daily
title: "전역 상태 스토어 직접 구현(useSyncExternalStore)"
pass: "선택한 값이 바뀔 때만 리렌더"
---

## 문제

Zustand 같은 라이브러리가 하는 일을 직접 만든다. React 바깥에 상태를 두고, `useSyncExternalStore`로 구독하되, 컴포넌트가 **선택한 조각이 바뀔 때만** 리렌더되는 selector를 지원한다.

## 요구사항

- `createStore(initialState)`: `getState`, `setState`, `subscribe`를 가진 스토어 생성 (React와 무관한 순수 JS)
- `useStore(store, selector)` 훅: selector 결과가 바뀔 때만 리렌더
- 장바구니 스토어로 검증: 수량만 보는 헤더 배지와 목록 전체를 보는 페이지를 만들고, 다른 필드 변경 시 배지가 리렌더되지 **않음**을 콘솔로 확인
- setState는 부분 갱신 지원: `setState({ count: 1 })`이 나머지 필드를 보존
- React 18의 `useSyncExternalStore`를 직접 사용한다 (useState + useEffect 구독 방식과의 차이를 한 줄 기록)

## 예시

```ts
const cartStore = createStore({ items: [], coupon: null });

// 헤더 배지 — items.length만 구독
const count = useStore(cartStore, (s) => s.items.length);
// coupon이 바뀌어도 이 컴포넌트는 리렌더되지 않는다
```

## 힌트

- 스토어의 뼈대는 "값 + 리스너 Set + 바뀌면 전원 호출" 세 줄이다. 어려운 건 React 연결이 아니라 selector 비교 시점이다.
- `useSyncExternalStore(subscribe, () => selector(getState()))` 형태에서 selector 결과가 매번 새 객체면 무한 리렌더가 난다 — 원시값 선택부터 시작하자.

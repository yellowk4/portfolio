---
day: 23
week: 4
kind: daily
title: "useDebounce로 검색창 만들기"
pass: "입력을 멈춘 뒤 한 번만 요청"
---

## 문제

1주차의 debounce를 React 세계로 옮긴다. 값이 바뀌고 ms 동안 조용하면 그때의 값을 돌려주는 `useDebounce(value, ms)` 훅을 만들고, 검색창에 적용한다.

## 요구사항

- `const debounced = useDebounce(keyword, 300)` 형태로 사용한다
- 입력 중에는 요청하지 않고, 입력을 멈춘 뒤 300ms가 지나면 검색 함수가 **한 번만** 호출된다
- 컴포넌트가 사라질 때 대기 중인 타이머가 정리된다 (메모리 누수 방지)
- 검색 요청은 가짜 API로 대체하고, 호출 시각을 콘솔에 찍어 확인한다

## 예시

```tsx
const [keyword, setKeyword] = useState('');
const debounced = useDebounce(keyword, 300);

useEffect(() => {
  if (debounced) search(debounced); // "리액트" 타이핑 → 멈춘 뒤 1회만
}, [debounced]);
```

## 힌트

- 구조는 단순하다: `useEffect`에서 `setTimeout`, 클린업에서 `clearTimeout`. 값이 바뀔 때마다 effect가 다시 돌며 이전 타이머를 지우는 흐름을 그림으로 그려 보자.
- 1주차 debounce와 "타이머 리셋" 아이디어는 같고, 보관 장소가 클로저에서 React의 생명주기로 바뀌었을 뿐이다.

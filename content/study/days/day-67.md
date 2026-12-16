---
day: 67
week: 10
kind: daily
title: "디자인 토큰과 Button 변형(크기, 색, 상태)"
pass: "변형이 타입으로 제한됨"
---

## 문제

색·간격·글자 크기를 토큰(이름 붙은 값)으로 정의하고, 그 토큰만 쓰는 Button 컴포넌트를 만든다. 변형(variant, size)은 아무 문자열이 아니라 타입으로 제한된 목록이어야 한다.

## 요구사항

- 토큰을 CSS 변수로 정의: 색(primary/danger/muted…), 크기 2~3단계 — 컴포넌트에 생값(#2563eb, 13px) 금지
- `variant: 'primary' | 'secondary' | 'danger'`, `size: 'sm' | 'md' | 'lg'`를 타입으로 선언 — 오타는 컴파일 에러
- 상태 스타일 포함: hover, focus-visible(키보드 포커스 링), disabled, loading(스피너 + 클릭 차단)
- variant × size 조합을 한눈에 보는 쇼케이스 화면을 만든다
- 다크 모드: 토큰 값 교체만으로 전체 버튼이 바뀌는지 확인 (컴포넌트 수정 0줄)

## 예시

```tsx
<Button variant="danger" size="sm" loading>삭제</Button>
<Button variant="dange">…</Button> // 컴파일 에러
```

## 힌트

- variant → 클래스 매핑은 `Record<Variant, string>` 객체가 깔끔하다. 타입 덕에 변형을 추가하면 매핑 누락을 컴파일러가 알려 준다.
- "토큰 교체만으로 다크 모드"는 이 포트폴리오 사이트도 쓰는 방식이다 — Tailwind v4 노트 참고.

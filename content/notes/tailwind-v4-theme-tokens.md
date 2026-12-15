---
title: Tailwind v4의 @theme — 설정 파일 없이 CSS에서 토큰 관리하기
summary: Tailwind v4는 tailwind.config.js 대신 CSS의 @theme 블록으로 디자인 토큰을 정의한다. 이 포트폴리오에 적용하면서 정리한 내용.
date: 2026-12-15
tags: [Tailwind, CSS, 디자인 토큰]
---

이 포트폴리오 사이트를 만들면서 Tailwind v4의 토큰 방식을 처음 제대로 써 봤다. v3까지의 `tailwind.config.js`가 사라지고, CSS 파일 안의 `@theme` 블록이 그 자리를 대신한다.

## 핵심: CSS 변수가 곧 유틸리티 클래스가 된다

```css
@theme {
  --color-surface: #fdfdfc;
  --color-ink: #1a1a18;
  --color-accent: #2563eb;
}
```

이렇게 선언하면 `bg-surface`, `text-ink`, `border-accent` 같은 유틸리티 클래스가 자동으로 생긴다. 별도 설정 파일도, 플러그인도 필요 없다.

## 다크 모드는 변수 교체만으로

`@theme`에 선언한 값은 결국 CSS 변수라서, 미디어 쿼리 안에서 값만 다시 할당하면 다크 모드가 끝난다.

```css
@media (prefers-color-scheme: dark) {
  :root {
    --color-surface: #141412;
    --color-ink: #ebebe6;
  }
}
```

컴포넌트 쪽 코드는 `bg-surface` 그대로다. `dark:bg-zinc-900` 같은 클래스를 화면마다 반복해서 붙일 필요가 없고, 색을 바꿀 때 수정 지점이 CSS 한 곳이라는 점이 가장 큰 장점이다. 어드민 개발에서 상태 값·라벨을 상수 한 곳에서 파생시키던 "단일 원천" 원칙이 스타일에도 그대로 적용되는 셈이다.

## 주의한 점

- `@theme` 안의 변수는 **네임스페이스가 역할을 결정**한다. `--color-*`는 색 유틸리티, `--font-*`는 폰트 패밀리 유틸리티가 된다. 아무 이름이나 쓰면 유틸리티가 생성되지 않는다.
- 다크 모드 값 재할당은 `@theme`이 아니라 일반 `:root` 셀렉터에서 해야 한다. `@theme`은 "토큰 정의", `:root` 재할당은 "런타임 값 교체"로 역할이 다르다.

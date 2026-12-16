---
day: 27
week: 4
kind: mini
title: "미니 프로젝트: 이번 주 훅을 한 화면에 모은 데모 페이지"
pass: "훅마다 사용 예시 1개"
---

## 문제

이번 주에 만든 훅 전부(useToggle, useCounter, usePrevious, useDebounce, useLocalStorage, useFetch, useClickOutside)를 실제로 쓰는 데모 페이지를 만든다. 훅을 "만들 줄 아는 것"과 "조합해 쓰는 것"의 간격을 메우는 과제다.

## 요구사항

- 훅마다 독립된 데모 섹션 1개 (제목 + 동작하는 예시 + 두 줄 설명)
- 최소 한 섹션은 훅 2개 이상을 조합한다 (예: useDebounce + useFetch로 실시간 검색)
- 각 훅은 별도 파일로 분리하고 데모 페이지는 import만 한다
- 콘솔 에러·경고 0개

## 예시

구성 예:

```text
1. 테마 토글 (useToggle + useLocalStorage)
2. 수량 선택기 (useCounter + usePrevious로 증감 방향 표시)
3. 실시간 검색 (useDebounce + useFetch)
4. 프로필 드롭다운 (useClickOutside)
```

## 힌트

- 조합 섹션에서 훅 호출 순서나 의존성 배열 문제가 드러난다. 경고가 나오면 지우지 말고 원인을 적어 두자 — 그 기록이 이번 주 최고의 산출물이다.

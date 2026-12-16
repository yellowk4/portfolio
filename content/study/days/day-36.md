---
day: 36
week: 6
kind: daily
title: "목록 조회: 로딩 스켈레톤, 빈 상태, 에러 재시도"
pass: "네 가지 상태가 모두 보임"
---

## 문제

실무 목록 화면의 뼈대를 만든다. 데이터가 "있다"만 생각하면 안 되고, 로딩 중·비어 있음·실패의 세 상태를 각각 설계해야 한다. 가짜 API에 지연·빈 응답·실패를 심어 네 상태를 전부 눈으로 확인한다.

## 요구사항

- 로딩: 실제 목록과 같은 높이의 스켈레톤(회색 뼈대) 표시 — 스피너 금지
- 빈 상태: "아직 항목이 없습니다" + 사용자가 할 수 있는 다음 행동 안내
- 에러: 원인 한 줄 + [다시 시도] 버튼, 누르면 재요청
- 성공: 목록 렌더링
- 가짜 API가 `?state=empty|error|slow` 같은 스위치로 각 상태를 재현할 수 있어야 한다

## 예시

```tsx
if (loading) return <ListSkeleton rows={5} />;
if (error) return <ErrorBox message={error.message} onRetry={refetch} />;
if (items.length === 0) return <EmptyState />;
return <ItemList items={items} />;
```

## 힌트

- 네 상태의 분기 순서에도 이유가 있다 — 로딩 중인데 이전 에러가 보이면 안 된다.
- 스켈레톤 높이를 실제 행과 맞추면 로드 완료 때 화면이 덜컹이지 않는다 (8주차 CLS와 연결).

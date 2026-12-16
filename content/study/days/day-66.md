---
day: 66
week: 10
kind: daily
title: "합성 컴포넌트 패턴으로 Tabs 만들기"
pass: "사용처에서 구조를 자유롭게 배치"
---

## 문제

props가 계속 불어나는 거대 컴포넌트(`<Tabs items={…} renderContent={…} rightSlot={…}/>`) 대신, 작은 부품을 조립해 쓰는 합성 컴포넌트(compound component) 패턴으로 Tabs를 만든다.

## 요구사항

- 부품: `<Tabs>`(상태 보유) `<Tabs.List>` `<Tabs.Tab value>` `<Tabs.Panel value>`
- 부품 간 상태 공유는 Context로 — 사용처는 value만 맞추면 된다
- 사용처가 구조를 자유롭게 바꿀 수 있어야 한다: 탭 사이에 배지 넣기, 목록 오른쪽에 버튼 두기 등을 props 추가 **없이**
- 키보드 접근성: 방향키로 탭 이동, 선택된 탭에 `aria-selected`, 패널 연결(`aria-controls`)
- 같은 Tabs로 두 군데 이상, 서로 다른 배치로 사용해 본다

## 예시

```tsx
<Tabs defaultValue="info">
  <Tabs.List>
    <Tabs.Tab value="info">정보</Tabs.Tab>
    <Tabs.Tab value="review">리뷰 <Badge>12</Badge></Tabs.Tab>
    <button className="ml-auto">새로고침</button>  {/* props 없이 끼어듦 */}
  </Tabs.List>
  <Tabs.Panel value="info">…</Tabs.Panel>
  <Tabs.Panel value="review">…</Tabs.Panel>
</Tabs>
```

## 힌트

- 판단 기준: 옵션이 늘 때마다 **부모의 props가 느는가, 자식 배치가 바뀌는가**. 전자가 거대 컴포넌트, 후자가 합성이다.
- 5주차 Context 쪼개기 감각이 그대로 쓰인다 — 이번엔 전역이 아니라 컴포넌트 범위 Context다.

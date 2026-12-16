---
day: 11
week: 2
kind: daily
title: "이벤트 위임으로 동적 목록 클릭 처리"
pass: "리스너 1개로 추가, 삭제 동작"
---

## 문제

항목마다 버튼에 리스너를 다는 대신, 부모 요소 하나에만 리스너를 달아 자식들의 클릭을 처리한다(이벤트 위임). 나중에 추가된 항목도 리스너 없이 동작하는 것이 포인트다.

## 요구사항

- `<ul>`에 클릭 리스너를 **1개만** 등록한다
- "추가" 버튼을 누르면 새 `<li>`(텍스트 + 삭제 버튼)가 목록에 생긴다
- 각 항목의 삭제 버튼을 누르면 그 항목만 사라진다 — 새로 추가된 항목도 포함
- 어떤 동작인지 구분은 `data-action` 속성으로 한다 (클래스 이름 분기 금지)

## 예시

```html
<ul id="list">
  <li>항목 1 <button data-action="remove">삭제</button></li>
</ul>
```

```js
list.addEventListener('click', (e) => {
  const action = e.target.dataset.action;
  if (action === 'remove') { /* e.target에서 가장 가까운 li를 찾아 제거 */ }
});
```

## 힌트

- 클릭된 것이 버튼 안의 아이콘일 수도 있다. `e.target.closest('[data-action]')`으로 올라가며 찾는 습관을 들이자.
- "왜 새 항목에 리스너를 안 달아도 되지?"에 답할 수 있어야 한다 — 답은 이벤트 버블링.

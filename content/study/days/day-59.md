---
day: 59
week: 9
kind: daily
title: "로그인 폼 컴포넌트 테스트(Testing Library)"
pass: "사용자 동작 기준으로 작성"
---

## 문제

5주차 로그인 폼을 Testing Library로 테스트한다. 원칙은 하나다 — 내부 구현(state 이름, 함수명)이 아니라 **사용자가 보고 하는 행동**(화면의 글자를 보고, 입력하고, 클릭한다)으로 검증한다.

## 요구사항

- 조회는 접근성 기준 쿼리 우선: `getByRole`, `getByLabelText` (CSS 선택자·testid는 최후 수단)
- 입력·클릭은 `userEvent`로 (fireEvent보다 실제 사용자 동작에 가깝다)
- 시나리오 5개: ① 잘못된 이메일 입력 후 blur → 에러 표시 ② 에러 수정 → 에러 사라짐 ③ 유효하지 않으면 제출 버튼 비활성 ④ 유효한 제출 → onSubmit이 입력값과 함께 호출 ⑤ 제출 중 버튼 비활성
- 구현 상수(state 변수명 등)를 바꿔도 테스트가 깨지지 않음을 확인해 본다

## 예시

```tsx
it('잘못된 이메일에서 벗어나면 에러를 보여준다', async () => {
  render(<LoginForm onSubmit={vi.fn()} />);
  await userEvent.type(screen.getByLabelText('이메일'), 'abc');
  await userEvent.tab();
  expect(screen.getByText('이메일 형식이 올바르지 않습니다')).toBeInTheDocument();
});
```

## 힌트

- `getByRole('button', { name: '로그인' })`이 잘 안 잡히면 마크업의 접근성이 부족하다는 신호다 — 테스트가 접근성 검사까지 겸한다.

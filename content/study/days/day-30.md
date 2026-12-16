---
day: 30
week: 5
kind: daily
title: "useForm 훅 직접 구현(값, 에러, 터치 상태)"
pass: "폼 2개에서 재사용"
---

## 문제

어제 로그인 폼에서 분리해 둔 값·에러·터치 상태 관리를 범용 훅 `useForm({ initialValues, validate })`으로 묶는다. 폼이 두 개여도 같은 훅으로 돌아가야 진짜 재사용이다.

## 요구사항

- 반환: `{ values, errors, touched, handleChange, handleBlur, handleSubmit, isValid }`
- `validate(values)`는 에러 객체를 돌려주는 사용자 정의 함수로 주입받는다
- `handleSubmit(onSubmit)`은 전체 검증을 통과했을 때만 `onSubmit(values)`를 호출하고, 실패 시 모든 필드를 touched로 만들어 에러를 드러낸다
- 로그인 폼(어제 것 리팩터링)과 회원 정보 폼(필드 3개 이상), 두 곳에 적용한다

## 예시

```tsx
const form = useForm({
  initialValues: { email: '', password: '' },
  validate: (v) => {
    const e: Record<string, string> = {};
    if (!v.email.includes('@')) e.email = '이메일 형식이 아닙니다';
    return e;
  },
});

<input name="email" value={form.values.email}
  onChange={form.handleChange} onBlur={form.handleBlur} />
```

## 힌트

- `handleChange`가 `e.target.name`으로 어느 필드인지 알아내게 하면 필드 수와 무관해진다 — 이것이 재사용의 열쇠.
- 제네릭 `useForm<T>`로 values 타입을 보존하면 3주차 학습이 그대로 이어진다.

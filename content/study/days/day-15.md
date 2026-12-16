---
day: 15
week: 3
kind: daily
title: "API 응답 타입 설계: 성공, 실패를 구분된 유니온으로"
pass: "any 0개, 분기마다 타입이 좁혀짐"
---

## 문제

API 응답을 "성공이면 데이터가 있고, 실패면 에러 정보가 있다"로 정확히 표현하는 타입 `ApiResponse<T>`를 설계한다. 성공/실패를 공통 필드(`ok`)로 구분하는 구분된 유니온(discriminated union)을 쓴다.

## 요구사항

- 성공: `{ ok: true; data: T }`, 실패: `{ ok: false; error: { code: string; message: string } }`
- `if (res.ok)` 분기 안에서는 `res.data`에, else 안에서는 `res.error`에 **에러 없이** 접근되어야 한다
- 실패 분기에서 `res.data`에 접근하면 컴파일 에러가 나야 한다
- 이 타입으로 사용자 목록 응답 `ApiResponse<User[]>`을 처리하는 함수를 하나 작성한다
- `any`, `as` 캐스팅 금지

## 예시

```ts
function render(res: ApiResponse<User[]>) {
  if (res.ok) {
    return res.data.map((u) => u.name); // data: User[] 로 좁혀짐
  }
  return `오류: ${res.error.message}`;  // error 접근 가능
}
```

## 힌트

- 유니온을 좁히는 건 if문 안의 `res.ok === true`라는 **값 비교**다. 타입스크립트가 이를 어떻게 추적하는지 에디터에서 hover로 확인해 보자.

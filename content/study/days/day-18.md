---
day: 18
week: 3
kind: daily
title: "타입 가드와 unknown 다루기: 외부 JSON 검증 함수"
pass: "검증 통과 후에만 필드 접근 가능"
---

## 문제

외부에서 온 JSON은 믿을 수 없으므로 타입이 `unknown`이다. `unknown` 값이 `User` 모양인지 런타임에 검사하고, 통과하면 타입까지 좁혀 주는 타입 가드 `isUser(value): value is User`를 작성한다.

## 요구사항

- `User = { id: number; name: string; email?: string }` 기준으로 검사한다
- 필드 누락, 타입 불일치(`id`가 문자열 등), `null`, 배열 입력을 모두 걸러낸다
- 선택 필드 `email`은 "없거나, 있으면 문자열"일 때 통과
- 가드 통과 전에는 `value.id` 접근이 컴파일 에러, 통과 후에는 정상 접근
- 배열 버전 `isUserArray`도 작성한다

## 예시

```ts
const raw: unknown = JSON.parse(responseText);

if (isUser(raw)) {
  console.log(raw.name.toUpperCase()); // raw: User로 좁혀짐
} else {
  console.log('형식이 올바르지 않습니다');
}

isUser({ id: '1', name: '김' }); // false — id가 문자열
isUser(null);                    // false
```

## 힌트

- 첫 관문은 "객체인가"다: `typeof value === 'object' && value !== null`.
- 그다음 각 필드는 `'id' in value`로 존재를 확인한 뒤 `typeof`로 검사한다. 이 순서가 어긋나면 컴파일러가 막아 줄 것이다.

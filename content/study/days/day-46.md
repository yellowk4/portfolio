---
day: 46
week: 7
kind: daily
title: "서버 액션으로 댓글 작성 폼"
pass: "작성 후 목록이 자동 갱신"
---

## 문제

API 라우트를 따로 만들지 않고, 폼 제출을 서버 함수로 직접 처리하는 서버 액션(`'use server'`)으로 댓글 작성을 구현한다. 저장 후 목록이 자동으로 새로 그려지는 흐름까지 완성한다.

## 요구사항

- 댓글 목록은 서버 컴포넌트가 조회해 렌더링한다 (저장소는 파일 또는 메모리 배열)
- `<form action={addComment}>` 형태로 서버 액션을 연결한다
- 액션 안에서 입력 검증(빈 내용 거부) 후 저장하고 `revalidatePath`로 목록을 갱신한다
- JavaScript를 끈 상태에서도 폼이 동작하는지 확인해 본다 (서버 액션의 특징)
- 전송 중 버튼 비활성화(`useFormStatus` 또는 pending 상태) 처리

## 예시

```tsx
// actions.ts
'use server';
export async function addComment(formData: FormData) {
  const text = String(formData.get('text') ?? '').trim();
  if (!text) return;
  await saveComment(text);
  revalidatePath('/posts/1');
}
```

## 힌트

- "클라이언트에서 서버 함수를 import해서 폼에 꽂는다"는 모델 자체가 새로운 부분이다. 네트워크 탭에서 제출 시 실제로 무엇이 오가는지 들여다보자.

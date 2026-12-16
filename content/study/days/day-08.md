---
day: 8
week: 2
kind: daily
title: "Promise.all, Promise.race 직접 구현"
pass: "하나가 실패하면 전체 reject"
---

## 문제

내장 `Promise.all`과 `Promise.race`를 쓰지 않고 같은 동작을 하는 `myAll(promises)`, `myRace(promises)`를 작성한다. Promise가 "언제 결정되는지"를 코드로 직접 다뤄 보는 문제다.

## 요구사항

- `myAll`: 전부 성공하면 **입력 순서대로** 결과 배열을 resolve, 하나라도 실패하면 그 즉시 reject
- `myRace`: 성공이든 실패든 가장 먼저 결정된 결과를 그대로 따른다
- 배열에 Promise가 아닌 일반 값이 섞여 있어도 동작한다
- 빈 배열: `myAll([])`은 `[]`로 resolve (race는 영원히 대기 — 원래 그렇다)

## 예시

```js
const delay = (ms, v) => new Promise((res) => setTimeout(() => res(v), ms));

await myAll([delay(300, 'a'), delay(100, 'b'), 'c']);
// → ['a', 'b', 'c']  ← 완료 순서(b가 먼저)가 아니라 입력 순서

await myRace([delay(300, 'slow'), delay(100, 'fast')]);
// → 'fast'

myAll([delay(100, 'a'), Promise.reject(new Error('실패'))]);
// → 즉시 reject(Error: 실패)
```

## 힌트

- `myAll`의 핵심은 두 가지다: 완료 개수 세기, 그리고 결과를 `results[i] = value`처럼 **자기 자리**에 넣기.
- 일반 값 처리는 `Promise.resolve(p)`로 감싸면 한 줄로 끝난다.

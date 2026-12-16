---
day: 19
week: 3
kind: daily
title: "이벤트 에미터에 타입 입히기: 이벤트 이름별 페이로드"
pass: "이름과 페이로드 불일치 시 에러"
---

## 문제

이벤트 이름마다 전달 데이터(페이로드) 타입이 다른 이벤트 에미터를 만든다. `emit('login', …)`에는 로그인 정보만, `emit('logout')`에는 아무것도 못 넘기게 타입으로 강제한다.

## 요구사항

- 이벤트 맵을 제네릭으로 받는 `TypedEmitter<Events>`를 구현한다 (`on`, `off`, `emit`)
- `emit` 호출 시 이벤트 이름은 맵의 키로 제한된다 — 오타는 컴파일 에러
- 페이로드 타입이 틀리면 컴파일 에러
- `on`의 콜백 인자 타입이 자동으로 추론된다 (명시 없이 hover로 확인)

## 예시

```ts
type AppEvents = {
  login: { userId: number };
  logout: undefined;
  message: string;
};

const emitter = new TypedEmitter<AppEvents>();

emitter.on('login', (p) => console.log(p.userId)); // p: { userId: number }
emitter.emit('login', { userId: 1 });  // OK
emitter.emit('login', { id: 1 });      // 컴파일 에러 — 페이로드 불일치
emitter.emit('logni', undefined);      // 컴파일 에러 — 없는 이벤트
```

## 힌트

- 메서드 시그니처는 `on<K extends keyof Events>(name: K, cb: (payload: Events[K]) => void)` 꼴이 된다.
- 내부 저장소는 `Map<keyof Events, Set<Function>>` 정도로 두고, 타입 안전은 바깥 시그니처가 책임지게 하자.

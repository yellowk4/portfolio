---
day: 60
week: 9
kind: daily
title: "API 모킹(MSW)으로 목록 성공, 실패 테스트"
pass: "에러 재시도 흐름까지 검증"
---

## 문제

fetch 함수를 직접 목으로 바꾸는 대신, 네트워크 층에서 응답을 가로채는 MSW(Mock Service Worker)로 6주차 목록 화면의 성공·실패·재시도를 테스트한다.

## 요구사항

- MSW 핸들러로 목록 API의 성공 응답을 기본 등록한다
- 시나리오: ① 성공 → 항목이 화면에 보임 ② 빈 응답 → 빈 상태 문구 ③ 500 응답 → 에러 화면과 [다시 시도] 버튼 ④ 실패 후 재시도 클릭 → 성공 응답으로 교체해 목록 표시
- 특정 테스트에서만 `server.use(…)`로 실패 응답을 덮어쓴다
- 로딩 상태 검증: 응답 전 스켈레톤 존재 → `findBy*`로 완료 대기
- 컴포넌트 코드는 테스트 때문에 한 줄도 바뀌지 않아야 한다

## 예시

```ts
it('실패 후 다시 시도하면 목록이 보인다', async () => {
  server.use(http.get('/api/items', () => HttpResponse.error()));
  render(<ItemListPage />);
  await userEvent.click(await screen.findByRole('button', { name: '다시 시도' }));
  server.resetHandlers(); // 기본(성공) 핸들러로 복귀
  expect(await screen.findByText('키보드')).toBeInTheDocument();
});
```

## 힌트

- fetch 목과의 차이를 한 줄로 기록해 두자: MSW는 "컴포넌트가 진짜 fetch를 부른다"는 사실을 유지한 채 응답만 바꾼다.

---
title: Next.js에서 DB 없이 마크다운으로 콘텐츠 운영하기
summary: 이 사이트의 프로젝트·노트 메뉴 구조. md 파일 추가가 곧 글 등록이 되도록 gray-matter + generateStaticParams로 구성한 기록.
date: 2026-12-15
tags: [Next.js, 마크다운, 정적 생성]
---

이 사이트의 Projects와 Notes는 전부 리포지토리 안의 마크다운 파일이다. 글을 쓰려면 `content/notes/`에 `.md` 파일을 하나 추가하고 커밋·푸시하면 끝. DB도, 어드민 페이지도, CMS도 없다.

## 구조

```
content/
  projects/   # 프로젝트 소개 (frontmatter: title, period, skills, order …)
  notes/      # 지식·아이디어 기록 (frontmatter: title, date, tags …)
lib/
  content.ts  # fs로 md를 읽고 gray-matter로 메타/본문 분리
```

파일 맨 위 `---` 사이에 제목·날짜·태그 같은 메타 정보(frontmatter)를 적고, 그 아래에 본문을 쓴다. `gray-matter`가 이 둘을 분리해 준다.

## 왜 이 방식이 포트폴리오에 맞나

- **서버 컴포넌트에서 fs를 바로 쓸 수 있다.** API 라우트 없이 페이지 컴포넌트가 직접 파일을 읽는다. 이 코드는 빌드 시점에만 실행되고, 배포 결과물은 전부 정적 HTML이다.
- **`generateStaticParams`로 상세 페이지를 미리 만든다.** md 파일 목록에서 slug를 뽑아 넘기면 빌드 때 `/notes/글-이름` 페이지가 전부 생성된다. 요청 시점에 서버가 할 일이 없으니 Vercel 무료 플랜으로 충분하다.
- **글 작성 환경을 따로 안 만들어도 된다.** 평소 Obsidian에 쓰던 마크다운을 그대로 복사해 커밋하면 된다. 글 등록 = git 커밋이라 이력도 자동으로 남는다.

## 하나 걸렸던 것

Next.js 16의 동적 라우트에서 `params`가 Promise로 바뀌어서, 상세 페이지에서 `const { slug } = await params`로 받아야 한다. v14 시절 예제 코드를 그대로 쓰면 타입 에러가 난다.

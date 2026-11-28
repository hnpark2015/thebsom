# bsom

손그림 느낌의 미니멀 블로그/매거진. React + Vite 기반.

## 개발 서버 실행

```bash
npm install
npm run dev
```

## 새 글 추가하는 방법

1. `src/posts/` 폴더에 `.md` 파일을 하나 추가합니다. (파일명이 글의 slug, 즉 URL 경로가 됩니다)
2. 파일 맨 위에 아래 형식으로 메타 정보를 입력합니다.

```markdown
---
title: 글 제목
date: 2026-11-22
category: Journal
cover: /images/posts/example.jpg
excerpt: 목록에 보여질 한두 줄 요약
---

본문은 마크다운으로 자유롭게 작성합니다.
```

3. `cover`는 선택 사항입니다. 비워두면 카드에 연필 해칭 질감의 플레이스홀더가 표시됩니다.
4. 이미지 파일은 `public/images/posts/` 폴더에 넣고, `cover`나 본문 이미지 경로에 `/images/posts/파일명.jpg` 형태로 적으면 됩니다.
5. 저장하면 홈 목록에 날짜순(최신순)으로 자동 반영됩니다.

## 배포 (Vercel)

이 저장소를 Vercel에 연결하면 자동으로 빌드/배포됩니다. `vercel.json`에 SPA 라우팅을 위한 rewrite 설정이 포함되어 있습니다.

## 구조

```
src/
  posts/        마크다운 글 (여기에 .md 파일 추가)
  utils/posts.js 글 로딩 및 파싱
  components/   Header, Footer, Logo, PostRow, HandDrawnDivider 등 공용 컴포넌트
  pages/        Home(매거진 목록), PostDetail(글 상세), About
  styles/       전역 디자인 시스템 (색상, 폰트, 종이 질감)
```

나중에 쇼핑몰 기능을 추가할 때는 `src/App.jsx`에 `/shop`, `/product/:id` 같은 라우트를 추가하고, `pages/`에 페이지 컴포넌트를 만들면 됩니다. `PostRow` 같은 공용 컴포넌트 스타일을 그대로 재사용할 수 있도록 구조를 맞춰두었습니다.

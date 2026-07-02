# TECHNOVA — 미래 기술을 가장 쉽게

생성형 AI, 양자 컴퓨팅, 휴머노이드 로봇, 공간 컴퓨팅, 자율주행, 우주 기술을
초보자 눈높이에서 설명하는 한국어 웹사이트입니다.

**🌐 공개된 사이트: <https://majeongsu72-jpg.github.io/technova/>**

`main` 브랜치에 코드를 올리면(push) GitHub Actions가 자동으로 다시 배포합니다
(설정: `.github/workflows/deploy.yml`, 보통 1~2분 소요).

## 실행 방법 (이 두 줄이면 됩니다)

터미널(명령 프롬프트)을 이 폴더에서 열고:

```bash
npm install   # 처음 한 번만: 필요한 라이브러리 설치
npm run dev   # 개발 서버 실행
```

실행 후 터미널에 나오는 주소(보통 `http://localhost:5173`)를 브라우저로 열면 됩니다.
종료하려면 터미널에서 `Ctrl + C`.

## 배포용 파일 만들기

```bash
npm run build   # dist 폴더에 완성본 생성
```

`dist` 폴더를 Vercel, Netlify 같은 무료 호스팅에 올리면 인터넷에 공개할 수 있습니다.

## 사용된 기술

| 역할 | 기술 |
|---|---|
| 프론트엔드 프레임워크 | React 19 + TypeScript |
| 빌드 도구 | Vite |
| 스타일링 | Tailwind CSS v4 |
| 디자인 시스템 | CSS 디자인 토큰(`src/index.css`의 `@theme`) + 재사용 UI 컴포넌트 |
| 애니메이션 | Framer Motion |
| 3D 그래픽 | Three.js + React Three Fiber + drei |
| 아이콘 | lucide-react |

## 폴더 구조 안내

```
src/
├─ index.css          디자인 토큰(색·글꼴) — 여기 색을 바꾸면 사이트 전체가 바뀜
├─ App.tsx            페이지 전체 조립도
├─ data/              사이트의 모든 "내용"이 담긴 곳 (코드 몰라도 수정 가능!)
│  ├─ technologies.ts   6가지 기술 설명
│  ├─ glossary.ts       용어 사전
│  ├─ timeline.ts       연대기
│  └─ stack.ts          제작 기술 소개
├─ components/
│  ├─ ui/              재사용 부품 (카드, 배지, 아코디언, 카운터…)
│  ├─ Navbar.tsx       상단 메뉴 + 스크롤 진행바
│  ├─ Footer.tsx       하단 영역
│  └─ Hero3D.tsx       첫 화면의 3D 씬 (Three.js)
└─ sections/           페이지의 각 구역 (히어로, 기술 그리드, 타임라인…)
```

### 내용을 고치고 싶다면?

- **기술 설명·통계 수정** → `src/data/technologies.ts`
- **용어 추가** → `src/data/glossary.ts` 배열에 항목 추가
- **사이트 전체 색 바꾸기** → `src/index.css`의 `@theme` 안 색상 값 수정

파일을 저장하면 브라우저에 즉시 반영됩니다 (Vite의 HMR 기능).

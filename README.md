# 천지문 — 시선추적 기반 비문학 학습 서비스 랜딩페이지

> 정답을 넘어, 읽는 과정까지.

비주얼캠프 개발자 채용 과제로 구현한 천지문 랜딩페이지 및 SNS 인증 이벤트 신청 서비스입니다.

- **배포 URL:** https://cheonjimun-landing-one.vercel.app/
- **GitHub:** https://github.com/SeopE9611/cheonjimun-landing

본 프로젝트는 채용 평가를 위한 비공식 데모이며, 실제 이벤트 운영 및 개인정보 저장은 이루어지지 않습니다.

## 1. 기획 의도

### 타깃 사용자

- 핵심 타깃: 수능 국어 비문학을 준비하는 고등학생 및 N수생
- 보조 타깃: 문해력과 독해력 향상을 원하는 대학생 및 직장인

천지문의 차별점은 정답과 오답뿐만 아니라 시선추적 기술을 통해 읽는 과정도 살펴볼 수 있다는 점이라고 판단했습니다.

이를 중심으로 방문자가 서비스의 특징을 이해하고 앱 다운로드로 이어질 수 있도록 랜딩페이지를 구성했습니다.

### 이벤트 기획

**나의 독해 습관 SNS 인증 이벤트**

기존 천지문 앱에는 학습과 연동되는 챌린지가 존재하므로, 유사한 학습 챌린지를 추가하기보다 신규 사용자 유입을 유도하는 SNS 인증 이벤트를 기획했습니다.

앱에서 학습한 결과를 SNS에 공유하고 인증 게시물 URL을 제출하는 방식이며, 경품은 안정적인 학습 환경에 도움이 되는 스마트폰·태블릿 고정 거치대로 선정했습니다.

앱 다운로드를 주요 CTA로, 이벤트 참여를 보조 CTA로 구성했습니다.

## 2. 디자인 및 사용자 경험

### 디자인 콘셉트: Friendly EdTech

수험생에게 친근하면서도 성인 학습자에게 지나치게 유치하지 않은 디자인을 지향했습니다.

| 구분 | 색상 |
|---|---|
| Primary | #7956BE |
| Secondary | #EDE5FA |
| Accent | #D5E8B4 |
| Background | #FAF9FC |
| Foreground | #211D35 |
| Muted | #6B6478 |

보라색을 주요 행동과 학습 콘텐츠에 활용하고, 연두색은 학습 강조 요소와 이벤트 영역에 사용했습니다.

### 주요 디자인 결정

- 첫 화면에서 서비스의 정체성과 앱 다운로드 CTA를 명확하게 전달
- Hero, 서비스 소개, 학습 방식, 이벤트, 신청 폼으로 이어지는 정보 구조
- 강제 풀페이지 스크롤 대신 자연스러운 스크롤텔링 적용
- SVG 시선 이동 애니메이션과 재생 기능
- 문단 선택에 따라 설명이 변경되는 인터랙티브 체류 시간 그래프
- Sticky Header 및 현재 섹션 표시
- SNS 해시태그 복사 기능
- 모바일과 데스크톱을 고려한 반응형 레이아웃

서비스의 핵심 기술을 단순한 설명에 그치지 않고 시각적인 인터랙션을 통해 전달하고자 했습니다.

공식 이미지의 재사용 권한이 확인되지 않아 자체 SVG와 설명용 가상 데이터를 활용했습니다. 실제 앱 화면이나 실제 학습 분석 결과로 오인되지 않도록 구분했습니다.

## 3. 기술 스택

| 구분 | 기술 |
|---|---|
| Framework | Next.js 16.5.1, App Router |
| UI | React 19.3.1 |
| Language | TypeScript 5.x |
| Styling | Tailwind CSS 4.3.3, CSS |
| Runtime | Node.js 24.x 기준 |
| Package Manager | pnpm 12.28.0 |
| Code Quality | ESLint, TypeScript |
| Testing | Node.js 내장 테스트 러너 |
| CI | GitHub Actions |
| CD | Vercel |

별도의 애니메이션 및 테스트 라이브러리를 추가하지 않고 CSS Keyframes, SVG, Intersection Observer, React 상태 관리 및 Node.js 내장 기능을 활용했습니다.

## 4. 프로젝트 구조

    src/
    └── app/
        ├── _components/
        │   ├── site-shell.tsx
        │   ├── section-nav.tsx
        │   ├── hero.tsx
        │   ├── gaze-demo.tsx
        │   ├── service-intro.tsx
        │   ├── features.tsx
        │   ├── dwell-chart.tsx
        │   ├── event.tsx
        │   ├── hashtag-copy.tsx
        │   ├── application-form.tsx
        │   └── scroll-reveals.tsx
        ├── api/
        │   └── applications/
        │       └── route.ts
        ├── globals.css
        ├── layout.tsx
        └── page.tsx
    tests/
    └── applications.test.mjs
    .github/
    └── workflows/
        └── ci.yml

페이지와 정적인 콘텐츠는 Server Component를 기본으로 구성하고, 상태 관리와 브라우저 API가 필요한 영역만 Client Component로 분리했습니다.

각 컴포넌트의 역할을 명확하게 구분하여 페이지 구성과 인터랙션 구현을 독립적으로 확인할 수 있도록 했습니다.

## 5. 이벤트 신청 기능 및 API 설계

### 처리 흐름

    신청 폼 입력
        ↓
    브라우저 기본 유효성 검증
        ↓
    POST /api/applications
        ↓
    서버 입력값 및 요청 형식 검증
        ↓
    성공 또는 실패 응답
        ↓
    사용자 상태 메시지 표시

입력값은 FormData로 수집하고, 요청 처리 상태와 결과 메시지는 React 상태로 관리합니다.

useRef를 활용하여 요청 처리 중 동시 중복 제출을 방지합니다. 정상 응답 시 입력값을 초기화하고 실패 시에는 기존 입력값을 유지합니다.

### API Endpoint

`POST /api/applications`

Content-Type: `application/json`

### 요청 데이터

```json
{
  "nickname": "테스트",
  "email": "test@example.com",
  "channel": "instagram",
  "postUrl": "https://www.instagram.com/p/demo-post/",
  "confirmed": true
}
```

### 서버 검증 정책

| 필드 | 검증 기준 |
|---|---|
| nickname | 공백 제거 후 2~30자 |
| email | 이메일 형식, 최대 254자 |
| channel | instagram 또는 facebook |
| postUrl | HTTPS, 최대 2048자, SNS 채널과 허용 도메인 및 게시물 경로 일치 |
| confirmed | boolean true |

요청 본문은 실제 읽은 바이트를 기준으로 최대 16KiB까지 허용합니다.

### 응답 정책

| HTTP Status | 의미 |
|---|---|
| 200 OK | 정상적인 데모 신청 처리 |
| 400 Bad Request | 잘못된 JSON 또는 입력값 |
| 405 Method Not Allowed | 지원하지 않는 HTTP Method |
| 413 Content Too Large | 요청 본문 크기 초과 |
| 415 Unsupported Media Type | 지원하지 않는 Content-Type |
| 500 Internal Server Error | 예상하지 못한 서버 오류 |

정상 응답:

```json
{
  "success": true,
  "message": "데모 신청이 정상적으로 처리되었습니다."
}
```

실패 응답:

```json
{
  "success": false,
  "message": "선택한 SNS와 URL이 일치하지 않습니다."
}
```

405 응답은 Next.js에서 처리하며, 나머지 응답은 Route Handler에서 처리합니다.

DB에 실제 신청 데이터를 생성하지 않는 데모이므로 정상 응답은 201 Created 대신 200 OK를 사용했습니다.

서버는 SNS URL의 형식과 허용된 경로를 검증하지만 실제 게시물의 존재 여부, 작성자 또는 해시태그를 조회하지 않습니다.

신청 데이터는 영구적으로 저장하지 않으며, 응답에 입력한 개인정보나 내부 서버 오류 정보를 포함하지 않습니다.

## 6. API 테스트

Node.js 내장 `node:test`와 `node:assert/strict`를 활용했습니다.

실제 POST Route Handler에 Request 객체를 전달하고 HTTP 상태 코드와 JSON 응답을 검증하는 API 계약 테스트입니다.

총 47개 테스트를 작성했으며 다음 항목을 검증합니다.

- 정상적인 인스타그램 및 페이스북 게시물 URL
- 필수 필드 누락 및 잘못된 데이터 타입
- 입력값 길이의 경계 조건
- 이메일 및 URL 형식
- SNS 채널과 도메인 불일치
- 위장 도메인 및 미지원 게시물 경로
- 참여 안내 확인 여부
- Content-Type 및 JSON 오류
- 실제 요청 본문 크기 제한
- 서버 예외 처리 및 개인정보 비노출

실제 Route Handler를 검증하되, 별도의 서버 실행이나 외부 SNS 접속에는 의존하지 않도록 구성했습니다.

브라우저 E2E 테스트나 실제 HTTP 라우팅 통합 테스트와는 구분됩니다.

## 7. CI/CD

### CI — GitHub Actions

main 브랜치를 대상으로 하는 Pull Request와 main 브랜치 Push 시 다음 검증을 자동 실행합니다.

1. 잠금 파일 기반 의존성 설치
2. ESLint 검사
3. TypeScript 타입 검사
4. API 계약 테스트
5. Production 빌드

검사 실패 시 CI가 실패하도록 구성했습니다.

### CD — Vercel

GitHub 저장소와 Vercel을 연결하여 작업 브랜치의 Preview 배포 및 main 브랜치의 Production 자동 배포를 구성했습니다.

PR 단계에서 CI 결과와 Preview를 확인한 뒤 병합하는 방식으로 작업했습니다.

GitHub Actions의 검증과 Vercel의 배포는 독립적으로 실행됩니다.

## 8. 실행 방법

### 실행 환경

- Node.js 24.x 권장
- pnpm 12.28.0

별도의 DB, 환경 변수 및 외부 API 키가 필요하지 않습니다.

### 의존성 설치

```bash
git clone https://github.com/SeopE9611/cheonjimun-landing.git
cd cheonjimun-landing
pnpm install --frozen-lockfile
```

### 개발 서버 실행

```bash
pnpm dev
```

http://localhost:3000 에서 확인할 수 있습니다.

### 코드 검증

```bash
pnpm lint
pnpm typecheck
pnpm test
```

### Production 빌드 및 실행

```bash
pnpm build
pnpm start
```

## 9. 접근성 및 안정성

- 시맨틱 HTML 및 명시적인 입력 레이블
- 본문 바로가기 링크와 키보드 포커스 표시
- 그래프의 키보드 선택 및 접근 가능한 상태 안내
- prefers-reduced-motion을 고려한 애니메이션 제어
- 모션 적용 여부와 관계없이 핵심 콘텐츠 제공
- 클라이언트와 서버의 입력값 검증
- 중복 제출 및 비정상 서버 응답 처리

## 10. AI 도구 활용

과제 안내에 따라 ChatGPT, Codex, ChatGPT Work를 활용했습니다.

서비스 분석, 타깃 선정, 이벤트 기획, 디자인 방향과 개선 범위는 직접 검토하고 결정했습니다.

반복적인 UI 구현, 인터랙션 개선, API 안정성 보완, 자동 테스트 및 CI 구성에는 AI 도구를 활용했으며, 이벤트 신청 폼과 서버 API의 초기 구현에는 직접 참여했습니다.

구현 결과는 코드 검토와 브라우저 검증을 거쳐 반영했습니다.

## 11. 구현 범위 및 한계

- 실제 시선추적 및 카메라 접근 기능은 구현하지 않았습니다.
- 시각화에 사용된 분석 데이터는 설명용 가상 데이터입니다.
- 실제 SNS 게시물 조회, 당첨자 추첨 및 상품 배송은 구현하지 않았습니다.
- 이벤트 신청 정보는 영구적으로 저장하지 않습니다.
- 본 프로젝트는 실제 서비스 운영 목적이 아닌 채용 과제용 비공식 데모입니다.

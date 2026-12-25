# mymoviereport-web

영화를 찾아보고 감상문을 남기는 서비스 mymoviereport의 화면입니다.
2019년에 Vue로 만든 팀 프로젝트의 프런트엔드를 Next.js로 다시 만들었습니다.
데이터는 Rust로 쓴 [mymoviereport-api](https://github.com/myeonghan-nim/mymoviereport-api)에서 받습니다.

| 자리 | 선택 |
| --- | --- |
| 프레임워크 | Next.js 16(App Router, Cache Components), React 19 |
| 언어 | TypeScript |
| 스타일 | Tailwind CSS 4 |
| API 타입 | openapi-typescript로 API의 OpenAPI 문서에서 생성 |
| 테스트 | Node 내장 테스트 러너, Playwright 흐름 검사 |

브라우저는 이 서버만 봅니다.
서버 컴포넌트가 API를 불러 화면을 그리고, 바꾸는 동작은 서버 액션이 합니다.
로그인 토큰은 `httpOnly` 쿠키에만 있어서 브라우저 스크립트가 읽을 수 없습니다.

## 화면

![홈](docs/screenshots/home.jpg)

| 영화 상세 | 감상문 |
| --- | --- |
| ![영화 상세](docs/screenshots/movie.jpg) | ![감상문](docs/screenshots/post.jpg) |

| 영화 목록 | 내 정보 |
| --- | --- |
| ![영화 목록](docs/screenshots/movies.jpg) | ![내 정보](docs/screenshots/me.jpg) |

캡처에 보이는 계정과 감상문은 캡처를 찍으려고 로컬 DB에 넣은 것입니다.
레포에는 예시 계정이나 예시 글이 없습니다.

| 주소 | 내용 |
| --- | --- |
| `/` | 최신 감상문, 많이 쓴 사람, 요즘 많이 쓰는 영화, 최근 개봉한 영화 |
| `/movies` | 제목, 장르, 평점 범위, 정렬로 영화 찾기 |
| `/movies/{id}` | 영화 정보, 이 영화의 감상문, 감상문 쓰기 |
| `/posts/{id}` | 감상문. 쓴 사람에게는 고치기와 지우기가 보입니다. |
| `/posts/{id}/edit` | 감상문 고치기 |
| `/me` | 내 감상문, 내가 쓴 장르, 볼 만한 영화, 비밀번호 바꾸기, 탈퇴 |
| `/login`, `/signup` | 로그인과 가입 |

## 실행

Docker만 있으면 됩니다.

```sh
docker compose up -d --build
```

DB, 영화 데이터 적재, API, 화면이 차례로 뜹니다.
화면은 http://localhost:3000 이고 API 문서는 http://localhost:8080/docs 입니다.
끌 때는 `docker compose down`, 데이터까지 지울 때는 `docker compose down -v`입니다.

`compose.yaml`의 DB 비밀번호와 `JWT_SECRET`은 내 컴퓨터에서만 쓰는 예시 값입니다.
바깥에서 닿는 곳에 띄울 때는 환경 변수 `POSTGRES_PASSWORD`와 `JWT_SECRET`으로 바꿉니다.

### 환경 변수

| 이름 | 뜻 |
| --- | --- |
| `API_URL` | API 서버 주소. 예: `http://localhost:8080` |

## 개발

Node 24와 떠 있는 API가 필요합니다.
API는 위의 compose로 띄우거나 API 레포에서 띄웁니다.

```sh
cp .env.example .env.local
npm install
npm run dev
```

바꾼 뒤에는 네 가지를 통과시킵니다.

```sh
npm run lint
npm run typecheck
npm test
npm run build
```

가입, 로그인, 감상문 쓰기, 홈에 보이기까지의 흐름은 브라우저로 확인합니다.
위의 compose로 전체를 띄운 뒤에 돌립니다.

```sh
npx playwright install chromium
npm run test:e2e
```

API의 경로나 응답이 바뀌면 API 레포의 `openapi.json`을 `openapi/openapi.json`에 복사하고 `npm run gen:api`를 돌립니다.
CI는 생성된 타입이 커밋된 것과 같은지 확인하고, 전체를 띄워 흐름 검사도 돌립니다.

## 코드 읽는 순서

Next.js 16의 개념을 하나씩 따라가는 순서입니다.

| 순서 | 파일 | 볼 것 |
| --- | --- | --- |
| 1 | `src/app/layout.tsx` | 모든 화면을 감싸는 틀과 글꼴 |
| 2 | `src/lib/api/client.ts` | 서버에서만 도는 API 호출. 쿠키의 토큰을 붙이고, 401이면 로그인으로 보냅니다. |
| 3 | `src/lib/api/movies.ts` | `"use cache"`와 `cacheLife`, `cacheTag`로 읽기를 캐시하는 법 |
| 4 | `src/app/page.tsx` | 정적인 머리 부분과 `<Suspense>` 안에서 흘러 들어오는 부분 |
| 5 | `src/app/movies/page.tsx` | 주소의 조건(`searchParams`)으로 그리는 화면과 `next/form` |
| 6 | `src/app/movies/[id]/page.tsx` | 캐시되는 영화 정보와 요청마다 읽는 감상문이 한 화면에 섞이는 모습 |
| 7 | `src/proxy.ts` | 요청을 먼저 받아 로그인이 필요한 주소를 막는 곳(이전 판의 미들웨어) |
| 8 | `src/app/actions/auth.ts`, `src/lib/session.ts` | 서버 액션과 `httpOnly` 쿠키 |
| 9 | `src/components/credentials-form.tsx` | `useActionState`로 오류를 보여 주고 입력을 지키는 폼 |
| 10 | `src/app/actions/posts.ts` | 쓰고 나서 `updateTag`로 캐시를 바로 비우는 법 |
| 11 | `src/app/session/expired/route.ts` | 서버 컴포넌트가 못 하는 쿠키 삭제를 맡는 경로 핸들러 |
| 12 | `src/components/poster.tsx` | 몇 안 되는 클라이언트 컴포넌트. 포스터가 안 열리면 제목 카드를 보여 줍니다. |

## 알아 둘 점

- 권한은 API가 판단합니다. 화면은 버튼을 숨길 뿐이고 서버 액션은 API가 거절한 이유를 그대로 보여 줍니다.
- 캐시되는 읽기는 빌드할 때가 아니라 첫 요청 때 시작합니다. 이미지를 만드는 곳에는 API가 없기 때문입니다.
- 없는 영화나 감상문의 주소는 "찾는 화면이 없습니다"를 보여 주지만 HTTP 상태는 200입니다. 화면의 앞부분을 먼저 보내는 방식이라 그렇습니다.
- 탈퇴한 사람의 감상문은 홈에서 바로 사라지지만 영화마다의 감상문 수와 평균은 캐시가 새로 채워질 때 맞춰집니다. 보통 한 시간쯤이고 길게는 하루입니다.
- 포스터는 네이버 이미지 서버의 주소를 가리킵니다. 작은 그림만 있어서 큰 화면에서는 흐릿합니다.

## 영화 데이터

영화 177편의 정보는 2019년에 원본 프로젝트의 수집 코드로 영화진흥위원회와 네이버에서 받은 것이고 API 레포에 있습니다.
이 레포에는 영화 데이터와 포스터 파일이 없습니다.

## 원본 프로젝트

- https://github.com/MYMOVIEREPORT/mymoviereport-frontend
- https://github.com/MYMOVIEREPORT/mymoviereport-backend

로고, 아이콘, 색, 배치는 새로 만들었고 원본의 코드와 자산은 쓰지 않았습니다.

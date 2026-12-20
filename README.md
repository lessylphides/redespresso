# redespresso

다이브 하이드 어웨이의 레드에스프레소 소개 페이지 (redespresso.co.kr).
사장님이 2026-12-20 공개를 허락했고, 같은 날 배포했어요.

## 파일
- `public/index.html`, `public/img/` 사진 3장: 사이트 내용
- `src/index.js`: 위 네 파일을 워커 안에 담아 내보내는 코드
- `wrangler.toml`: 워커 이름 `redespresso`, 도메인 연결 설정

## 배포 (Cloudflare Workers)
수정과 배포는 사장님 확인 뒤에만 해요. Cloudflare 배포가 되는 "deploy" 환경에서:
```
npx wrangler deploy
```
assets 업로드가 401로 막혀서, 정적 파일 방식 대신 index.html과 사진을 워커 코드에 함께 담는 방식이에요.
사진을 더하면 `src/index.js`에 import와 경로를 추가해야 해요.

## 도메인
redespresso.co.kr, www.redespresso.co.kr 이 워커에 연결되어 있어요 (도메인은 가비아 등록, 네임서버는 Cloudflare).

## 이력
처음에는 lessylphides/REA-project 저장소의 claude/redespresso-site 브랜치, redespresso-site 폴더에서 만들었고 여기로 옮겼어요.

# 입결밴드 (19개 대학 이동 볼린저 밴드 · 수능 도수분포 웹서비스)

19개 주요 대학(2020~2026) 정시 70%컷 **3개년 이동평균 볼린저 밴드(±1σ·±1.5σ·±2σ)**와 **한국교육과정평가원 2025 수능 19개 과목 표준점수 도수분포표**를 구글 스타일의 단순 인터페이스로 조회할 수 있는 정적 웹서비스 패키지입니다.

## 폴더 구조

```text
ipgyeol-band-github-pages/
├── index.html                      # 반응형 웹앱 (GitHub Pages 진입점)
├── manifest.json                   # PWA 모바일 홈화면 설치 설정
├── icon.svg                        # 앱·파비콘 벡터 아이콘
├── .nojekyll                       # GitHub Pages 즉시 정적 배포 마커
├── README.md                       # 배포 및 유지보수 가이드
└── data/
    ├── all19_bollinger_data.json   # 19개 대학 1,692개 모집단위 · 633개 계층 이동 볼린저 데이터
    └── csat_2025_dist.json         # 2025 평가원 수능 19개 과목 도수분포 원자료
```

## 1. GitHub Pages 1분 배포 방법

1. GitHub에서 새 저장소(예: `ipgyeol-band`)를 생성합니다 (Public 권장).
2. 이 압축 파일의 내용물(`index.html`, `manifest.json`, `icon.svg`, `.nojekyll`, `data/` 폴더 등)을 저장소 루트에 업로드(또는 `git push`)합니다.
3. 저장소 상단 **Settings → Pages**로 이동합니다.
4. **Build and deployment → Source**에서 `Deploy from a branch`를 선택하고, Branch를 **`main` / `/ (root)`**로 지정한 뒤 **Save**를 누릅니다.
5. 약 1~2분 후 `https://<GitHub아이디>.github.io/<저장소명>/` 주소로 HTTPS 웹서비스가 열립니다.

## 2. 로컬 PC에서 미리보기

보안 정책상 `index.html`을 탐색기에서 더블클릭(`file://`)하면 `fetch('./data/...')`가 차단됩니다. 터미널에서 아래 명령으로 실행하세요.

```bash
cd ipgyeol-band-github-pages
python3 -m http.server 8000
```

브라우저에서 `http://localhost:8000`으로 접속하면 바로 동작합니다.

## 3. 연례 데이터 갱신 방법

매년 신규 정시 입결이나 평가원 수능 채점결과가 발표되면 `index.html`을 수정할 필요 없이 `data/all19_bollinger_data.json` 또는 `data/csat_2025_dist.json` 파일만 교체해 GitHub에 푸시하면 웹과 연동 앱에 즉시 반영됩니다.

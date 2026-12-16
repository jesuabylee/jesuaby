# 입결밴드 v4 · 재수아비 공식 웹서비스 (https://www.jesuaby.com)

19개 주요 대학(2020~2026) 정시 70%컷 **3개년 이동평균 볼린저 밴드(±1σ·±1.5σ·±2σ)**와 **2025 평가원 수능 19개 과목 표준점수 도수분포표**를 제공하는 재수아비 공식 웹·PWA 및 Capacitor 하이브리드 앱 공용 패키지입니다.

## v4 주요 고도화 내역
- **재수아비 공식 브랜드 시스템 v1 적용**: 시그니처 블랙(`#111827`), 골드 옐로우(`#FFC600`), 허수아비 J 엠블럼, 공식 도메인(`https://www.jesuaby.com`), OG/Twitter 카드 썸네일(`assets/og-image.png`), 개인정보처리방침(`privacy.html`) 완비.
- **가·나·다군 3장 지원 포트폴리오**: 희망 대학·학과를 가/나/다군 슬롯에 담아 메모 및 조합 밸런스를 로컬 영구 저장(`@capacitor/preferences` / `localStorage`).
- **진단 리포트 카드 PNG 생성 & 공유**: Canvas API로 1080×1350 재수아비 브랜드 진단 카드를 생성해 네이티브 공유 시트 또는 이미지 저장 지원.
- **정시 D-Day & 로컬 알림**: 모바일 앱에서는 로컬 푸시 알림 예약, 웹에서는 캘린더(`.ics`) 파일 즉시 등록 지원.
- **오프라인 완전 구동**: `vendor/chart.umd.min.js` 로컬 번들링 및 Service Worker(`sw.js`) 프리캐시 적용.

## GitHub Pages 업데이트 방법
이 폴더(`www/`)의 모든 파일과 폴더(`index.html`, `privacy.html`, `manifest.json`, `sw.js`, `CNAME`, `icon.svg`, `.nojekyll`, `assets/`, `data/`, `js/`, `vendor/`)를 `jesuabylee/jesuaby` 저장소 루트에 덮어쓰기(업로드 또는 `git push`)하면 `https://www.jesuaby.com`에 즉시 반영됩니다.

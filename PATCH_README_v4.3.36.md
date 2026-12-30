# www.jesuaby.com v4.3.36 소규모 정리 오버레이 패치

- **기준 베이스(직전 오버레이, 무수정 보존)**: `v4.3.35_v16_2_웹핫픽스_패치_v1.zip` (Drive ID: `14Mm1duZXJRa8UJabkfWVQcDLtGeRPfb_`)
- **전체 기반 베이스**: `jesuaby_web_v4.3.33_github_pages.zip` (Drive ID: `1NJqUrJHWULJ1gQrya77IsjgnVFtQCDE5`)
- **데이터 정본**: `data/pred_2027_cuts_v16_2.json` (`14,464,037` B, `v4.3.35`와 동일)

## 변경 요약
1. **버전·캐시 쿼리 `4336` 통일**: `index.html`의 `JESUABY_VER`를 `'4333'` → `'4336'`으로 갱신하고, `jeongsi_home.html`·`01_site_home_mode_config.js`·`03_jeongsi_home_v15_5_dropin.js` 내 버전 및 `?v=4336` 쿼리를 일괄 동기화.
2. **`jeongsi_home.html` 용어 순화 4건**:
   - 요약 카드 라벨(L1180) → `국·수·탐 예상`
   - 위상도 캔버스 라벨(L2283) → `예상 평균 XX.XX점`
   - 툴팁(L2339) → `예상 평균 XX.XX점 · 표점합 XX점`
   - 토스트(L2396) → `내 위치: 예상 평균 XX.XX점 · 상위 X.XX% ~ Y.YY%`
3. **`index.html` 주석 2건 정리**: L4417·L7072의 구 용어 표기를 `국·수·탐 예상`으로 정리.

## 배포 방법
GitHub Pages 저장소에 본 ZIP의 5개 파일(`01_site_home_mode_config.js`, `03_jeongsi_home_v15_5_dropin.js`, `index.html`, `jeongsi_home.html`, `data/pred_2027_cuts_v16_2.json`)을 덮어쓴 뒤 `commit & push`합니다.

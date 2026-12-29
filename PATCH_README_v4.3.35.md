# www.jesuaby.com v4.3.35 핫픽스 오버레이 패치 (v16_2 S2 곡선 정합·금지어 0건·UI 정리)

- **기준 베이스(전체)**: `jesuaby_web_v4.3.33_github_pages.zip` (Drive ID: `1NJqUrJHWULJ1gQrya77IsjgnVFtQCDE5`)
- **직전 백업 오버레이(보존)**: `v4.3.34_v16_2_웹반영_패치_v1.zip` (Drive ID: `1EWJWQrY-mPH3orlsyvW-QZ77n-vsPl79`)
- **적용 방법**: 베이스 압축 해제 폴더에 본 패치 ZIP을 덮어쓰고(기존 `data/pred_2027_cuts_v15_5.json` 제외), GitHub Pages에 배포합니다.

## 필수 수정 항목 (3건)
1. **`jeongsi_home.html` 및 `03_jeongsi_home_v15_5_dropin.js` `bojToTopPct()` 전면 교체**:
   - 구 `alpha=1.45` 수식 제거 → `v16_2` 정본 `S2`(모수 230,427명) 누적 7차(`poly7`) 곡선으로 교체.
   - 기준값 대조: `98점 2.84%` · `95점 7.74%` · `90점 15.88%` · `85점 23.84%` · `80점 31.50%`.
2. **`index.html` 잔존 금지어 `'순수'` 5건 전수 제거/순화**:
   - 외부 공개 화면 내 금지어(`보정백평`, `시총백평`, `순수`, `4영역 예상`, `4영역예상`, `4영역환산`) 전수 0건 검증 통과.
3. **경미 UI·주석 정리**:
   - `jeongsi_home.html` 배치표/메뉴 모달(`SERVICE_INFO`) 8개 문구 `'기존 v4.3.31의'` → `'현행 v4.3.35의'` 갱신 (실제 롤백 백업 아카이브 안내는 유지).
   - `jeongsi_home.html` 탐구 과목 드롭다운(`.field-subj-select`) `max-width: 78px` → `112px` 확대 및 `.field-label` `white-space: nowrap` 적용으로 `'생활과 윤리'` 우측 잘림 해결.
   - `index.html` 주석 2곳 `pred_2027_cuts_v15_5.json` → `pred_2027_cuts_v16_2.json` 통일 및 전체 버전 `?v=4335` 동기화.

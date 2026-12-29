# www.jesuaby.com v4.3.34 패치 오버레이 (v16_2 신 정본 반영)

- **기준 베이스(전체)**: `jesuaby_web_v4.3.33_github_pages.zip` (Drive ID: `1NJqUrJHWULJ1gQrya77IsjgnVFtQCDE5`)
- **적용 방법**: `v4.3.33` 압축 해제 폴더에 본 패치 ZIP을 덮어쓰고, 기존 `data/pred_2027_cuts_v15_5.json`을 삭제(또는 보관 후 제외)한 뒤 GitHub Pages에 배포합니다.
- **교체 데이터 정본**: `data/pred_2027_cuts_v16_2.json` (Drive ID: `1EHM0iWmcfim-CMfAbvglWeY1chghEUKm`, 4,182개 전 학과, `cdf_3scenarios` 2층 체계 탑재)
  - 보편 시나리오(3개년 평균): `481,839명`
  - `S1`(전체 응시): `488,134명` / `S2`(수시 합격 제외 정시 기본): `230,427명` / `S3`(실제 정시 지원 교차검증): `180,657명`
  - 서울대 이상 신호 `안 C` 2건(`화학생물공학부 96.00*`, `약학계열(6년제) 97.04*`) 및 홍익대 변형 전형 미태그 2건 보완
  - 트랙 2 꼬리컷(80/90/100%) 변동성 경보 메타데이터 탑재
- **수정 파일 목록**:
  1. `01_site_home_mode_config.js` (`v4.3.33` → `v4.3.34`, `?v=4334`, `pred_2027_cuts_v16_2.json`)
  2. `03_jeongsi_home_v15_5_dropin.js` (`v4.3.33` → `v4.3.34`, `?v=4334`)
  3. `index.html` (`pred_2027_cuts_v16_2.json`, `?v=4334`)
  4. `jeongsi_home.html` (`v4.3.34`, `totalDepts: 4182`, `generatedAt: 2026-12-29`)
  5. `data/pred_2027_cuts_v16_2.json`
- **QA 검증**: ZIP 무결성 PASS, JSON 파싱 PASS, 금지어(`보정백평`, `시총백평`, `순수`, `4영역 예상`, `4영역예상`, `4영역환산`) 0건
- **후행 대기 사항**: 누백 쇼츠·롱폼 영상 제작은 진행 중인 보정백평 쇼츠 마감 후 후행 착수 / 수시 입결 분석은 정시 원서접수 마감(2027.01.07) 이후 착수

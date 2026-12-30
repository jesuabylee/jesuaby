/**
 * www.jesuaby.com Homepage Mode Switch Configuration (v4.3.36)
 * Data Update: Replaced v15_5 with pred_2027_cuts_v16_2.json (2026-12-29, Track 1 v2 + Track 2 merged)
 * Purpose: Safe toggle between Jeongsi Special Front Page and Regular Mode (v4.3.31 backup)
 * Rollback options:
 *   - Previous Jeongsi data patch: v4.3.32_정시특별대문_패치_v1 (Drive ID: 10-WKuyivNuPpO5Yub_UjQeakruU9MfUC)
 *   - Regular mode after Jeongsi deadline: change SITE_HOME_MODE to 'regular' (v4.3.31 backup)
 */
window.JESUABY_HOME_CONFIG = {
  BUILD_VERSION: 'v4.3.36',
  CACHE_QUERY: '?v=4336',

  // 'jeongsi_special' | 'regular'
  SITE_HOME_MODE: 'jeongsi_special',

  // Backup baselines preserved without modification
  ROLLBACK_BACKUPS: {
    previousPatch: {
      version: 'v4.3.32',
      folderId: '10-WKuyivNuPpO5Yub_UjQeakruU9MfUC',
      archiveFile: 'v4.3.32_정시특별대문_패치_v1.zip',
      driveFileId: '13TFbgwXcSequbYYiU1LCrncWWI0XCt34'
    },
    regularMode: {
      version: 'v4.3.31',
      archiveFile: 'jesuaby_web_v4.3.31_github_pages.zip',
      driveFileId: '1hN1ptk11LiQZEQAduqWnhV5Hg8u34PrX'
    }
  },

  // Authoritative 2027 prediction dataset (v16_2)
  DATA_SOURCES: {
    predCutsJson: 'data/pred_2027_cuts_v16_2.json?v=4336',
    predCutsDriveId: '1EHM0iWmcfim-CMfAbvglWeY1chghEUKm',
    masterWorkbook: '2026_2027_단일마스터_v5_6_변형플래그정규화.xlsx',
    masterWorkbookDriveId: '1H5cPRvHYbUkSdQPydz0tpmk4qG3IOkn3',
    csatDistJson: 'data/csat_dist_native_2027.json?v=4336',
    bollingerIndexJson: 'data/bollinger_index.json?v=4336'
  },

  // Feature flags active in 'jeongsi_special' mode (unchanged from v4.3.32)
  JEONGSI_FLAGS: {
    quickNavMaxIcons: 3,                 // '처음으로', '내점수', '유튜브 멤버십'
    hideDarkModeButton: true,            // Remove dark mode toggle completely
    hideSearchQuickChips: true,          // Remove all chip buttons under search bar
    inlineScorePanelBelowSearch: true,   // Place score input directly under search bar
    packedClusterPhysicsMap: true,       // 3D rolling scarecrow + collision push-away
    verticalSettlementLine: true,        // 상하 종선 + top/bottom score badges
    basicServiceMenuAboveCards: true,    // 8 existing v4.3.31 menus (title-only)
    titleOnlyFourCards: true,            // Remove descriptions from bottom 4 cards
    brightTitleOnlyMemberBanner: true,   // Light BASE_01 tone, title-only
    separateMed5Tracks: true,            // Isolate 의·치·한·약·수 (간호학과 stays 일반(비의약))
    isolateDummy70Values: true,          // Guard against unnormalized 70.00 dummy values
    hideInternalParamsInUI: true         // Block internal formula/version strings in visible UI
  },

  // Resolve effective mode (allows ?homeMode=regular for instant QA preview)
  resolveMode() {
    try {
      const q = new URLSearchParams(window.location.search).get('homeMode');
      if (q === 'regular' || q === 'jeongsi_special') return q;
    } catch (_) {}
    return this.SITE_HOME_MODE;
  }
};

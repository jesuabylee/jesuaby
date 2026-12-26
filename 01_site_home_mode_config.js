/**
 * www.jesuaby.com Homepage Mode Switch Configuration (v4.3.32)
 * Purpose: Safe toggle between Jeongsi Special Front Page and Regular Mode (v4.3.31 backup)
 * Rollback after Jeongsi application deadline: change SITE_HOME_MODE to 'regular'.
 */
window.JESUABY_HOME_CONFIG = {
  // 'jeongsi_special' | 'regular'
  SITE_HOME_MODE: 'jeongsi_special',

  // Backup baseline preserved without modification
  REGULAR_BACKUP: {
    version: 'v4.3.31',
    archiveFile: 'jesuaby_web_v4.3.31_github_pages.zip',
    driveFileId: '1hN1ptk11LiQZEQAduqWnhV5Hg8u34PrX'
  },

  // Authoritative 2027 prediction dataset
  DATA_SOURCES: {
    predCutsJson: 'data/pred_2027_cuts_v15.json',
    predCutsDriveId: '1KSXtTYBGw572YVSQn8aWCA2SO4-eYQeP',
    csatDistJson: 'data/csat_dist_native_2027.json',
    bollingerIndexJson: 'data/bollinger_index.json'
  },

  // Feature flags active in 'jeongsi_special' mode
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
    hideInternalParamsInUI: true         // Block k, p_u, alpha, v15, STDEVP, MA3, etc.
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

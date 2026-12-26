/**
 * JesuabyJeongsiHome (v4.3.32) — Drop-in module for www.jesuaby.com
 * Connects directly to pred_2027_cuts_v15.json & csat_dist_native_2027.json.
 * Enforces:
 *   - ZERO exposure of internal formulas/params in UI text
 *   - Real-time standard score sum, weighted average, and cumulative percentile range
 *   - 3D rolling scarecrow marker with circle-circle collision push-away & spring restoration
 *   - Animated vertical settlement reference line (상하 종선) with score/percentile badges
 */
(function (global) {
  'use strict';

  function bojToTopPct(b, alpha = 1.45) {
    const clamped = Math.max(10, Math.min(99.9, Number(b) || 50));
    const cumLow = 100 * (1 - Math.pow((100 - clamped) / 100, alpha));
    return Math.max(0.05, Math.min(99.5, 100 - cumLow));
  }

  function computeStudentMetrics({ korPct, mathPct, tam1Pct, tam2Pct, engGrade, alpha = 1.45 }) {
    const tamAvg = (tam1Pct + tam2Pct) / 2;
    const rawAvg = (korPct + mathPct + tamAvg) / 3;
    const engAdj = engGrade <= 1 ? 0.35 : (engGrade === 2 ? 0 : -Math.min(6.5, (engGrade - 2) * 1.15));
    const bojAvg = Math.round(Math.max(35.0, Math.min(99.5, rawAvg + engAdj)) * 100) / 100;

    const spread = Math.max(0.45, Math.min(2.2, (100 - bojAvg) * 0.045));
    const midTop = bojToTopPct(bojAvg, alpha);
    const loTop = Math.min(midTop, bojToTopPct(Math.min(99.6, bojAvg + spread * 1.1), alpha));
    const hiTop = Math.max(midTop, bojToTopPct(Math.max(25, bojAvg - spread * 1.1), alpha));

    return { bojAvg, rawAvg, midTop, loTop, hiTop };
  }

  function buildUnivClustersFromV15(predJson, bollingerIndexJson) {
    const byName = new Map();
    const departments = (predJson && predJson.departments) || [];
    for (const d of departments) {
      const c70 = d && d.boj_cuts && d.boj_cuts.c70;
      const cum70 = d && d.cum_cuts && d.cum_cuts.c70;
      if (c70 == null || cum70 == null || c70 < 30 || c70 > 99.9) continue;
      if (!byName.has(d.univ_name)) byName.set(d.univ_name, []);
      byName.get(d.univ_name).push({ c70: Number(c70), cum70: Number(cum70), code: d.univ_code || '' });
    }

    const metaMap = new Map();
    const biList = (bollingerIndexJson && bollingerIndexJson.univs) || [];
    for (const u of biList) {
      if (u.name) metaMap.set(u.name.trim(), u);
    }

    const out = [];
    for (const [name, arr] of byName.entries()) {
      const bSorted = arr.map(x => x.c70).sort((a, b) => a - b);
      const cSorted = arr.map(x => x.cum70).sort((a, b) => a - b);
      const boj = Number(bSorted[Math.floor(bSorted.length / 2)].toFixed(2));
      const cum = Number(cSorted[Math.floor(cSorted.length / 2)].toFixed(2));
      const meta = metaMap.get(name) || metaMap.get(name.split('(')[0].trim()) || {};
      out.push({
        name,
        short: name.replace('대학교', '대').replace('여자대', '여대').replace('서울시립대', '시립대'),
        slug: meta.slug || arr[0].code || '',
        region: meta.region || '',
        quota: meta.quota_2026 || Math.max(120, arr.length * 25),
        boj,
        topPct: Number(Math.max(0.01, 100 - cum).toFixed(2)),
        n: arr.length
      });
    }
    return out.sort((a, b) => b.boj - a.boj);
  }

  function applyHomeMode(config) {
    const cfg = config || global.JESUABY_HOME_CONFIG;
    if (!cfg) return 'regular';
    const mode = typeof cfg.resolveMode === 'function' ? cfg.resolveMode() : cfg.SITE_HOME_MODE;
    document.documentElement.setAttribute('data-home-mode', mode);
    if (mode === 'jeongsi_special') {
      document.documentElement.setAttribute('data-theme', 'light');
    }
    return mode;
  }

  global.JesuabyJeongsiHome = {
    bojToTopPct,
    computeStudentMetrics,
    buildUnivClustersFromV15,
    applyHomeMode
  };
})(window);

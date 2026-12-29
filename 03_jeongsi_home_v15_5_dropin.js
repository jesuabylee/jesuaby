/**
 * JesuabyJeongsiHome (v4.3.35) — Drop-in module for www.jesuaby.com
 * Connects directly to pred_2027_cuts_v16_2.json (?v=4335) & csat_dist_native_2027.json.
 * Enforces:
 *   - Separation of 의·치·한·약·수 (med5_flag === true) from general university averages
 *   - 간호학과 kept inside general health track (일반(비의약))
 *   - Isolation of unnormalized dummy 70.00 values
 *   - ZERO exposure of internal formulas/params/version codes in visible UI text
 *   - 3D rolling scarecrow marker with collision push-away & animated vertical reference line
 */
(function (global) {
  'use strict';

  const BUILD_VERSION = 'v4.3.35';
  const CACHE_QUERY = '?v=4335';

  const S2_POLY7_MU = 61.8381;
  const S2_POLY7_SIGMA = 26.7031;
  const S2_POLY7_COEFFS_DESC = [
    0.0005622671194875172,
    0.0012693834271957259,
    -0.002123450881222316,
    3.857820978349353e-06,
    0.007390229416950683,
    -0.06525699207591491,
    -0.3205673473874305,
    0.561008075219154
  ];
  function bojToTopPct(b) {
    const clamped = Math.max(10, Math.min(99.9, Number(b) || 50));
    const z = (clamped - S2_POLY7_MU) / S2_POLY7_SIGMA;
    let val = 0;
    for (let i = 0; i < S2_POLY7_COEFFS_DESC.length; i++) {
      val = val * z + S2_POLY7_COEFFS_DESC[i];
    }
    return Math.max(0.05, Math.min(99.5, val * 100));
  }

  function computeStudentMetrics({ korPct, mathPct, tam1Pct, tam2Pct, engGrade, useS2 = true }) {
    const tamAvg = (tam1Pct + tam2Pct) / 2;
    const rawAvg = (korPct + mathPct + tamAvg) / 3;
    const engAdj = engGrade <= 1 ? 0.35 : (engGrade === 2 ? 0 : -Math.min(6.5, (engGrade - 2) * 1.15));
    const bojAvg = Math.round(Math.max(35.0, Math.min(99.5, rawAvg + engAdj)) * 100) / 100;

    const spread = Math.max(0.45, Math.min(2.2, (100 - bojAvg) * 0.045));
    const midTop = bojToTopPct(bojAvg);
    const loTop = Math.min(midTop, bojToTopPct(Math.min(99.6, bojAvg + spread * 1.1)));
    const hiTop = Math.max(midTop, bojToTopPct(Math.max(25, bojAvg - spread * 1.1)));

    return { bojAvg, rawAvg, midTop, loTop, hiTop };
  }

  function median(arr) {
    if (!arr.length) return null;
    const s = arr.slice().sort((a, b) => a - b);
    const m = Math.floor(s.length / 2);
    return s.length % 2 === 1 ? s[m] : (s[m - 1] + s[m]) / 2;
  }

  function buildUnivClustersFromV15_5(predJson, bollingerIndexJson, options = {}) {
    const excludeMed5 = options.excludeMed5 !== false;
    const isolateDummy70 = options.isolateDummy70 !== false;
    const byName = new Map();
    const med5Counts = new Map();
    const departments = (predJson && predJson.departments) || [];

    for (const d of departments) {
      const c70Raw = d && d.boj_cuts && d.boj_cuts.c70;
      const cum70Raw = d && d.cum_cuts && d.cum_cuts.c70;
      if (c70Raw == null || cum70Raw == null) continue;
      const c70 = Number(c70Raw);
      const cum70 = Number(cum70Raw);
      if (c70 < 30 || c70 > 99.9) continue;

      // Guard against unnormalized dummy 70.00 entries
      if (isolateDummy70 && c70 === 70.0 && d.med5_flag == null) continue;

      if (d.med5_flag === true) {
        med5Counts.set(d.univ_name, (med5Counts.get(d.univ_name) || 0) + 1);
        if (excludeMed5) continue;
      }

      if (!byName.has(d.univ_name)) byName.set(d.univ_name, []);
      byName.get(d.univ_name).push({
        c70,
        cum70,
        code: d.univ_code || '',
        med5Category: d.med5_category || '일반(비의약)'
      });
    }

    const metaMap = new Map();
    const biList = (bollingerIndexJson && bollingerIndexJson.univs) || [];
    for (const u of biList) {
      if (u.name) metaMap.set(u.name.trim(), u);
    }

    const out = [];
    for (const [name, arr] of byName.entries()) {
      const boj = Number(median(arr.map(x => x.c70)).toFixed(2));
      const cum = Number(median(arr.map(x => x.cum70)).toFixed(2));
      const bojLo = Number(Math.min(...arr.map(x => x.c70)).toFixed(2));
      const bojHi = Number(Math.max(...arr.map(x => x.c70)).toFixed(2));
      const meta = metaMap.get(name) || metaMap.get(name.split('(')[0].trim()) || {};
      out.push({
        name,
        short: name.replace('대학교', '대').replace('여자대', '여대').replace('서울시립대', '시립대'),
        slug: meta.slug || arr[0].code || '',
        region: meta.region || '',
        quota: meta.quota_2026 || Math.max(120, arr.length * 25),
        boj,
        bojLo,
        bojHi,
        topPct: Number(Math.max(0.01, 100 - cum).toFixed(2)),
        n: arr.length,
        med5SeparatedCount: med5Counts.get(name) || 0
      });
    }
    return out.sort((a, b) => b.boj - a.boj);
  }

  function applyHomeMode(config) {
    const cfg = config || global.JESUABY_HOME_CONFIG;
    if (!cfg) return 'regular';
    const mode = typeof cfg.resolveMode === 'function' ? cfg.resolveMode() : cfg.SITE_HOME_MODE;
    document.documentElement.setAttribute('data-home-mode', mode);
    document.documentElement.setAttribute('data-build-version', BUILD_VERSION);
    if (mode === 'jeongsi_special') {
      document.documentElement.setAttribute('data-theme', 'light');
    }
    return mode;
  }

  global.JesuabyJeongsiHome = {
    BUILD_VERSION,
    CACHE_QUERY,
    bojToTopPct,
    computeStudentMetrics,
    buildUnivClustersFromV15_5,
    buildUnivClustersFromV15: buildUnivClustersFromV15_5,
    applyHomeMode
  };
})(window);

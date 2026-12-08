/* ============================================================
   brand.js — SWUFE30 共享品牌资产（三端一致）
   字标「落地 · SWUFE30」+ 路标/倒计时图形 + Slogan
   ============================================================ */
(function () {
  'use strict';

  var LOGO_SVG =
    '<svg viewBox="0 0 48 48" width="40" height="40" aria-hidden="true">' +
      '<rect width="48" height="48" rx="13" fill="#0c3522"/>' +
      '<text x="24" y="31" font-size="19" font-weight="800" text-anchor="middle" fill="#ffffff" font-family="-apple-system,BlinkMacSystemFont,sans-serif">30</text>' +
      '<path d="M11 35 q5 -6 13 -2 t13 -14" stroke="#f0a63a" stroke-width="2.4" fill="none" stroke-linecap="round"/>' +
      '<circle cx="37" cy="19" r="2.8" fill="#2fbf71"/>' +
    '</svg>';

  window.BRAND = {
    logo: LOGO_SVG,
    nameZh: '落地 · SWUFE30',
    nameEn: 'Landing · SWUFE30',
    sloganZh: '第一个 30 天，不再等人回微信',
    sloganEn: 'Your first 30 days, answered.'
  };
})();

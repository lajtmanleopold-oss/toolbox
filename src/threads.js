// ===== Navoji: metrički, UNC/UNF, cijevni G i R/Rc, NPT, trapezni Tr =====
var THR = (function () {
  var IN = 25.4;
  function r2(x) { return Math.round(x * 1000) / 1000; }
  var list = [];
  // --- Metrički normalni i fini (ISO 261/262/724) ---
  TOL.THREADS.forEach(function (t) {
    list.push({ type: "M", name: t[0], d: t[1], P: t[2], drill: t[3], fine: false, clr: t[4] ? [t[4], t[5], t[6]] : null, sw: t[7] });
    (TOL.FINE[t[1]] || []).forEach(function (p) {
      list.push({ type: "M", name: t[0] + "×" + String(p).replace(".", ","), d: t[1], P: p, drill: Math.round((t[1] - p) * 10) / 10, fine: true, clr: t[4] ? [t[4], t[5], t[6]] : null, sw: t[7] });
    });
  });
  // --- UNC / UNF (ASME B1.1): [oznaka, d (in), TPI, svrdlo mm] ---
  var UNC = [["#4-40", 0.112, 40, 2.35], ["#6-32", 0.138, 32, 2.85], ["#8-32", 0.164, 32, 3.5], ["#10-24", 0.19, 24, 3.9],
    ["1/4\"-20", 0.25, 20, 5.1], ["5/16\"-18", 0.3125, 18, 6.6], ["3/8\"-16", 0.375, 16, 8], ["7/16\"-14", 0.4375, 14, 9.4],
    ["1/2\"-13", 0.5, 13, 10.8], ["9/16\"-12", 0.5625, 12, 12.2], ["5/8\"-11", 0.625, 11, 13.5], ["3/4\"-10", 0.75, 10, 16.5],
    ["7/8\"-9", 0.875, 9, 19.5], ["1\"-8", 1, 8, 22.25], ["1 1/4\"-7", 1.25, 7, 28], ["1 1/2\"-6", 1.5, 6, 34]];
  var UNF = [["#10-32", 0.19, 32, 4.1], ["1/4\"-28", 0.25, 28, 5.5], ["5/16\"-24", 0.3125, 24, 6.9], ["3/8\"-24", 0.375, 24, 8.5],
    ["7/16\"-20", 0.4375, 20, 9.9], ["1/2\"-20", 0.5, 20, 11.5], ["9/16\"-18", 0.5625, 18, 12.9], ["5/8\"-18", 0.625, 18, 14.5],
    ["3/4\"-16", 0.75, 16, 17.5], ["7/8\"-14", 0.875, 14, 20.4], ["1\"-12", 1, 12, 23.25]];
  UNC.forEach(function (t) { list.push({ type: "UNC", name: t[0] + " UNC", d: r2(t[1] * IN), P: r2(IN / t[2]), tpi: t[2], drill: t[3] }); });
  UNF.forEach(function (t) { list.push({ type: "UNF", name: t[0] + " UNF", d: r2(t[1] * IN), P: r2(IN / t[2]), tpi: t[2], drill: t[3] }); });
  // --- Cijevni G (ISO 228-1, cilindrični) i R/Rc (ISO 7-1, konični 1:16): [oznaka, TPI, d mm, svrdlo G, svrdlo Rc] ---
  var BSP = [["1/8", 28, 9.728, 8.8, 8.4], ["1/4", 19, 13.157, 11.8, 11.2], ["3/8", 19, 16.662, 15.25, 14.75], ["1/2", 14, 20.955, 19, 18.25],
    ["5/8", 14, 22.911, 21, null], ["3/4", 14, 26.441, 24.5, 23.75], ["1", 11, 33.249, 30.75, 30], ["1 1/4", 11, 41.91, 39.5, 38.5],
    ["1 1/2", 11, 47.803, 45.25, 44.5], ["2", 11, 59.614, 57, 56], ["2 1/2", 11, 75.184, 72.5, null], ["3", 11, 87.884, 85.5, null]];
  BSP.forEach(function (t) { list.push({ type: "G", name: "G " + t[0], d: t[2], P: r2(IN / t[1]), tpi: t[1], drill: t[3] }); });
  BSP.forEach(function (t) { if (t[4]) list.push({ type: "R", name: "R " + t[0] + " / Rc " + t[0], d: t[2], P: r2(IN / t[1]), tpi: t[1], drill: t[4] }); });
  // --- NPT (ASME B1.20.1, konični 1:16): [oznaka, TPI, OD mm, svrdlo mm] ---
  var NPT = [["1/8", 27, 10.287, 8.7], ["1/4", 18, 13.716, 11.1], ["3/8", 18, 17.145, 14.7], ["1/2", 14, 21.336, 18.3],
    ["3/4", 14, 26.67, 23.4], ["1", 11.5, 33.401, 29.4], ["1 1/4", 11.5, 42.164, 38.1], ["1 1/2", 11.5, 48.26, 44], ["2", 11.5, 60.325, 56.4]];
  NPT.forEach(function (t) { list.push({ type: "NPT", name: t[0] + "\" NPT", d: t[2], P: r2(IN / t[1]), tpi: t[1], drill: t[3] }); });
  // --- Trapezni Tr (ISO 2904, prednosni korak) ---
  var TR = [[10, 2], [12, 3], [14, 3], [16, 4], [18, 4], [20, 4], [22, 5], [24, 5], [26, 5], [28, 5], [30, 6], [32, 6], [36, 6], [40, 7], [44, 7], [48, 8], [50, 8], [52, 8], [60, 9], [70, 10], [80, 10]];
  TR.forEach(function (t) { list.push({ type: "Tr", name: "Tr " + t[0] + "×" + t[1], d: t[0], P: t[1], drill: t[0] - t[1] }); });

  var TYPES = {
    M: { label: "Metrički", angle: 60, desc: "Metrički ISO navoj (ISO 261), kut profila 60°." },
    UNC: { label: "UNC", angle: 60, desc: "Unified grubi inčni navoj (ASME B1.1), kut profila 60°." },
    UNF: { label: "UNF", angle: 60, desc: "Unified fini inčni navoj (ASME B1.1), kut profila 60°." },
    G: { label: "G (BSPP)", angle: 55, desc: "Whitworthov cijevni cilindrični navoj (ISO 228-1), kut 55°. Ne brtvi u navoju (brtva/O-prsten)." },
    R: { label: "R/Rc (BSPT)", angle: 55, desc: "Whitworthov cijevni konični navoj 1:16 (ISO 7-1 / EN 10226), kut 55°. Brtvi u navoju. R = vanjski, Rc = unutarnji konični, Rp = unutarnji cilindrični." },
    NPT: { label: "NPT", angle: 60, desc: "Američki cijevni konični navoj 1:16 (ASME B1.20.1), kut 60°. Nije zamjenjiv s R/BSPT." },
    Tr: { label: "Trapezni Tr", angle: 30, desc: "Metrički trapezni navoj (ISO 2904), kut 30°. Za vretena i prijenos gibanja." }
  };

  // Geometrija po vrsti
  function geo(t) {
    var d = t.d, P = t.P, o = [];
    if (t.type === "Tr") {
      var ac = P <= 1.5 ? 0.15 : P <= 5 ? 0.25 : P <= 12 ? 0.5 : 1, h3 = 0.5 * P + ac;
      o.push(["Srednji promjer d2", d - 0.5 * P], ["Jezgra vijka d3", d - 2 * h3], ["Jezgra matice D1", d - P], ["Vanjski promjer matice D4", d + 2 * ac], ["Dubina navoja h3", h3]);
    } else if (t.type === "G" || t.type === "R") {
      o.push(["Srednji promjer d2", d - 0.640327 * P], ["Promjer jezgre d1", d - 1.280654 * P], ["Dubina navoja h", 0.640327 * P]);
    } else if (t.type === "NPT") {
      o.push(["Dubina navoja h", 0.8 * P], ["Konus", null]);
    } else {
      o.push(["Srednji promjer d2", d - 0.649519 * P], ["Jezgra vijka d3", d - 1.226869 * P], ["Jezgra matice D1", d - 1.082532 * P], ["Dubina navoja h3", 0.613435 * P]);
    }
    return o;
  }

  // Prepoznavanje: izmjereni vanjski promjer (mm) i korak (mm) ili TPI
  function identify(dm, P, tpi) {
    var Pm = P > 0 ? P : tpi > 0 ? IN / tpi : 0;
    return list.map(function (t) {
      var dd = Math.abs(dm - t.d) / t.d, dp = Pm ? Math.abs(Pm - t.P) / t.P : 0;
      return { t: t, dd: dd, dp: dp, score: dd + (Pm ? dp * 0.5 : 0) };
    }).filter(function (x) { return x.dd < 0.06 && (!Pm || x.dp < 0.04); })
      .sort(function (a, b) { return a.score - b.score; }).slice(0, 6);
  }

  return { list: list, TYPES: TYPES, geo: geo, identify: identify };
})();

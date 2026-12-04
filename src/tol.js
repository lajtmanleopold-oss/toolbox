// ===== Podaci i proračuni: ISO 286, ISO 2768, ISO 13920, navoji =====
// Sve vrijednosti odstupanja u µm (ISO 286), mjere u mm.
var TOL = (function () {
  // ---------- ISO 286-1: osnovne tolerancije IT1..IT18 (µm), nazivne mjere do 500 mm ----------
  var R13 = [3, 6, 10, 18, 30, 50, 80, 120, 180, 250, 315, 400, 500];
  var R13L = ["0–3", "3–6", "6–10", "10–18", "18–30", "30–50", "50–80", "80–120", "120–180", "180–250", "250–315", "315–400", "400–500"];
  var R25 = [3, 6, 10, 14, 18, 24, 30, 40, 50, 65, 80, 100, 120, 140, 160, 180, 200, 225, 250, 280, 315, 355, 400, 450, 500];
  var IT = [
    [0.8, 1.2, 2, 3, 4, 6, 10, 14, 25, 40, 60, 100, 140, 250, 400, 600, 1000, 1400],
    [1, 1.5, 2.5, 4, 5, 8, 12, 18, 30, 48, 75, 120, 180, 300, 480, 750, 1200, 1800],
    [1, 1.5, 2.5, 4, 6, 9, 15, 22, 36, 58, 90, 150, 220, 360, 580, 900, 1500, 2200],
    [1.2, 2, 3, 5, 8, 11, 18, 27, 43, 70, 110, 180, 270, 430, 700, 1100, 1800, 2700],
    [1.5, 2.5, 4, 6, 9, 13, 21, 33, 52, 84, 130, 210, 330, 520, 840, 1300, 2100, 3300],
    [1.5, 2.5, 4, 7, 11, 16, 25, 39, 62, 100, 160, 250, 390, 620, 1000, 1600, 2500, 3900],
    [2, 3, 5, 8, 13, 19, 30, 46, 74, 120, 190, 300, 460, 740, 1200, 1900, 3000, 4600],
    [2.5, 4, 6, 10, 15, 22, 35, 54, 87, 140, 220, 350, 540, 870, 1400, 2200, 3500, 5400],
    [3.5, 5, 8, 12, 18, 25, 40, 63, 100, 160, 250, 400, 630, 1000, 1600, 2500, 4000, 6300],
    [4.5, 7, 10, 14, 20, 29, 46, 72, 115, 185, 290, 460, 720, 1150, 1850, 2900, 4600, 7200],
    [6, 8, 12, 16, 23, 32, 52, 81, 130, 210, 320, 520, 810, 1300, 2100, 3200, 5200, 8100],
    [7, 9, 13, 18, 25, 36, 57, 89, 140, 230, 360, 570, 890, 1400, 2300, 3600, 5700, 8900],
    [8, 10, 15, 20, 27, 40, 63, 97, 155, 250, 400, 630, 970, 1550, 2500, 4000, 6300, 9700]
  ];
  function idx(arr, d) { for (var i = 0; i < arr.length; i++) if (d <= arr[i]) return i; return -1; }
  function itVal(d, g) { var i = idx(R13, d); return IT[i][g - 1]; }

  // ---------- ISO 286-2: osnovna odstupanja osovina (µm) ----------
  // gornje odstupanje es (a–h), po glavnim rasponima (13)
  var ES_MAIN = {
    d: [-20, -30, -40, -50, -65, -80, -100, -120, -145, -170, -190, -210, -230],
    e: [-14, -20, -25, -32, -40, -50, -60, -72, -85, -100, -110, -125, -135],
    f: [-6, -10, -13, -16, -20, -25, -30, -36, -43, -50, -56, -62, -68],
    g: [-2, -4, -5, -6, -7, -9, -10, -12, -14, -15, -17, -18, -20],
    h: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]
  };
  // c po finim rasponima (25)
  var ES_FINE = {
    c: [-60, -70, -80, -95, -95, -110, -110, -120, -130, -140, -150, -170, -180, -200, -210, -230, -240, -260, -280, -300, -330, -360, -400, -440, -480]
  };
  // donje odstupanje ei (k–u)
  var EI_MAIN = {
    k: [0, 1, 1, 1, 2, 2, 2, 3, 3, 4, 4, 4, 5], // vrijedi za IT4–IT7, inače 0
    m: [2, 4, 6, 7, 8, 9, 11, 13, 15, 17, 20, 21, 23],
    n: [4, 8, 10, 12, 15, 17, 20, 23, 27, 31, 34, 37, 40],
    p: [6, 12, 15, 18, 22, 26, 32, 37, 43, 50, 56, 62, 68]
  };
  var EI_FINE = {
    r: [10, 15, 19, 23, 23, 28, 28, 34, 34, 41, 43, 51, 54, 63, 65, 68, 77, 80, 84, 94, 98, 108, 114, 126, 132],
    s: [14, 19, 23, 28, 28, 35, 35, 43, 43, 53, 59, 71, 79, 92, 100, 108, 122, 130, 140, 158, 170, 190, 208, 232, 252],
    t: [null, null, null, null, null, null, 41, 48, 54, 66, 75, 91, 104, 122, 134, 146, 166, 180, 196, 218, 240, 268, 294, 330, 360],
    u: [18, 23, 28, 33, 33, 41, 48, 60, 70, 87, 102, 124, 144, 170, 190, 210, 236, 258, 284, 315, 350, 390, 435, 490, 540]
  };
  // j (samo j5, j6, j7) – donje odstupanje ei
  var J_SHAFT = {
    5: [-2, -2, -2, -3, -4, -5, -7, -9, -11, -13, -16, -18, -20],
    6: [-2, -2, -2, -3, -4, -5, -7, -9, -11, -13, -16, -18, -20],
    7: [-4, -4, -5, -6, -8, -10, -12, -15, -18, -21, -26, -28, -32]
  };
  // J (samo J6, J7, J8) – gornje odstupanje ES
  var J_HOLE = {
    6: [2, 5, 5, 6, 8, 10, 13, 16, 18, 22, 25, 29, 33],
    7: [4, 6, 8, 10, 12, 14, 18, 22, 26, 30, 36, 39, 43],
    8: [6, 10, 12, 15, 20, 24, 28, 34, 41, 47, 55, 60, 66]
  };

  var SHAFT_LETTERS = ["c", "d", "e", "f", "g", "h", "js", "j", "k", "m", "n", "p", "r", "s", "t", "u"];
  var HOLE_LETTERS = ["C", "D", "E", "F", "G", "H", "JS", "J", "K", "M", "N", "P", "R", "S", "T", "U"];

  function round3(x) { return Math.round(x * 1000) / 1000; }

  function jsHalf(it, g) {
    // ISO 286-1: za IT7–IT11 neparna vrijednost zaokružuje se na (IT−1)/2
    if (g >= 7 && g <= 11 && it % 2 === 1) return (it - 1) / 2;
    return it / 2;
  }

  function checkSize(d) {
    if (!(d > 0)) return "Unesite nazivnu mjeru veću od 0.";
    if (d > 500) return "Kalkulator pokriva nazivne mjere do 500 mm.";
    return null;
  }

  // Osovina: vraća {es, ei, it} u µm ili {err}
  function shaft(letter, g, d) {
    var e = checkSize(d); if (e) return { err: e };
    if (g < 1 || g > 18) return { err: "Kvaliteta mora biti IT1–IT18." };
    var i = idx(R13, d), f = idx(R25, d), it = IT[i][g - 1], es, ei;
    if (ES_MAIN[letter]) { es = ES_MAIN[letter][i]; ei = es - it; }
    else if (ES_FINE[letter]) { es = ES_FINE[letter][f]; ei = es - it; }
    else if (letter === "js") { var h = jsHalf(it, g); es = h; ei = -h; }
    else if (letter === "j") {
      if (!J_SHAFT[g]) return { err: "Polje j definirano je samo za j5, j6 i j7. Koristite js." };
      ei = J_SHAFT[g][i]; es = ei + it;
    } else if (letter === "k") {
      ei = (g >= 4 && g <= 7) ? EI_MAIN.k[i] : 0; es = ei + it;
    } else if (EI_MAIN[letter]) { ei = EI_MAIN[letter][i]; es = ei + it; }
    else if (EI_FINE[letter]) {
      ei = EI_FINE[letter][f];
      if (ei === null) return { err: "Polje " + letter + " nije definirano za mjere do 24 mm (koristite u)." };
      es = ei + it;
    } else return { err: "Nepoznato polje: " + letter };
    return { es: es, ei: ei, it: it };
  }

  function delta(d, g) {
    if (d <= 3 || g < 3 || g > 8) return 0;
    var i = idx(R13, d);
    return round3(IT[i][g - 1] - IT[i][g - 2]);
  }

  // Provrt: vraća {ES, EI, it} u µm ili {err}
  function hole(letter, g, d) {
    var e = checkSize(d); if (e) return { err: e };
    if (g < 1 || g > 18) return { err: "Kvaliteta mora biti IT1–IT18." };
    var i = idx(R13, d), it = IT[i][g - 1], L = letter.toLowerCase(), ES, EI, s;
    if (["c", "d", "e", "f", "g", "h"].indexOf(L) >= 0) {
      s = shaft(L, g, d); EI = -s.es; ES = EI + it;
    } else if (L === "js") { var h = jsHalf(it, g); ES = h; EI = -h; }
    else if (L === "j") {
      if (!J_HOLE[g]) return { err: "Polje J definirano je samo za J6, J7 i J8. Koristite JS." };
      ES = J_HOLE[g][i]; EI = ES - it;
    } else if (L === "k") {
      if (d <= 3 || g > 8) ES = 0;
      else ES = -EI_MAIN.k[i] + delta(d, g);
      EI = ES - it;
    } else if (L === "m") {
      if (d > 250 && d <= 315 && g === 6) ES = -9; // iznimka ISO 286-2
      else ES = -EI_MAIN.m[i] + (g <= 8 ? delta(d, g) : 0);
      EI = ES - it;
    } else if (L === "n") {
      if (d <= 3) ES = -4;
      else ES = g <= 8 ? -EI_MAIN.n[i] + delta(d, g) : 0;
      EI = ES - it;
    } else if (["p", "r", "s", "t", "u"].indexOf(L) >= 0) {
      s = shaft(L, g, d); if (s.err) return { err: s.err.replace("Polje " + L, "Polje " + letter).replace("koristite u", "koristite U") };
      ES = -s.ei + (g <= 7 ? delta(d, g) : 0); EI = ES - it;
    } else return { err: "Nepoznato polje: " + letter };
    return { ES: round3(ES), EI: round3(EI), it: it };
  }

  function fit(d, hl, hg, sl, sg) {
    var H = hole(hl, hg, d), S = shaft(sl, sg, d);
    if (H.err) return { err: "Provrt: " + H.err };
    if (S.err) return { err: "Osovina: " + S.err };
    var smax = round3(H.ES - S.ei), smin = round3(H.EI - S.es), type;
    if (smin >= 0) type = "zazor"; else if (smax <= 0) type = "preklop"; else type = "prijelaz";
    return { H: H, S: S, max: smax, min: smin, type: type };
  }

  // ---------- ISO 2768-1 ----------
  var I2768_LIN_R = [[0.5, 3], [3, 6], [6, 30], [30, 120], [120, 400], [400, 1000], [1000, 2000], [2000, 4000]];
  var I2768_LIN = {
    f: [0.05, 0.05, 0.1, 0.15, 0.2, 0.3, 0.5, null],
    m: [0.1, 0.1, 0.2, 0.3, 0.5, 0.8, 1.2, 2],
    c: [0.2, 0.3, 0.5, 0.8, 1.2, 2, 3, 4],
    v: [null, 0.5, 1, 1.5, 2.5, 4, 6, 8]
  };
  var I2768_RAD_R = [[0.5, 3], [3, 6], [6, Infinity]];
  var I2768_RAD = { f: [0.2, 0.5, 1], m: [0.2, 0.5, 1], c: [0.4, 1, 2], v: [0.4, 1, 2] };
  var I2768_ANG_R = [[0, 10], [10, 50], [50, 120], [120, 400], [400, Infinity]];
  // u kutnim minutama
  var I2768_ANG = { f: [60, 30, 20, 10, 5], m: [60, 30, 20, 10, 5], c: [90, 60, 30, 15, 10], v: [180, 120, 60, 30, 20] };
  // ISO 2768-2
  var I2768_2 = {
    flat: { r: [[0, 10], [10, 30], [30, 100], [100, 300], [300, 1000], [1000, 3000]], H: [0.02, 0.05, 0.1, 0.2, 0.3, 0.4], K: [0.05, 0.1, 0.2, 0.4, 0.6, 0.8], L: [0.1, 0.2, 0.4, 0.8, 1.2, 1.6] },
    perp: { r: [[0, 100], [100, 300], [300, 1000], [1000, 3000]], H: [0.2, 0.3, 0.4, 0.5], K: [0.4, 0.6, 0.8, 1], L: [0.6, 1, 1.5, 2] },
    sym: { r: [[0, 100], [100, 300], [300, 1000], [1000, 3000]], H: [0.5, 0.5, 0.5, 0.5], K: [0.6, 0.6, 0.8, 1], L: [0.6, 1, 1.5, 2] },
    run: { H: 0.1, K: 0.2, L: 0.5 }
  };
  // prvi raspon uključuje donju granicu, ostali: (od, do]
  function rIdx(ranges, x) {
    for (var i = 0; i < ranges.length; i++) {
      var a = ranges[i][0], b = ranges[i][1];
      if ((i === 0 ? x >= a : x > a) && x <= b) return i;
    }
    return -1;
  }

  // ---------- ISO 13920 ----------
  var I13920_LIN_R = [[2, 30], [30, 120], [120, 400], [400, 1000], [1000, 2000], [2000, 4000], [4000, 8000], [8000, 12000], [12000, 16000], [16000, 20000], [20000, Infinity]];
  var I13920_LIN = {
    A: [1, 1, 1, 2, 3, 4, 5, 6, 7, 8, 9],
    B: [1, 2, 2, 3, 4, 6, 8, 10, 12, 14, 16],
    C: [1, 3, 4, 6, 8, 11, 14, 18, 21, 24, 27],
    D: [1, 4, 7, 9, 12, 16, 21, 27, 32, 36, 40]
  };
  var I13920_ANG_R = [[0, 400], [400, 1000], [1000, Infinity]];
  var I13920_ANG = { A: [20, 15, 10], B: [45, 30, 20], C: [60, 45, 30], D: [90, 75, 60] }; // minute
  var I13920_ANG_MM = { A: [6, 4.5, 3], B: [13, 9, 6], C: [18, 13, 9], D: [26, 22, 18] }; // mm/m
  var I13920_GEO_R = [[30, 120], [120, 400], [400, 1000], [1000, 2000], [2000, 4000], [4000, 8000], [8000, 12000], [12000, 16000], [16000, 20000], [20000, Infinity]];
  var I13920_GEO = {
    E: [0.5, 1, 1.5, 2, 3, 4, 5, 6, 7, 8],
    F: [1, 1.5, 3, 4.5, 6, 8, 10, 12, 14, 16],
    G: [1.5, 3, 5.5, 9, 11, 16, 20, 22, 25, 25],
    H: [2.5, 5, 9, 14, 18, 26, 32, 36, 40, 40]
  };

  // ---------- Metrički navoji (ISO 261/262), provrti ISO 273, ključevi ISO 4032 ----------
  // [oznaka, d, korak, svrdlo za ureznicu, ISO273 fino, srednje, grubo, ključ]
  var THREADS = [
    ["M1", 1, 0.25, 0.75, null, null, null, null],
    ["M1.2", 1.2, 0.25, 0.95, null, null, null, null],
    ["M1.6", 1.6, 0.35, 1.25, 1.7, 1.8, 2, 3.2],
    ["M2", 2, 0.4, 1.6, 2.2, 2.4, 2.6, 4],
    ["M2.5", 2.5, 0.45, 2.05, 2.7, 2.9, 3.1, 5],
    ["M3", 3, 0.5, 2.5, 3.2, 3.4, 3.6, 5.5],
    ["M4", 4, 0.7, 3.3, 4.3, 4.5, 4.8, 7],
    ["M5", 5, 0.8, 4.2, 5.3, 5.5, 5.8, 8],
    ["M6", 6, 1, 5, 6.4, 6.6, 7, 10],
    ["M8", 8, 1.25, 6.8, 8.4, 9, 10, 13],
    ["M10", 10, 1.5, 8.5, 10.5, 11, 12, 16],
    ["M12", 12, 1.75, 10.2, 13, 13.5, 14.5, 18],
    ["M14", 14, 2, 12, 15, 15.5, 16.5, 21],
    ["M16", 16, 2, 14, 17, 17.5, 18.5, 24],
    ["M18", 18, 2.5, 15.5, 19, 20, 21, 27],
    ["M20", 20, 2.5, 17.5, 21, 22, 24, 30],
    ["M22", 22, 2.5, 19.5, 23, 24, 26, 34],
    ["M24", 24, 3, 21, 25, 26, 28, 36],
    ["M27", 27, 3, 24, 28, 30, 32, 41],
    ["M30", 30, 3.5, 26.5, 31, 33, 35, 46],
    ["M33", 33, 3.5, 29.5, 34, 36, 38, 50],
    ["M36", 36, 4, 32, 37, 39, 42, 55],
    ["M42", 42, 4.5, 37.5, 43, 45, 48, 65],
    ["M48", 48, 5, 43, 50, 52, 56, 75],
    ["M56", 56, 5.5, 50.5, 58, 62, 66, 85],
    ["M64", 64, 6, 58, 66, 70, 74, 95]
  ];
  // Najčešći fini koraci
  var FINE = { 8: [1], 10: [1, 1.25], 12: [1.25, 1.5], 14: [1.5], 16: [1.5], 18: [1.5, 2], 20: [1.5, 2], 22: [1.5, 2], 24: [2], 27: [2], 30: [2], 33: [2], 36: [3], 42: [3], 48: [3], 56: [4], 64: [4] };

  // ---------- Hrapavost: N-razredi (ISO 1302:1992) ----------
  var RA_N = [["N12", 50], ["N11", 25], ["N10", 12.5], ["N9", 6.3], ["N8", 3.2], ["N7", 1.6], ["N6", 0.8], ["N5", 0.4], ["N4", 0.2], ["N3", 0.1], ["N2", 0.05], ["N1", 0.025]];

  return {
    R13: R13, R13L: R13L, IT: IT, itVal: itVal, idx: idx, shaft: shaft, hole: hole, fit: fit, delta: delta,
    SHAFT_LETTERS: SHAFT_LETTERS, HOLE_LETTERS: HOLE_LETTERS,
    I2768_LIN_R: I2768_LIN_R, I2768_LIN: I2768_LIN, I2768_RAD_R: I2768_RAD_R, I2768_RAD: I2768_RAD,
    I2768_ANG_R: I2768_ANG_R, I2768_ANG: I2768_ANG, I2768_2: I2768_2, rIdx: rIdx,
    I13920_LIN_R: I13920_LIN_R, I13920_LIN: I13920_LIN, I13920_ANG_R: I13920_ANG_R, I13920_ANG: I13920_ANG,
    I13920_ANG_MM: I13920_ANG_MM, I13920_GEO_R: I13920_GEO_R, I13920_GEO: I13920_GEO,
    THREADS: THREADS, FINE: FINE, RA_N: RA_N, round3: round3
  };
})();
if (typeof module !== "undefined") module.exports = TOL;

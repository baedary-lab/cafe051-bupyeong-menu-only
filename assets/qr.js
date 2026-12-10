/* =====================================================================
   아주 작은 QR 코드 생성기 (byte 모드, 오류정정 M, 버전 1~10)
   - 인터넷 없이 포스터에서 바로 QR을 그리기 위해 직접 넣었습니다.
   - 엔트리: QRKit.make(text) → { size, modules: [[0|1]] }
   ===================================================================== */
(function (global) {
  "use strict";

  var EC_M = { /* version: [ecPerBlock, g1Blocks, g1Data, g2Blocks, g2Data] */
    1: [10, 1, 16, 0, 0], 2: [16, 1, 28, 0, 0], 3: [26, 1, 44, 0, 0],
    4: [18, 2, 32, 0, 0], 5: [24, 2, 43, 0, 0], 6: [16, 4, 27, 0, 0],
    7: [18, 4, 31, 0, 0], 8: [22, 2, 38, 2, 39], 9: [22, 3, 36, 2, 37],
    10: [26, 4, 43, 1, 44]
  };
  var TOTAL_CODEWORDS = { 1: 26, 2: 44, 3: 70, 4: 100, 5: 134, 6: 172, 7: 196, 8: 242, 9: 292, 10: 346 };
  var REMAINDER_BITS = { 1: 0, 2: 7, 3: 7, 4: 7, 5: 7, 6: 7, 7: 0, 8: 0, 9: 0, 10: 0 };
  var ALIGN = {
    1: [], 2: [6, 18], 3: [6, 22], 4: [6, 26], 5: [6, 30], 6: [6, 34],
    7: [6, 22, 38], 8: [6, 24, 42], 9: [6, 26, 46], 10: [6, 28, 50]
  };

  /* ── GF(256) ─────────────────────────────────────────────── */
  var EXP = new Array(512), LOG = new Array(256);
  (function () {
    var x = 1;
    for (var i = 0; i < 255; i++) {
      EXP[i] = x; LOG[x] = i;
      x <<= 1;
      if (x & 0x100) x ^= 0x11D;
    }
    for (var j = 255; j < 512; j++) EXP[j] = EXP[j - 255];
  })();

  function gmul(a, b) {
    if (a === 0 || b === 0) return 0;
    return EXP[LOG[a] + LOG[b]];
  }

  function generatorPoly(degree) {
    var poly = [1];
    for (var i = 0; i < degree; i++) {
      var next = new Array(poly.length + 1).fill(0);
      for (var j = 0; j < poly.length; j++) {
        next[j] ^= poly[j];
        next[j + 1] ^= gmul(poly[j], EXP[i]);
      }
      poly = next;
    }
    return poly;
  }

  function rsEncode(data, ecLen) {
    var gen = generatorPoly(ecLen);
    var rem = new Array(ecLen).fill(0);
    for (var i = 0; i < data.length; i++) {
      var factor = data[i] ^ rem[0];
      rem.shift();
      rem.push(0);
      for (var j = 0; j < ecLen; j++) rem[j] ^= gmul(gen[j + 1], factor);
    }
    return rem;
  }

  /* ── 데이터 준비 ─────────────────────────────────────────── */
  function utf8Bytes(str) {
    var out = [];
    for (var i = 0; i < str.length; i++) {
      var c = str.charCodeAt(i);
      if (c < 0x80) out.push(c);
      else if (c < 0x800) { out.push(0xC0 | (c >> 6), 0x80 | (c & 63)); }
      else if (c >= 0xD800 && c <= 0xDBFF && i + 1 < str.length) {
        var c2 = str.charCodeAt(++i);
        var cp = 0x10000 + ((c - 0xD800) << 10) + (c2 - 0xDC00);
        out.push(0xF0 | (cp >> 18), 0x80 | ((cp >> 12) & 63), 0x80 | ((cp >> 6) & 63), 0x80 | (cp & 63));
      } else { out.push(0xE0 | (c >> 12), 0x80 | ((c >> 6) & 63), 0x80 | (c & 63)); }
    }
    return out;
  }

  function dataCapacityBits(v) {
    var spec = EC_M[v];
    return (spec[1] * spec[2] + spec[3] * spec[4]) * 8;
  }

  function chooseVersion(bytes) {
    for (var v = 1; v <= 10; v++) {
      var cc = v <= 9 ? 8 : 16;
      if (4 + cc + bytes.length * 8 <= dataCapacityBits(v)) return v;
    }
    throw new Error("QR: 내용이 너무 깁니다 (버전 10까지 지원)");
  }

  function buildCodewords(bytes, v) {
    var bits = [];
    function push(val, len) { for (var i = len - 1; i >= 0; i--) bits.push((val >> i) & 1); }
    push(4, 4);                              // byte 모드
    push(bytes.length, v <= 9 ? 8 : 16);
    for (var i = 0; i < bytes.length; i++) push(bytes[i], 8);

    var cap = dataCapacityBits(v);
    var term = Math.min(4, cap - bits.length);
    push(0, term);
    while (bits.length % 8 !== 0) bits.push(0);

    var bytesOut = [];
    for (var b = 0; b < bits.length; b += 8) {
      var val = 0;
      for (var k = 0; k < 8; k++) val = (val << 1) | bits[b + k];
      bytesOut.push(val);
    }
    var pad = [0xEC, 0x11], p = 0;
    while (bytesOut.length * 8 < cap) {
      bytesOut.push(pad[p++ % 2]);
    }
    return bytesOut;
  }

  function interleave(data, v) {
    var spec = EC_M[v];
    var ecLen = spec[0], g1 = spec[1], d1 = spec[2], g2 = spec[3], d2 = spec[4];
    var blocks = [], pos = 0;
    for (var i = 0; i < g1; i++) { blocks.push(data.slice(pos, pos + d1)); pos += d1; }
    for (var j = 0; j < g2; j++) { blocks.push(data.slice(pos, pos + d2)); pos += d2; }
    var ecs = blocks.map(function (b) { return rsEncode(b, ecLen); });

    var out = [];
    var maxData = Math.max.apply(null, blocks.map(function (b) { return b.length; }));
    for (var c = 0; c < maxData; c++) {
      for (var b2 = 0; b2 < blocks.length; b2++) {
        if (c < blocks[b2].length) out.push(blocks[b2][c]);
      }
    }
    for (var c2 = 0; c2 < ecLen; c2++) {
      for (var b3 = 0; b3 < ecs.length; b3++) out.push(ecs[b3][c2]);
    }
    return out;
  }

  /* ── 매트릭스 ────────────────────────────────────────────── */
  function makeMatrix(v) {
    var size = 17 + 4 * v;
    var m = [], res = [];
    for (var r = 0; r < size; r++) {
      m.push(new Array(size).fill(0));
      res.push(new Array(size).fill(0));
    }
    return { size: size, m: m, res: res };
  }

  function setF(q, r, c, dark) {
    q.m[r][c] = dark ? 1 : 0;
    q.res[r][c] = 1;
  }

  function placeFinder(q, row, col) {
    for (var r = -1; r <= 7; r++) {
      for (var c = -1; c <= 7; c++) {
        var rr = row + r, cc = col + c;
        if (rr < 0 || cc < 0 || rr >= q.size || cc >= q.size) continue;
        var inside = (r >= 0 && r <= 6 && c >= 0 && c <= 6);
        var dark = false;
        if (inside) {
          dark = (r === 0 || r === 6 || c === 0 || c === 6) || (r >= 2 && r <= 4 && c >= 2 && c <= 4);
        }
        setF(q, rr, cc, dark);
      }
    }
  }

  function placeTiming(q) {
    for (var i = 8; i < q.size - 8; i++) {
      var dark = (i % 2 === 0);
      if (!q.res[6][i]) setF(q, 6, i, dark);
      if (!q.res[i][6]) setF(q, i, 6, dark);
    }
  }

  function placeAlignment(q, v) {
    var centers = ALIGN[v];
    if (!centers.length) return;
    var last = q.size - 7;
    centers.forEach(function (r) {
      centers.forEach(function (c) {
        if ((r === 6 && c === 6) || (r === 6 && c === last) || (r === last && c === 6)) return;
        for (var dr = -2; dr <= 2; dr++) {
          for (var dc = -2; dc <= 2; dc++) {
            var dark = Math.max(Math.abs(dr), Math.abs(dc)) !== 1;
            setF(q, r + dr, c + dc, dark);
          }
        }
      });
    });
  }

  function reserveFormat(q) {
    for (var i = 0; i <= 8; i++) {
      if (i !== 6) { setF(q, 8, i, false); setF(q, i, 8, false); }
    }
    setF(q, 8, 8, false);
    for (var j = 0; j < 8; j++) {
      setF(q, 8, q.size - 1 - j, false);
      setF(q, q.size - 1 - j, 8, false);
    }
    setF(q, q.size - 8, 8, true); // dark module
  }

  function placeVersion(q, v) {
    if (v < 7) return;
    var rem = v;
    for (var i = 0; i < 12; i++) rem = (rem << 1) ^ ((rem >>> 11) * 0x1F25);
    var bits = (v << 12) | rem;
    for (var b = 0; b < 18; b++) {
      var bit = (bits >> b) & 1;
      var a = q.size - 11 + (b % 3);
      var bb = Math.floor(b / 3);
      setF(q, bb, a, !!bit);
      setF(q, a, bb, !!bit);
    }
  }

  function placeData(q, codewords, v) {
    var bits = [];
    codewords.forEach(function (cw) {
      for (var i = 7; i >= 0; i--) bits.push((cw >> i) & 1);
    });
    for (var i = 0; i < REMAINDER_BITS[v]; i++) bits.push(0);

    var size = q.size, idx = 0;
    var up = true;
    for (var col = size - 1; col > 0; col -= 2) {
      if (col === 6) col--;
      for (var n = 0; n < size; n++) {
        var row = up ? size - 1 - n : n;
        for (var c = 0; c < 2; c++) {
          var cc = col - c;
          if (q.res[row][cc]) continue;
          q.m[row][cc] = bits[idx] || 0;
          idx++;
        }
      }
      up = !up;
    }
  }

  function maskFn(n, r, c) {
    switch (n) {
      case 0: return (r + c) % 2 === 0;
      case 1: return r % 2 === 0;
      case 2: return c % 3 === 0;
      case 3: return (r + c) % 3 === 0;
      case 4: return (Math.floor(r / 2) + Math.floor(c / 3)) % 2 === 0;
      case 5: return ((r * c) % 2) + ((r * c) % 3) === 0;
      case 6: return (((r * c) % 2) + ((r * c) % 3)) % 2 === 0;
      case 7: return (((r + c) % 2) + ((r * c) % 3)) % 2 === 0;
    }
    return false;
  }

  function applyMask(m, size, n) {
    for (var r = 0; r < size; r++) {
      for (var c = 0; c < size; c++) {
        if (m[r][c] === 2) continue; // 예약 영역 표시는 따로
        if (maskFn(n, r, c)) m[r][c] ^= 1;
      }
    }
  }

  function formatBits(mask) {
    var d = (0 << 3) | mask;          // 오류정정 M = 00
    var rem = d;
    for (var i = 0; i < 10; i++) rem = (rem << 1) ^ ((rem >>> 9) * 0x537);
    return ((d << 10) | rem) ^ 0x5412;
  }

  function placeFormat(q, mask) {
    var bits = formatBits(mask);
    // 위치 순서대로 최상위 비트(14)부터 내려간다.
    var seq = [[8, 0], [8, 1], [8, 2], [8, 3], [8, 4], [8, 5], [8, 7], [8, 8],
               [7, 8], [5, 8], [4, 8], [3, 8], [2, 8], [1, 8], [0, 8]];
    for (var i = 0; i < 15; i++) setF(q, seq[i][0], seq[i][1], !!((bits >> (14 - i)) & 1));
    // 두 번째 사본: 좌하단 세로 7칸 → 우상단 가로 8칸
    var seq2 = [];
    for (var j = 0; j < 7; j++) seq2.push([q.size - 1 - j, 8]);
    for (var k = 0; k < 8; k++) seq2.push([8, q.size - 8 + k]);
    for (var n = 0; n < 15; n++) setF(q, seq2[n][0], seq2[n][1], !!((bits >> (14 - n)) & 1));
  }

  function penalty(m, size) {
    var score = 0, r, c, i;
    // 규칙 1: 같은 색 5개 이상
    for (r = 0; r < size; r++) {
      var run = 1;
      for (c = 1; c < size; c++) {
        if (m[r][c] === m[r][c - 1]) { run++; }
        else { if (run >= 5) score += 3 + (run - 5); run = 1; }
      }
      if (run >= 5) score += 3 + (run - 5);
    }
    for (c = 0; c < size; c++) {
      var run2 = 1;
      for (r = 1; r < size; r++) {
        if (m[r][c] === m[r - 1][c]) { run2++; }
        else { if (run2 >= 5) score += 3 + (run2 - 5); run2 = 1; }
      }
      if (run2 >= 5) score += 3 + (run2 - 5);
    }
    // 규칙 2: 2x2 블록
    for (r = 0; r < size - 1; r++) {
      for (c = 0; c < size - 1; c++) {
        var v = m[r][c];
        if (v === m[r][c + 1] && v === m[r + 1][c] && v === m[r + 1][c + 1]) score += 3;
      }
    }
    // 규칙 3: 1:1:3:1:1 패턴
    var pat = [1, 0, 1, 1, 1, 0, 1];
    function matches(arr, start, len) {
      if (start < 0 || start + 7 > len) return false;
      for (var x = 0; x < 7; x++) if (arr[start + x] !== pat[x]) return false;
      return true;
    }
    for (r = 0; r < size; r++) {
      for (c = 0; c < size; c++) {
        if (c + 7 <= size) {
          var rowSeg = m[r].slice(c, c + 7);
          if (matches(rowSeg, 0, 7)) {
            var before = m[r].slice(Math.max(0, c - 4), c);
            var after = m[r].slice(c + 7, c + 11);
            if (zeroRun(before, c) || zeroRun(after, 4)) score += 40;
          }
        }
      }
    }
    for (c = 0; c < size; c++) {
      var colArr = [];
      for (r = 0; r < size; r++) colArr.push(m[r][c]);
      for (r = 0; r + 7 <= size; r++) {
        if (matches(colArr.slice(r, r + 7), 0, 7)) {
          var b2 = colArr.slice(Math.max(0, r - 4), r);
          var a2 = colArr.slice(r + 7, r + 11);
          if (zeroRun(b2, r) || zeroRun(a2, 4)) score += 40;
        }
      }
    }
    // 규칙 4: 어두운 칸 비율
    var dark = 0;
    for (r = 0; r < size; r++) for (c = 0; c < size; c++) dark += m[r][c] ? 1 : 0;
    var pct = (dark * 100) / (size * size);
    var k5 = Math.floor(Math.abs(pct - 50) / 5);
    score += k5 * 10;
    return score;
  }

  function zeroRun(arr, want) {
    if (!arr.length) return true; // 가장자리는 흰색으로 간주
    if (arr.length < 4) return true;
    for (var i = 0; i < arr.length; i++) if (arr[i] !== 0) return false;
    return true;
  }

  function make(text) {
    var bytes = utf8Bytes(String(text));
    var v = chooseVersion(bytes);
    var cw = buildCodewords(bytes, v);
    var inter = interleave(cw, v);

    var best = null;
    for (var mask = 0; mask < 8; mask++) {
      var q = makeMatrix(v);
      placeFinder(q, 0, 0);
      placeFinder(q, 0, q.size - 7);
      placeFinder(q, q.size - 7, 0);
      placeTiming(q);
      placeAlignment(q, v);
      reserveFormat(q);
      placeVersion(q, v);
      placeData(q, inter, v);

      // 데이터 영역만 마스킹 (예약 영역은 q.res 로 구분)
      for (var r = 0; r < q.size; r++) {
        for (var c = 0; c < q.size; c++) {
          if (!q.res[r][c] && maskFn(mask, r, c)) q.m[r][c] ^= 1;
        }
      }
      placeFormat(q, mask);
      var p = penalty(q.m, q.size);
      if (!best || p < best.p) best = { p: p, m: q.m, size: q.size, mask: mask, version: v };
    }
    return best;
  }

  function toSvg(text, opts) {
    opts = opts || {};
    var q = make(text);
    var quiet = opts.quiet == null ? 4 : opts.quiet;
    var total = q.size + quiet * 2;
    var path = "";
    for (var r = 0; r < q.size; r++) {
      for (var c = 0; c < q.size; c++) {
        if (q.m[r][c]) path += "M" + (c + quiet) + " " + (r + quiet) + "h1v1h-1z";
      }
    }
    return {
      version: q.version, mask: q.mask, size: q.size,
      svg: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + total + ' ' + total +
        '" shape-rendering="crispEdges" role="img" aria-label="QR code"><rect width="' + total +
        '" height="' + total + '" fill="#fff"/><path d="' + path + '" fill="#111"/></svg>'
    };
  }

  global.QRKit = { make: make, toSvg: toSvg };
})(typeof window !== "undefined" ? window : globalThis);

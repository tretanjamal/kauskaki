/* Properti panggung L2-L6 (brief bagian 6, 9d): ikon kebutuhan, benda flanel, latar Prakarya, Taman, Teras, Ruang Tengah,
   dan keadaan panggung L3 (jendela, hujan, kipas, lampu, gelap). Memakai sistem "Panggung Flanel" yang sama dengan seni.js
   (flanel, jahitan, garis benang 3-4 px, bayangan padat). */
(function (S) {
  'use strict';
  var W = S.W, n = S.n, rr = S.rr, flanel = S.flanel, jahit = S.jahit, kotakFlanel = S.kotakFlanel, gelap = S.gelap, terang = S.terang, KAYU = S.KAYU;
  var B = W.benang;
  function garis(d, w) { return '<path d="' + d + '" stroke="' + B + '" stroke-width="' + (w || 3) + '" fill="none" stroke-linecap="round" stroke-linejoin="round"/>'; }

  /* ---------------------------------------------------------------- ikon kebutuhan (kotak 48, satu warna) */
  var IK = {
    krayon: function (c) { return '<g transform="rotate(-35 24 24)"><rect x="18" y="12" width="12" height="28" rx="2" fill="' + c + '"/><path d="M18 12l6-9 6 9z" fill="' + c + '"/><rect x="18" y="18" width="12" height="4" fill="#fff" opacity=".6"/></g>'; },
    gunting: function (c) { return '<circle cx="14" cy="36" r="7" fill="none" stroke="' + c + '" stroke-width="4"/><circle cx="34" cy="36" r="7" fill="none" stroke="' + c + '" stroke-width="4"/><path d="M18 31L34 6M30 31L14 6" stroke="' + c + '" stroke-width="5" stroke-linecap="round"/>'; },
    lem: function (c) { return '<rect x="14" y="16" width="20" height="28" rx="5" fill="' + c + '"/><path d="M19 16l3-10h4l3 10z" fill="' + c + '"/><rect x="18" y="24" width="12" height="10" rx="2" fill="#fff" opacity=".6"/>'; },
    penggaris: function (c) { var s = '<rect x="4" y="17" width="40" height="14" rx="2" fill="' + c + '"/>'; for (var i = 8; i < 42; i += 5) s += '<rect x="' + i + '" y="17" width="2" height="' + (i % 10 === 8 ? 8 : 5) + '" fill="#fff" opacity=".7"/>'; return s; },
    penghapus: function (c) { return '<path d="M8 30l14-16h18l-14 16z" fill="' + c + '"/><path d="M8 30h18v8H8z" fill="' + c + '" opacity=".75"/><path d="M26 30l14-16v8l-14 16z" fill="' + c + '" opacity=".55"/>'; },
    pensil: function (c) { return '<g transform="rotate(40 24 24)"><rect x="20" y="4" width="9" height="30" fill="' + c + '"/><path d="M20 34l4.5 9 4.5-9z" fill="' + c + '"/><rect x="20" y="4" width="9" height="5" fill="#fff" opacity=".6"/></g>'; },
    jendela: function (c) { return '<rect x="7" y="7" width="34" height="34" rx="3" fill="none" stroke="' + c + '" stroke-width="5"/><path d="M24 7v34M7 24h34" stroke="' + c + '" stroke-width="4"/>'; },
    kipas: function (c) { var s = ''; for (var k = 0; k < 3; k++) s += '<ellipse cx="24" cy="12" rx="6" ry="11" fill="' + c + '" transform="rotate(' + (k * 120) + ' 24 24)"/>'; return s + '<circle cx="24" cy="24" r="5" fill="' + c + '"/>'; },
    lampu: function (c) { return '<path d="M24 5a13 13 0 0 1 8 23v6H16v-6A13 13 0 0 1 24 5z" fill="' + c + '"/><rect x="17" y="37" width="14" height="5" rx="2" fill="' + c + '"/>'; },
    cuci: function (c) { return '<path d="M12 30q0-12 12-12t12 12v6q-12 6-24 0z" fill="' + c + '"/><circle cx="14" cy="12" r="4" fill="none" stroke="' + c + '" stroke-width="3"/><circle cx="26" cy="8" r="3" fill="none" stroke="' + c + '" stroke-width="3"/><circle cx="36" cy="14" r="4" fill="none" stroke="' + c + '" stroke-width="3"/>'; },
    ayunan: function (c) { return '<path d="M6 42L14 6h20l8 36" stroke="' + c + '" stroke-width="4" fill="none" stroke-linejoin="round"/><path d="M19 6v24M29 6v24" stroke="' + c + '" stroke-width="3"/><rect x="16" y="30" width="16" height="5" rx="2" fill="' + c + '"/>'; },
    layang: function (c) { return '<path d="M24 4l14 16-14 16-14-16z" fill="' + c + '"/><path d="M24 36q-4 6 2 8t-2 4" stroke="' + c + '" stroke-width="3" fill="none"/>'; },
    sekop: function (c) { return '<path d="M24 4v22" stroke="' + c + '" stroke-width="5" stroke-linecap="round"/><path d="M14 26h20l-3 12q-7 6-14 0z" fill="' + c + '"/>'; },
    kamera: function (c) { return '<path d="M6 16h10l3-5h10l3 5h10v24H6z" fill="' + c + '"/><circle cx="24" cy="27" r="8" fill="#fff" opacity=".7"/><circle cx="24" cy="27" r="4" fill="' + c + '"/>'; },
    kucing: function (c) { return '<path d="M10 20l4-12 7 8h6l7-8 4 12v10q0 12-14 12T10 30z" fill="' + c + '"/><circle cx="19" cy="26" r="2.5" fill="#fff"/><circle cx="29" cy="26" r="2.5" fill="#fff"/>'; },
    balok: function (c) { return '<rect x="8" y="28" width="15" height="14" rx="2" fill="' + c + '"/><rect x="25" y="28" width="15" height="14" rx="2" fill="' + c + '" opacity=".8"/><rect x="16" y="12" width="15" height="14" rx="2" fill="' + c + '" opacity=".9"/>'; },
    tv: function (c) { return '<rect x="5" y="10" width="38" height="26" rx="4" fill="' + c + '"/><rect x="10" y="15" width="28" height="16" rx="2" fill="#fff" opacity=".55"/><path d="M18 42h12M24 36v6" stroke="' + c + '" stroke-width="4" stroke-linecap="round"/>'; },
    rumah: function (c) { return '<path d="M5 24L24 7l19 17h-5v18H10V24z" fill="' + c + '"/><rect x="20" y="30" width="8" height="12" fill="#fff" opacity=".6"/>'; },
    panas: function (c) { var s = '<circle cx="24" cy="24" r="9" fill="' + c + '"/>'; for (var k = 0; k < 8; k++) s += '<rect x="22" y="2" width="4" height="8" rx="2" fill="' + c + '" transform="rotate(' + (k * 45) + ' 24 24)"/>'; return s; },
    hujan: function (c) { return '<path d="M12 26a9 9 0 0 1 4-17 11 11 0 0 1 20 3 8 8 0 0 1 0 14z" fill="' + c + '"/><path d="M15 32l-3 8M25 32l-3 8M35 32l-3 8" stroke="' + c + '" stroke-width="3.5" stroke-linecap="round"/>'; },
    gelap: function (c) { return '<path d="M30 6a18 18 0 1 0 12 30A15 15 0 0 1 30 6z" fill="' + c + '"/>'; },
    main: function (c) { return '<circle cx="15" cy="12" r="6" fill="' + c + '"/><circle cx="33" cy="12" r="6" fill="' + c + '"/><path d="M5 40q2-18 10-18t10 18M23 40q2-18 10-18t10 18" fill="' + c + '"/>'; },
    hadiah: function (c) { return '<rect x="8" y="20" width="32" height="22" rx="3" fill="' + c + '"/><rect x="6" y="14" width="36" height="8" rx="2" fill="' + c + '"/><path d="M24 14v28" stroke="#fff" stroke-width="4" opacity=".6"/><path d="M24 14q-10-12-12-2M24 14q10-12 12-2" stroke="' + c + '" stroke-width="4" fill="none"/>'; },
    kembali: function (c) { return '<path d="M30 10H18a10 10 0 0 0 0 20h16" stroke="' + c + '" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M30 22l10 8-10 8z" fill="' + c + '"/>'; },
    kacamata: function (c) { return '<circle cx="14" cy="26" r="8" fill="none" stroke="' + c + '" stroke-width="4"/><circle cx="34" cy="26" r="8" fill="none" stroke="' + c + '" stroke-width="4"/><path d="M22 26h4M6 24L2 18M42 24l4-6" stroke="' + c + '" stroke-width="4" stroke-linecap="round"/>'; },
    naskah: function (c) { return '<rect x="9" y="5" width="30" height="38" rx="3" fill="' + c + '"/><path d="M15 14h18M15 22h18M15 30h12" stroke="#fff" stroke-width="3" opacity=".7" stroke-linecap="round"/>'; },
    sutradara: function (c) { return '<path d="M6 18h36v22H6z" fill="' + c + '"/><path d="M6 10l34-6 2 8-34 6z" fill="' + c + '"/><path d="M14 9l4 6M24 7l4 6M34 5l4 6" stroke="#fff" stroke-width="3" opacity=".7"/>'; }
  };
  Object.keys(IK).forEach(function (k) { S.IKON[k] = IK[k]; });

  /* ---------------------------------------------------------------- benda flanel di panggung (titik tengah x, y) */
  var WARNA_BENDA = { krayon: W.denim, gunting: '#E66A9A', lem: '#FFFFFF', penggaris: W.kuning, penghapus: '#E66A9A', pensil: W.kuning, bola: W.jingga,
    layang: '#2E9C91', sekop: W.denim, kamera: '#5A5A6E', balok: W.jingga, botol: '#9FD6EE', kotakPensil: '#8E5BB5', buku: W.hijau };
  function benda(nama, x, y, o) {
    o = o || {};
    var s = o.s || 1, c = o.warna || WARNA_BENDA[nama] || W.kraft, isi = '';
    switch (nama) {
      case 'krayon': isi = '<g transform="rotate(-20)"><rect x="-8" y="-26" width="16" height="44" rx="3" fill="' + c + '" stroke="' + B + '" stroke-width="3"/><path d="M-8 -26L0 -42L8 -26Z" fill="' + c + '" stroke="' + B + '" stroke-width="3" stroke-linejoin="round"/><rect x="-8" y="-12" width="16" height="7" fill="#FFF4DF" opacity=".7"/></g>'; break;
      case 'gunting': isi = '<circle cx="-12" cy="16" r="10" fill="none" stroke="' + c + '" stroke-width="7"/><circle cx="12" cy="16" r="10" fill="none" stroke="' + c + '" stroke-width="7"/><circle cx="-12" cy="16" r="10" fill="none" stroke="' + B + '" stroke-width="2"/><circle cx="12" cy="16" r="10" fill="none" stroke="' + B + '" stroke-width="2"/>' +
        '<path d="M-6 8L12 -30M6 8L-12 -30" stroke="#C9D2DA" stroke-width="7" stroke-linecap="round"/><path d="M-6 8L12 -30M6 8L-12 -30" stroke="' + B + '" stroke-width="2" stroke-linecap="round" fill="none"/>'; break;
      case 'lem': isi = flanel(rr(-14, -16, 28, 38, 7), c) + '<path d="M-6 -16l3 -14h6l3 14z" fill="' + W.jingga + '" stroke="' + B + '" stroke-width="3" stroke-linejoin="round"/><rect x="-10" y="-4" width="20" height="12" rx="2" fill="' + W.denim + '"/>'; break;
      case 'penggaris': isi = '<rect x="-40" y="-9" width="80" height="18" rx="3" fill="' + c + '" stroke="' + B + '" stroke-width="3"/>' + [-30, -20, -10, 0, 10, 20, 30].map(function (t) { return '<path d="M' + t + ' -9v7" stroke="' + B + '" stroke-width="2"/>'; }).join(''); break;
      case 'penghapus': isi = flanel(rr(-18, -10, 36, 20, 5), c) + '<rect x="-18" y="-10" width="14" height="20" rx="4" fill="' + W.denim + '" stroke="' + B + '" stroke-width="3"/>'; break;
      case 'pensil': isi = '<g transform="rotate(' + (o.patah ? 0 : -30) + ')">' + (o.patah ?
        '<rect x="-34" y="-6" width="30" height="12" fill="' + c + '" stroke="' + B + '" stroke-width="3"/><path d="M-4 -6l5 4-4 3 4 5H-4z" fill="' + c + '" stroke="' + B + '" stroke-width="2.5"/><g transform="translate(14 6) rotate(18)"><rect x="0" y="-6" width="16" height="12" fill="' + c + '" stroke="' + B + '" stroke-width="3"/><path d="M16 -6l12 6-12 6z" fill="#E7CFA2" stroke="' + B + '" stroke-width="3" stroke-linejoin="round"/></g>' :
        '<rect x="-30" y="-6" width="46" height="12" fill="' + c + '" stroke="' + B + '" stroke-width="3"/><path d="M16 -6l14 6-14 6z" fill="#E7CFA2" stroke="' + B + '" stroke-width="3" stroke-linejoin="round"/><rect x="-36" y="-6" width="8" height="12" rx="2" fill="#E66A9A" stroke="' + B + '" stroke-width="3"/>') + '</g>'; break;
      case 'bola': isi = '<circle r="22" fill="' + c + '" stroke="' + B + '" stroke-width="3.5"/><path d="M-22 0Q0 -12 22 0M0 -22Q-10 0 0 22" stroke="' + B + '" stroke-width="2.5" fill="none"/>'; break;
      case 'layang': isi = '<path d="M0 -40L30 0L0 40L-30 0Z" fill="' + c + '" stroke="' + B + '" stroke-width="3.5" stroke-linejoin="round"/><path d="M0 -40V40M-30 0H30" stroke="' + B + '" stroke-width="2.5"/>' +
        (o.sobek ? '<path d="M6 -28l8 10-6 4 10 12" stroke="' + B + '" stroke-width="3" fill="none" stroke-linejoin="round"/><path d="M8 -26l6 8-5 4 7 9" stroke="#FFF4DF" stroke-width="2" fill="none"/>' : '') +
        '<path d="M0 40q-10 14 4 22t-4 20" stroke="' + B + '" stroke-width="2.5" fill="none"/><path d="M-4 54l8 4M-2 70l8 -2" stroke="' + W.jingga + '" stroke-width="5" stroke-linecap="round"/>'; break;
      case 'sekop': isi = '<rect x="-4" y="-40" width="8" height="40" rx="3" fill="' + KAYU + '" stroke="' + B + '" stroke-width="3"/><path d="M-16 0h32l-4 22q-12 8-24 0z" fill="' + c + '" stroke="' + B + '" stroke-width="3.5" stroke-linejoin="round"/>'; break;
      case 'kamera': isi = flanel(rr(-30, -18, 60, 40, 8), c) + '<rect x="-12" y="-26" width="24" height="10" rx="3" fill="' + c + '" stroke="' + B + '" stroke-width="3"/><circle cy="2" r="13" fill="#9FD6EE" stroke="' + B + '" stroke-width="3.5"/><circle cx="-4" cy="-2" r="4" fill="#fff"/><circle cx="20" cy="-10" r="4" fill="' + W.kuning + '" stroke="' + B + '" stroke-width="2"/>'; break;
      case 'balok': isi = [[-30, 0, W.jingga], [0, 0, W.denim], [-15, -30, '#5BAA4A']].slice(0, o.jumlah || 3).map(function (b) { return kotakFlanel(b[0] - 14, b[1] - 14, 28, 28, 4, b[2], { bayang: false, jahit: false }); }).join(''); break;
      case 'botol': isi = '<path d="M-12 -18h24v40q0 6-6 6h-12q-6 0-6-6z" fill="' + c + '" stroke="' + B + '" stroke-width="3.5"/><rect x="-7" y="-30" width="14" height="12" rx="3" fill="' + W.denim + '" stroke="' + B + '" stroke-width="3"/><path d="M-12 2h24" stroke="#fff" stroke-width="3" opacity=".7"/>'; break;
      case 'kotakPensil': isi = flanel(rr(-34, -14, 68, 28, 10), c) + '<path d="M-28 -4h56" stroke="' + B + '" stroke-width="2.5" stroke-dasharray="4 4"/><circle cx="24" cy="-4" r="4" fill="' + W.kuning + '" stroke="' + B + '" stroke-width="2"/>'; break;
      default: return '';
    }
    return '<g transform="translate(' + n(x) + ' ' + n(y) + ') scale(' + s + ')">' + isi + '</g>';
  }

  /* ---------------------------------------------------------------- latar baru */
  function dasarRuang(g, dinding, lantai, tinggi) {
    var x = g.ox, y = g.oy, w = g.ow, h = g.oh, t = tinggi || .64;
    return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" fill="' + dinding + '"/>' +
      '<rect x="' + x + '" y="' + n(y + h * t) + '" width="' + w + '" height="' + n(h * (1 - t)) + '" fill="' + lantai + '"/><rect x="' + x + '" y="' + n(y + h * t) + '" width="' + w + '" height="8" fill="' + gelap(lantai, .15) + '"/>';
  }
  function akhiri(g) { return '<rect x="' + g.ox + '" y="' + g.oy + '" width="' + g.ow + '" height="' + g.oh + '" fill="url(#sapuan)"/>'; }
  /* Ruang Prakarya: rak bahan, untaian kertas, papan karya */
  function latarPrakarya(g) {
    var x = g.ox, y = g.oy, w = g.ow, h = g.oh, s = dasarRuang(g, '#F6E1C4', '#D9B98A');
    var d = 'M' + x + ' ' + (y + 26);
    for (var i = 0; i < 12; i++) d += 'Q' + n(x + w * (i + .5) / 12) + ' ' + (y + 46) + ' ' + n(x + w * (i + 1) / 12) + ' ' + (y + 26);
    s += garis(d, 2.5);
    for (var j = 0; j < 12; j++) s += '<path d="M' + n(x + w * (j + .3) / 12) + ' ' + (y + 36) + 'l14 0 -7 22z" fill="' + [W.kuning, '#E66A9A', '#2E9C91', W.jingga][j % 4] + '" stroke="' + B + '" stroke-width="2"/>';
    var rx = x + w * .62, ry = y + 70;
    s += '<rect x="' + n(rx) + '" y="' + ry + '" width="' + n(w * .3) + '" height="120" rx="6" fill="' + KAYU + '" stroke="' + B + '" stroke-width="4"/>';
    [0, 1].forEach(function (b) { s += '<rect x="' + n(rx + 8) + '" y="' + (ry + 56 + b * 56) + '" width="' + n(w * .3 - 16) + '" height="6" fill="' + gelap(KAYU, .3) + '"/>'; });
    [[18, '#E66A9A'], [48, W.kuning], [78, '#2E9C91'], [118, W.denim], [150, W.jingga], [182, '#8E5BB5']].forEach(function (k, t) {
      if (rx + k[0] + 24 > x + w * .92) return;
      s += '<rect x="' + n(rx + k[0]) + '" y="' + (ry + 20 + (t % 2) * 56) + '" width="24" height="34" rx="4" fill="' + k[1] + '" stroke="' + B + '" stroke-width="2.5"/>';
    });
    var px = x + w * .12, py = y + 70;
    s += '<rect x="' + n(px) + '" y="' + py + '" width="200" height="110" rx="6" fill="#C79A63" stroke="' + B + '" stroke-width="4"/>';
    s += '<circle cx="' + n(px + 46) + '" cy="' + (py + 52) + '" r="24" fill="' + W.kuning + '" stroke="' + B + '" stroke-width="3"/><path d="M' + n(px + 96) + ' ' + (py + 84) + 'l26 -46 26 46z" fill="#2E9C91" stroke="' + B + '" stroke-width="3"/><path d="M' + n(px + 150) + ' ' + (py + 84) + 'q14 -40 30 0z" fill="#E66A9A" stroke="' + B + '" stroke-width="3"/>';
    return s + akhiri(g);
  }
  /* Taman sekolah: langit, awan, pagar, pohon, rumput */
  function latarTaman(g, o) {
    var x = g.ox, y = g.oy, w = g.ow, h = g.oh, s = '';
    s += '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" fill="' + (o.mendung ? '#AFC3CF' : '#BFE3F2') + '"/>';
    s += '<circle cx="' + n(x + w - 90) + '" cy="' + (y + 54) + '" r="30" fill="' + W.kuning + '" stroke="' + B + '" stroke-width="3"/>';
    [[.18, 50, 1], [.5, 36, .8], [.74, 70, .9]].forEach(function (a) {
      var cx = x + w * a[0], cy = y + a[1];
      s += '<g class="awan-geser"><ellipse cx="' + n(cx) + '" cy="' + cy + '" rx="' + n(52 * a[2]) + '" ry="' + n(18 * a[2]) + '" fill="#fff"/><ellipse cx="' + n(cx + 30 * a[2]) + '" cy="' + n(cy - 10) + '" rx="' + n(32 * a[2]) + '" ry="' + n(16 * a[2]) + '" fill="#fff"/></g>';
    });
    var yp = y + h * .5;
    for (var px = x + 6; px < x + w; px += 34) s += '<path d="M' + px + ' ' + n(yp + 50) + 'V' + n(yp) + 'l9 -10 9 10V' + n(yp + 50) + 'z" fill="#FFF4DF" stroke="' + B + '" stroke-width="2.5"/>';
    s += '<rect x="' + x + '" y="' + n(yp + 14) + '" width="' + w + '" height="7" fill="#E7CFA2" stroke="' + B + '" stroke-width="2"/>';
    s += '<rect x="' + (x + 64) + '" y="' + n(y + 70) + '" width="24" height="' + n(h * .5) + '" fill="' + KAYU + '" stroke="' + B + '" stroke-width="3"/>' +
      '<circle cx="' + (x + 76) + '" cy="' + (y + 70) + '" r="66" fill="#6FA85A" stroke="' + B + '" stroke-width="4"/><circle cx="' + (x + 40) + '" cy="' + (y + 100) + '" r="40" fill="#5E9A4C" stroke="' + B + '" stroke-width="3"/>';
    s += '<rect x="' + x + '" y="' + n(y + h * .64) + '" width="' + w + '" height="' + n(h * .36) + '" fill="#8CC56E"/><rect x="' + x + '" y="' + n(y + h * .64) + '" width="' + w + '" height="8" fill="#6FA85A"/>';
    for (var k = 0; k < 18; k++) s += '<path d="M' + n(x + 20 + k * w / 18) + ' ' + n(y + h * .82) + 'l4 -10 4 10" stroke="#5E9A4C" stroke-width="3" fill="none"/>';
    return s + akhiri(g);
  }
  /* Teras rumah Nia: dinding rumah, atap, pot bunga, lantai ubin (pintu digambar sebagai properti) */
  function latarTeras(g) {
    var x = g.ox, y = g.oy, w = g.ow, h = g.oh, s = '';
    s += '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" fill="#BFE3F2"/>';
    s += '<rect x="' + x + '" y="' + (y + 40) + '" width="' + w + '" height="' + n(h * .6) + '" fill="#E9C9A0"/>';
    for (var b = x; b < x + w; b += 60) s += '<path d="M' + b + ' ' + (y + 40) + 'v' + n(h * .6) + '" stroke="rgba(58,35,22,.08)" stroke-width="10"/>';
    s += '<path d="M' + (x - 10) + ' ' + (y + 46) + 'L' + n(x + w / 2) + ' ' + (y - 6) + 'L' + (x + w + 10) + ' ' + (y + 46) + 'Z" fill="#B5523B" stroke="' + B + '" stroke-width="4" stroke-linejoin="round"/>';
    s += '<rect x="' + n(x + w * .12) + '" y="' + (y + 80) + '" width="120" height="90" rx="4" fill="#9FD6EE" stroke="' + B + '" stroke-width="4"/><path d="M' + n(x + w * .12 + 60) + ' ' + (y + 80) + 'v90M' + n(x + w * .12) + ' ' + (y + 125) + 'h120" stroke="' + B + '" stroke-width="4"/>';
    var ty = y + h * .64;
    s += '<rect x="' + x + '" y="' + n(ty) + '" width="' + w + '" height="' + n(h * .36) + '" fill="#D9A989"/>';
    for (var t = x; t < x + w; t += 54) s += '<path d="M' + t + ' ' + n(ty) + 'v' + n(h * .36) + '" stroke="rgba(58,35,22,.18)" stroke-width="2"/>';
    s += '<path d="M' + x + ' ' + n(ty + h * .18) + 'h' + w + '" stroke="rgba(58,35,22,.18)" stroke-width="2"/>';
    [x + w * .82, x + w * .92].forEach(function (px) {
      s += '<path d="M' + n(px - 20) + ' ' + n(ty - 4) + 'h40l-6 -34h-28z" fill="' + W.jingga + '" stroke="' + B + '" stroke-width="3" transform="translate(0 4)"/>' +
        '<circle cx="' + n(px) + '" cy="' + n(ty - 50) + '" r="18" fill="#5BAA4A" stroke="' + B + '" stroke-width="3"/><circle cx="' + n(px - 6) + '" cy="' + n(ty - 56) + '" r="6" fill="#E66A9A"/>';
    });
    return s + akhiri(g);
  }
  /* Ruang tengah rumah Nia: dinding bergaris, foto keluarga (tanpa wajah), karpet, dapur kecil di kanan */
  function latarRumah(g) {
    var x = g.ox, y = g.oy, w = g.ow, h = g.oh, s = dasarRuang(g, '#F3D9C2', '#B98A5E');
    for (var b = x + 20; b < x + w; b += 44) s += '<rect x="' + b + '" y="' + y + '" width="16" height="' + n(h * .64) + '" fill="rgba(230,106,154,.12)"/>';
    s += '<rect x="' + n(x + w * .3) + '" y="' + (y + 40) + '" width="90" height="70" rx="4" fill="#FFF4DF" stroke="' + B + '" stroke-width="4"/><path d="M' + n(x + w * .3 + 10) + ' ' + (y + 100) + 'l22 -28 18 18 14 -12 16 22z" fill="#5BAA4A"/><circle cx="' + n(x + w * .3 + 66) + '" cy="' + (y + 60) + '" r="8" fill="' + W.kuning + '"/>';
    var kx = x + w - 200, ky = y + h * .64;
    s += '<rect x="' + n(kx) + '" y="' + n(ky - 70) + '" width="200" height="70" fill="#E7CFA2" stroke="' + B + '" stroke-width="3.5"/><rect x="' + n(kx) + '" y="' + n(ky - 82) + '" width="200" height="14" fill="#FFF4DF" stroke="' + B + '" stroke-width="3"/>';
    s += '<rect x="' + n(kx + 30) + '" y="' + n(ky - 100) + '" width="44" height="20" rx="4" fill="#5A5A6E" stroke="' + B + '" stroke-width="3"/><rect x="' + n(kx + 120) + '" y="' + n(ky - 170) + '" width="70" height="60" rx="4" fill="#9FD6EE" stroke="' + B + '" stroke-width="3.5"/>';
    s += '<ellipse cx="' + n(x + w * .42) + '" cy="' + n(y + h * .86) + '" rx="' + n(w * .24) + '" ry="26" fill="#E66A9A" stroke="' + B + '" stroke-width="3"/><ellipse cx="' + n(x + w * .42) + '" cy="' + n(y + h * .86) + '" rx="' + n(w * .18) + '" ry="16" fill="none" stroke="#FFF4DF" stroke-width="3" stroke-dasharray="8 6"/>';
    return s + akhiri(g);
  }
  S.LATAR.prakarya = latarPrakarya; S.LATAR.taman = latarTaman; S.LATAR.teras = latarTeras; S.LATAR.rumah = latarRumah;
  S.LATAR.aula = function (g) { return dasarRuang(g, '#5A2A44', '#7A4A2A') + '<rect x="' + g.ox + '" y="' + g.oy + '" width="' + g.ow + '" height="' + g.oh + '" fill="rgba(20,10,6,.25)"/>'; };

  /* ---------------------------------------------------------------- properti besar */
  /* meja kerja kardus; benda di atasnya {nama, dx} */
  function mejaKerja(x, y, w, isi) {
    var s = '<rect x="' + (x + 12) + '" y="' + (y + 18) + '" width="14" height="70" fill="' + gelap(KAYU, .2) + '" stroke="' + B + '" stroke-width="3"/><rect x="' + (x + w - 26) + '" y="' + (y + 18) + '" width="14" height="70" fill="' + gelap(KAYU, .2) + '" stroke="' + B + '" stroke-width="3"/>';
    s += flanel(rr(x, y, w, 22, 6), W.kraft, { polos: true }) + '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="22" rx="6" fill="url(#kardus)"/>';
    (isi || []).forEach(function (b) { s += benda(b.nama, x + b.dx, y - (b.dy || 16), b); });
    return s;
  }
  /* ayunan kayu; terisi: nama tokoh tidak digambar di sini (boneka tetap di lapisan isi) */
  function ayunan(x, y) {
    return garis('M' + (x - 90) + ' ' + y + 'L' + (x - 60) + ' ' + (y - 250) + 'H' + (x + 60) + 'L' + (x + 90) + ' ' + y, 7) +
      '<path d="M' + (x - 90) + ' ' + y + 'L' + (x - 60) + ' ' + (y - 250) + 'H' + (x + 60) + 'L' + (x + 90) + ' ' + y + '" stroke="' + W.jingga + '" stroke-width="4" fill="none" stroke-linejoin="round"/>' +
      '<g class="ayun" style="transform-origin:' + x + 'px ' + (y - 250) + 'px">' + garis('M' + (x - 30) + ' ' + (y - 250) + 'V' + (y - 90) + 'M' + (x + 30) + ' ' + (y - 250) + 'V' + (y - 90), 3) +
      kotakFlanel(x - 40, y - 92, 80, 14, 4, W.denim, { bayang: false, jahit: false }) + '</g>';
  }
  function bakPasir(x, y, w, tinggi) {
    var s = '<rect x="' + x + '" y="' + (y - 40) + '" width="' + w + '" height="40" rx="6" fill="' + KAYU + '" stroke="' + B + '" stroke-width="3.5"/>' +
      '<path d="M' + (x + 8) + ' ' + (y - 36) + 'q' + (w / 4) + ' -14 ' + (w / 2 - 8) + ' -4t' + (w / 2 - 8) + ' 4" fill="#F3D58C" stroke="' + B + '" stroke-width="3"/>';
    for (var i = 0; i < (tinggi || 0); i++) s += '<path d="M' + (x + w / 2 - 34 + i * 6) + ' ' + (y - 40 - i * 22) + 'h' + (68 - i * 12) + 'l-6 -22h-' + (56 - i * 12) + 'z" fill="#E9C36E" stroke="' + B + '" stroke-width="3"/>';
    if (tinggi >= 3) s += garis('M' + (x + w / 2) + ' ' + (y - 106) + 'v-24', 3) + '<path d="M' + (x + w / 2) + ' ' + (y - 130) + 'l18 6 -18 6z" fill="#E66A9A" stroke="' + B + '" stroke-width="2"/>';
    return s;
  }
  function sofa(x, y) {
    return flanel(rr(x, y - 110, 260, 70, 22), '#4A7FD0') + flanel(rr(x - 14, y - 70, 288, 60, 18), '#4A7FD0') + jahit(rr(x + 10, y - 100, 240, 50, 14), 'rgba(255,244,223,.5)') +
      '<rect x="' + (x + 6) + '" y="' + (y - 12) + '" width="14" height="14" fill="' + B + '"/><rect x="' + (x + 240) + '" y="' + (y - 12) + '" width="14" height="14" fill="' + B + '"/>';
  }
  function televisi(x, y, nyala) {
    return '<rect x="' + (x - 20) + '" y="' + (y - 20) + '" width="190" height="24" rx="4" fill="' + KAYU + '" stroke="' + B + '" stroke-width="3.5"/>' +
      '<rect x="' + x + '" y="' + (y - 124) + '" width="150" height="100" rx="10" fill="#3A3A4E" stroke="' + B + '" stroke-width="4"/>' +
      '<rect x="' + (x + 10) + '" y="' + (y - 114) + '" width="130" height="80" rx="4" fill="' + (nyala ? '#9FD6EE' : '#24242E') + '"/>' +
      '<path d="M' + (x + 30) + ' ' + (y - 106) + 'l24 22" stroke="rgba(255,255,255,.15)" stroke-width="8" stroke-linecap="round"/>';
  }
  function mangkukKucing(x, y, isi) {
    return '<path d="M' + (x - 26) + ' ' + (y - 18) + 'h52l-8 18h-36z" fill="#E66A9A" stroke="' + B + '" stroke-width="3" stroke-linejoin="round"/>' +
      (isi ? '<ellipse cx="' + x + '" cy="' + (y - 18) + '" rx="22" ry="6" fill="#B5523B" stroke="' + B + '" stroke-width="2.5"/>' : '');
  }

  /* ---------------------------------------------------------------- keadaan panggung L3 */
  /* jendela dengan keadaan {terbuka, hujan, mendung}; titik kiri atas bingkai (x, y) */
  function jendelaKeadaan(x, y, w, h, k) {
    k = k || {};
    var langit = k.hujan ? '#7F97AB' : k.mendung ? '#A9B7C2' : '#9FD6EE', s = '';
    s += '<rect x="' + (x - 8) + '" y="' + (y - 8) + '" width="' + (w + 16) + '" height="' + (h + 16) + '" rx="6" fill="' + W.kraft + '" stroke="' + B + '" stroke-width="4"/><rect x="' + (x - 8) + '" y="' + (y - 8) + '" width="' + (w + 16) + '" height="' + (h + 16) + '" rx="6" fill="url(#kardus)"/>';
    s += '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" fill="' + langit + '" stroke="' + B + '" stroke-width="3"/>';
    if (!k.hujan && !k.mendung) s += '<circle cx="' + (x + w - 30) + '" cy="' + (y + 30) + '" r="16" fill="' + W.kuning + '"/><ellipse cx="' + (x + 50) + '" cy="' + (y + 60) + '" rx="30" ry="12" fill="#fff"/>';
    if (k.hujan || k.mendung) s += '<ellipse cx="' + (x + 50) + '" cy="' + (y + 22) + '" rx="44" ry="16" fill="#6E7F8E"/><ellipse cx="' + (x + 110) + '" cy="' + (y + 18) + '" rx="38" ry="14" fill="#6E7F8E"/>';
    if (k.hujan) { s += '<g class="hujan-jendela">'; for (var i = 0; i < 9; i++) s += '<path d="M' + (x + 12 + i * 16) + ' ' + (y + 36 + (i % 3) * 18) + 'l-5 14" stroke="#DCEBF5" stroke-width="3" stroke-linecap="round"/>'; s += '</g>'; }
    if (k.terbuka) {
      s += '<path d="M' + x + ' ' + y + 'l-34 14v' + (h - 28) + 'l34 14z" fill="#CFE9F5" stroke="' + B + '" stroke-width="3.5" stroke-linejoin="round"/><path d="M' + (x + w) + ' ' + y + 'l34 14v' + (h - 28) + 'l-34 14z" fill="#CFE9F5" stroke="' + B + '" stroke-width="3.5" stroke-linejoin="round"/>';
      if (!k.hujan) s += '<g class="angin">' + garis('M' + (x + w + 50) + ' ' + (y + 40) + 'q30 -10 60 0M' + (x + w + 46) + ' ' + (y + 70) + 'q36 -10 70 0', 3) + '</g>';
    } else s += '<path d="M' + (x + w / 2) + ' ' + y + 'V' + (y + h) + 'M' + x + ' ' + (y + h / 2) + 'H' + (x + w) + '" stroke="' + B + '" stroke-width="5"/>';
    s += '<path d="M' + (x - 6) + ' ' + (y - 4) + 'Q' + (x + w * .2) + ' ' + (y + h * .4) + ' ' + (x - 2) + ' ' + (y + h + 4) + 'L' + (x - 20) + ' ' + (y + h + 4) + 'L' + (x - 20) + ' ' + (y - 4) + 'Z" fill="#E66A9A" stroke="' + B + '" stroke-width="3"/>';
    return s;
  }
  function kipasDinding(x, y, nyala) {
    var s = '<rect x="' + (x - 6) + '" y="' + (y + 30) + '" width="12" height="34" fill="#C9D2DA" stroke="' + B + '" stroke-width="3"/><circle cx="' + x + '" cy="' + y + '" r="40" fill="rgba(255,255,255,.35)" stroke="' + B + '" stroke-width="3.5"/>';
    s += '<g class="' + (nyala ? 'putar' : '') + '" style="transform-origin:' + x + 'px ' + y + 'px">';
    for (var k = 0; k < 3; k++) s += '<ellipse cx="' + x + '" cy="' + (y - 18) + '" rx="10" ry="20" fill="#2E9C91" stroke="' + B + '" stroke-width="2.5" transform="rotate(' + (k * 120) + ' ' + x + ' ' + y + ')"/>';
    s += '</g><circle cx="' + x + '" cy="' + y + '" r="8" fill="' + W.kuning + '" stroke="' + B + '" stroke-width="3"/>';
    for (var r = 0; r < 4; r++) s += '<path d="M' + (x - 40) + ' ' + (y - 30 + r * 20) + 'h80" stroke="' + B + '" stroke-width="1.5" opacity=".5"/>';
    return s;
  }
  function lampuGantung(x, y, nyala) {
    var s = '';
    if (nyala) s += '<circle cx="' + x + '" cy="' + (y + 44) + '" r="90" fill="url(#pendarKuning)" opacity=".9"/><circle cx="' + x + '" cy="' + (y + 44) + '" r="54" fill="rgba(255,224,138,.35)"/>';
    s += garis('M' + x + ' ' + (y - 40) + 'V' + (y + 10), 3) + '<path d="M' + (x - 34) + ' ' + (y + 36) + 'Q' + x + ' ' + (y - 4) + ' ' + (x + 34) + ' ' + (y + 36) + 'Z" fill="' + W.denim + '" stroke="' + B + '" stroke-width="3.5" stroke-linejoin="round"/>';
    s += '<circle cx="' + x + '" cy="' + (y + 40) + '" r="12" fill="' + (nyala ? '#FFE08A' : '#8C877E') + '" stroke="' + B + '" stroke-width="3"/>';
    return s;
  }
  /* hujan masuk lewat jendela: genangan dan kertas basah di lantai */
  function genangan(x, y) {
    return '<ellipse cx="' + x + '" cy="' + y + '" rx="70" ry="12" fill="#9FC7DE" stroke="' + B + '" stroke-width="2.5"/><rect x="' + (x + 30) + '" y="' + (y - 18) + '" width="46" height="30" rx="2" fill="#E8EEF2" stroke="' + B + '" stroke-width="2.5" transform="rotate(12 ' + (x + 53) + ' ' + (y - 3) + ')"/>';
  }
  /* tetes keringat di dekat kepala boneka */
  function keringat(x, y) {
    return [[0, 0], [26, 14]].map(function (p) { return '<path d="M' + (x + p[0]) + ' ' + (y + p[1]) + 'q-8 12 0 16q8 -4 0 -16z" fill="#9FD6EE" stroke="' + B + '" stroke-width="2"/>'; }).join('');
  }
  /* lapisan gelap saat mendung dan lampu mati */
  function redup(g, kuat) { return '<rect x="' + g.ox + '" y="' + g.oy + '" width="' + g.ow + '" height="' + g.oh + '" fill="rgba(24,26,52,' + (kuat || .38) + ')" pointer-events="none"/>'; }
  /* tetes hujan di seluruh bukaan panggung (adegan hujan di luar, mis. Soki Jadi Guru) */
  function hujanLuar(g, jml) {
    var s = '<g class="hujan-jatuh">', r = S.acak(7);
    for (var i = 0; i < (jml || 26); i++) { var x = g.ox + r() * g.ow, y = g.oy + r() * g.oh * .6; s += '<path d="M' + n(x) + ' ' + n(y) + 'l-6 18" stroke="#DCEBF5" stroke-width="3" stroke-linecap="round" opacity=".8"/>'; }
    return s + '</g>';
  }
  /* kilau penanda fakta panggung (kursi kosong, krayon patah) */
  function kilau(x, y) {
    return '<g class="kilau">' + [[0, 0, 12], [24, -16, 7], [-20, -20, 6]].map(function (k) { return '<path d="M' + (x + k[0]) + ' ' + (y + k[1] - k[2]) + 'l' + (k[2] * .3) + ' ' + (k[2] * .7) + ' ' + (k[2] * .7) + ' ' + (k[2] * .3) + '-' + (k[2] * .7) + ' ' + (k[2] * .3) + '-' + (k[2] * .3) + ' ' + (k[2] * .7) + '-' + (k[2] * .3) + '-' + (k[2] * .7) + '-' + (k[2] * .7) + '-' + (k[2] * .3) + ' ' + (k[2] * .7) + '-' + (k[2] * .3) + 'z" fill="' + W.kuning + '" stroke="' + B + '" stroke-width="2"/>'; }).join('') + '</g>';
  }

  S.benda = benda; S.mejaKerja = mejaKerja; S.ayunan = ayunan; S.bakPasir = bakPasir; S.sofa = sofa; S.televisi = televisi; S.mangkukKucing = mangkukKucing;
  S.jendelaKeadaan = jendelaKeadaan; S.kipasDinding = kipasDinding; S.lampuGantung = lampuGantung; S.genangan = genangan; S.keringat = keringat; S.redup = redup;
  S.hujanLuar = hujanLuar; S.kilau = kilau;
})(Seni);

/* Seni "Panggung Flanel" Teater Kaus Kaki (478): semua boneka, Kak Ayu, panggung, properti, dan ikon digambar kode (SVG)
   supaya mulut, mata, dan lengan bisa dianimasikan. Berasal dari mockup Fase 0 (GDD bagian 3) dan tetap satu berkas supaya
   mockup dan gim memakai sistem yang sama. Wadah ber-id (#wadah-lampu, #wadah-sayap, #wadah-properti, #wadah-isi) diperbarui saat bermain. */
var Seni = (function () {
  'use strict';

  var W = { benang: '#3A2316', krem: '#FFF4DF', plum: '#6E1F4F', hijau: '#2A7D46', kuning: '#FFC53A', jingga: '#F28C28', denim: '#2E5C9E', kraft: '#C9925A' };
  var KAOS = [
    ['toska', '#2E9C91', 'Toska'], ['kuning', '#F7C548', 'Kuning'], ['jingga', '#F28C28', 'Jingga'], ['merahJambu', '#E66A9A', 'Merah Jambu'],
    ['ungu', '#8E5BB5', 'Ungu'], ['biru', '#4A7FD0', 'Biru'], ['hijau', '#5BAA4A', 'Hijau'], ['abu', '#9A9A9A', 'Abu-abu']
  ];
  var KULIT = '#9C6B47', RAMBUT = '#2B1B14', RONGGA = '#4A1236', LIDAH = '#E66A9A', KAYU = '#8A5A3B', GELAP = '#2A1422';

  /* Tokoh bawaan (brief bagian 4b). */
  var TOKOH = {
    soki: { warna: '#2E9C91', ujung: '#F7C548', rambut: 'jambul', warnaRambut: '#F7C548', kancing: 'beda' },
    nia: { warna: '#F7C548', ujung: '#FFE6A3', rambut: 'kepang', warnaRambut: '#7A4A2A', aksesori: ['bunga'] },
    bimo: { warna: '#4A7FD0', ujung: '#B4CDF2', rambut: 'berdiri', warnaRambut: RAMBUT, aksesori: ['topiPet'] },
    rara: { warna: '#E66A9A', ujung: '#F8C9D9', rambut: 'poni', warnaRambut: '#5A3220', aksesori: ['pita'] },
    tito: { warna: '#9A9A9A', ujung: '#DAD5CC', rambut: 'keriting', warnaRambut: RAMBUT, motif: 'bintik' },
    wulan: { warna: '#8E5BB5', ujung: '#D2BCE6', rambut: 'sanggul', warnaRambut: '#A29E96', aksesori: ['kacamata', 'kardigan'] },
    dewi: { warna: '#7FB7E6', ujung: '#D3E7F8', rambut: 'gelombang', warnaRambut: RAMBUT, aksesori: ['celemek'] },
    udin: { warna: '#8A5A3B', ujung: '#CDA683', rambut: 'tidak', aksesori: ['kumis', 'topiLebar'] },
    oyen: { warna: '#F28C28', ujung: '#FFDCAE', jenis: 'kucing', rambut: 'tidak', motif: 'garis', kancing: 'bulat', warnaKancing: '#2F5A2C' }
  };

  /* ---------------------------------------------------------------- dasar */
  function rgb(h) { h = h.replace('#', ''); return [0, 2, 4].map(function (i) { return parseInt(h.slice(i, i + 2), 16); }); }
  function campur(a, b, t) {
    var x = rgb(a), y = rgb(b);
    return '#' + x.map(function (v, i) { var c = Math.round(v + (y[i] - v) * t); return (c < 16 ? '0' : '') + c.toString(16); }).join('');
  }
  function gelap(c, t) { return campur(c, '#1A0E08', t === undefined ? 0.25 : t); }
  function terang(c, t) { return campur(c, '#FFFFFF', t === undefined ? 0.3 : t); }
  function acak(seed) { var s = (seed >>> 0) || 1; return function () { s = (Math.imul(s, 1664525) + 1013904223) >>> 0; return s / 4294967296; }; }
  function n(v) { return Math.round(v * 10) / 10; }
  function rr(x, y, w, h, r) {
    return 'M' + n(x + r) + ' ' + n(y) + 'H' + n(x + w - r) + 'A' + r + ' ' + r + ' 0 0 1 ' + n(x + w) + ' ' + n(y + r) + 'V' + n(y + h - r) +
      'A' + r + ' ' + r + ' 0 0 1 ' + n(x + w - r) + ' ' + n(y + h) + 'H' + n(x + r) + 'A' + r + ' ' + r + ' 0 0 1 ' + n(x) + ' ' + n(y + h - r) +
      'V' + n(y + r) + 'A' + r + ' ' + r + ' 0 0 1 ' + n(x + r) + ' ' + n(y) + 'Z';
  }
  function svg(w, h, isi, extra) {
    return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + w + ' ' + h + '" width="' + w + '" height="' + h + '"' + (extra || '') + '>' + isi + '</svg>';
  }

  function seratTile(a, b, seed) {
    var r = acak(seed), s = '';
    for (var i = 0; i < 30; i++) {
      var x = r() * 48, y = r() * 48, t = r() * Math.PI, L = 2 + r() * 3.5;
      s += '<line x1="' + n(x) + '" y1="' + n(y) + '" x2="' + n(x + Math.cos(t) * L) + '" y2="' + n(y + Math.sin(t) * L) + '" stroke="' + (i % 2 ? a : b) + '"/>';
    }
    return s;
  }
  function defs() {
    var s = '<defs>';
    s += '<pattern id="serat" width="48" height="48" patternUnits="userSpaceOnUse"><g stroke-width="1.2" stroke-linecap="round">' +
      seratTile('rgba(255,255,255,.14)', 'rgba(40,20,10,.08)', 11) + '</g></pattern>';
    s += '<pattern id="kardus" width="10" height="10" patternUnits="userSpaceOnUse"><line x1="2" y1="0" x2="2" y2="10" stroke="rgba(58,35,22,.10)" stroke-width="3"/></pattern>';
    var r = acak(23), b = '';
    for (var i = 0; i < 16; i++) {
      var x = r() * 120, y = r() * 120, w = 18 + r() * 34;
      b += '<path d="M' + n(x) + ' ' + n(y) + 'q' + n(w / 2) + ' ' + n(-3 + r() * 6) + ' ' + n(w) + ' ' + n(-2 + r() * 4) + '" stroke="' +
        (i % 2 ? 'rgba(255,255,255,.16)' : 'rgba(58,35,22,.07)') + '" stroke-width="' + n(4 + r() * 6) + '" fill="none" stroke-linecap="round"/>';
    }
    s += '<pattern id="sapuan" width="120" height="120" patternUnits="userSpaceOnUse">' + b + '</pattern>';
    s += '<radialGradient id="sorot" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#FFE7A3" stop-opacity=".5"/><stop offset="1" stop-color="#FFE7A3" stop-opacity="0"/></radialGradient>';
    s += '<linearGradient id="kerucut" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFE9B0" stop-opacity=".38"/><stop offset="1" stop-color="#FFE9B0" stop-opacity="0"/></linearGradient>';
    s += '<linearGradient id="dindingAula" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3E2721"/><stop offset=".5" stop-color="#5E3D31"/><stop offset="1" stop-color="#2E1D19"/></linearGradient>';
    s += '<linearGradient id="kaca" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFD98A"/><stop offset="1" stop-color="#F2A65A"/></linearGradient>';
    [['Hijau', '#8BF0A8', W.hijau], ['Jingga', '#FFD08A', W.jingga], ['Plum', '#F08CC8', W.plum], ['Kuning', '#FFF2B8', '#FFC53A']].forEach(function (g) {
      s += '<radialGradient id="pendar' + g[0] + '" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="' + g[1] + '" stop-opacity=".95"/><stop offset=".5" stop-color="' + g[2] +
        '" stop-opacity=".5"/><stop offset="1" stop-color="' + g[2] + '" stop-opacity="0"/></radialGradient>';
    });
    return s + '</defs>';
  }
  /* Defs dipasang sekali di dokumen; tekstur flanel juga disediakan untuk CSS lewat --serat. */
  function pasangDefs() {
    if (document.getElementById('seni-defs')) return;
    var d = document.createElement('div');
    d.innerHTML = '<svg id="seni-defs" width="0" height="0" style="position:absolute;width:0;height:0" aria-hidden="true">' + defs() + '</svg>';
    document.body.insertBefore(d.firstChild, document.body.firstChild);
    var t = '<svg xmlns="http://www.w3.org/2000/svg" width="48" height="48"><g stroke-width="1.2" stroke-linecap="round">' +
      seratTile('rgba(255,255,255,.2)', 'rgba(40,20,10,.08)', 5) + '</g></svg>';
    document.documentElement.style.setProperty('--serat', 'url("data:image/svg+xml,' + encodeURIComponent(t) + '")');
  }

  function flanel(d, warna, o) {
    o = o || {};
    return '<path d="' + d + '" fill="' + warna + '" stroke="' + (o.garis || W.benang) + '" stroke-width="' + (o.tebal || 3.5) + '" stroke-linejoin="round"/>' +
      (o.polos ? '' : '<path d="' + d + '" fill="url(#serat)"/>');
  }
  function jahit(d, warna, o) {
    o = o || {};
    return '<path d="' + d + '" fill="none" stroke="' + (warna || 'rgba(255,244,223,.8)') + '" stroke-width="' + (o.tebal || 2.2) + '" stroke-dasharray="' + (o.pola || '6 5') + '" stroke-linecap="round"/>';
  }
  function kotakFlanel(x, y, w, h, r, warna, o) {
    o = o || {};
    var s = o.bayang === false ? '' : '<path d="' + rr(x + 3, y + 7, w, h, r) + '" fill="rgba(25,12,6,.25)"/>';
    s += flanel(rr(x, y, w, h, r), warna, o);
    if (o.jahit !== false) s += jahit(rr(x + 8, y + 8, w - 16, h - 16, Math.max(3, r - 6)), o.warnaJahit);
    return s;
  }
  function benang(d, warna, tebal) {
    tebal = tebal || 6;
    return '<path d="' + d + '" stroke="' + W.benang + '" stroke-width="' + (tebal + 3.5) + '" fill="none" stroke-linecap="round" stroke-linejoin="round"/>' +
      '<path d="' + d + '" stroke="' + warna + '" stroke-width="' + tebal + '" fill="none" stroke-linecap="round" stroke-linejoin="round"/>';
  }

  /* ---------------------------------------------------------------- boneka kaus kaki */
  /* Titik asal boneka: tengah bawah di garis papan depan panggung. Garis mulut y -205; kepala atas naik mulut*30 px. */
  var nomor = 0;
  function kepalaT(m, miring) { return 'translate(0 ' + n(-m * 30) + ') rotate(' + n(-m * 4 + (miring || 0)) + ' 0 -205)'; }
  function ronggaD(m) { var a = m * 30; return 'M-80 -204Q0 -197 80 -204L80 ' + n(-204 - a) + 'Q0 ' + n(-196 - a) + ' -80 ' + n(-204 - a) + 'Z'; }

  function kancing(x, y, r, warna, o) {
    o = o || {};
    var c = warna || '#2A1810', s;
    if (o.hati) {
      var d = 'M' + n(x) + ' ' + n(y + r * .85) + 'C' + n(x - r * 1.35) + ' ' + n(y - r * .05) + ' ' + n(x - r * .75) + ' ' + n(y - r * 1.15) + ' ' + n(x) + ' ' + n(y - r * .4) +
        'C' + n(x + r * .75) + ' ' + n(y - r * 1.15) + ' ' + n(x + r * 1.35) + ' ' + n(y - r * .05) + ' ' + n(x) + ' ' + n(y + r * .85) + 'Z';
      s = '<path d="' + d + '" fill="' + c + '" stroke="' + W.benang + '" stroke-width="2.5" stroke-linejoin="round"/>';
    } else {
      s = '<circle cx="' + n(x) + '" cy="' + n(y) + '" r="' + r + '" fill="' + c + '" stroke="' + W.benang + '" stroke-width="2.5"/>' +
        '<circle cx="' + n(x) + '" cy="' + n(y) + '" r="' + n(r * .72) + '" fill="none" stroke="' + terang(c, .22) + '" stroke-width="1.6"/>';
    }
    var k = r * .26;
    [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(function (p) { s += '<circle cx="' + n(x + p[0] * k) + '" cy="' + n(y + p[1] * k + r * .12) + '" r="' + n(r * .09) + '" fill="' + terang(c, .3) + '" opacity=".7"/>'; });
    if (o.kilau !== false) s += '<ellipse cx="' + n(x - r * .38) + '" cy="' + n(y - r * .4) + '" rx="' + n(r * .3) + '" ry="' + n(r * .2) + '" fill="#fff" opacity=".95" transform="rotate(-30 ' + n(x - r * .38) + ' ' + n(y - r * .4) + ')"/>';
    return s;
  }
  function kelopak(x, y, r, f, warna, senyum) {
    if (f <= 0) return '';
    r += 2;
    if (f >= 1) {
      var bulu = senyum ? 'M' + n(x - r * .75) + ' ' + n(y + 3) + 'Q' + n(x) + ' ' + n(y - r * .55) + ' ' + n(x + r * .75) + ' ' + n(y + 3)
        : 'M' + n(x - r * .75) + ' ' + n(y) + 'Q' + n(x) + ' ' + n(y + r * .5) + ' ' + n(x + r * .75) + ' ' + n(y);
      return '<circle cx="' + n(x) + '" cy="' + n(y) + '" r="' + r + '" fill="' + warna + '" stroke="' + W.benang + '" stroke-width="2.5"/>' +
        '<path d="' + bulu + '" stroke="' + W.benang + '" stroke-width="3.5" fill="none" stroke-linecap="round"/>';
    }
    var yc = y - r + 2 * r * f, dx = Math.sqrt(Math.max(0, r * r - (yc - y) * (yc - y)));
    return '<path d="M' + n(x - dx) + ' ' + n(yc) + 'A' + r + ' ' + r + ' 0 ' + (f > .5 ? 1 : 0) + ' 1 ' + n(x + dx) + ' ' + n(yc) + 'Z" fill="' + warna +
      '" stroke="' + W.benang + '" stroke-width="2.5" stroke-linejoin="round"/>';
  }
  function alis(x, y, miring, warna) {
    return '<path d="M' + n(x - 14) + ' ' + n(y + miring) + 'Q' + n(x) + ' ' + n(y - 6) + ' ' + n(x + 14) + ' ' + n(y - miring) +
      '" stroke="' + warna + '" stroke-width="6" fill="none" stroke-linecap="round"/>';
  }

  /* Keadaan wajah: kelopak [kiri, kanan], alis (naik, miring dalam), pipi, miring kepala. */
  var EKSPRESI = {
    senang: { kelopak: 0, naik: 0, miring: 0, pipi: .45, sudut: true },
    penasaran: { kelopak: 0, naik: 10, miring: -2, pipi: .2, kepala: 7 },
    cemas: { kelopak: .22, naik: 4, miring: 6, pipi: 0, gelombang: true },
    malu: { kelopak: .55, naik: 0, miring: 4, pipi: .95, kepala: -6 },
    bangga: { kelopak: 1, senyum: true, naik: 8, miring: -2, pipi: .6, sudut: true },
    kaget: { kelopak: 0, naik: 14, miring: 0, pipi: 0 }
  };

  function rambut(j, c) {
    var s = '';
    if (j === 'jambul') {
      [[-24, -292], [-12, -301], [2, -307], [15, -302], [24, -293]].forEach(function (p) { s += benang('M' + p[0] + ' ' + (p[1] + 8) + 'a8 8 0 1 1 .1 0', c, 5); });
    } else if (j === 'kuncir') {
      [-1, 1].forEach(function (k) {
        s += benang('M' + (k * 58) + ' -272Q' + (k * 96) + ' -286 ' + (k * 114) + ' -256', c, 10) + benang('M' + (k * 60) + ' -266Q' + (k * 94) + ' -262 ' + (k * 108) + ' -238', c, 10);
        s += '<circle cx="' + (k * 60) + '" cy="-270" r="8" fill="' + W.plum + '" stroke="' + W.benang + '" stroke-width="2.5"/>';
      });
    } else if (j === 'kepang') {
      [-1, 1].forEach(function (k) {
        for (var i = 4; i >= 0; i--) s += '<ellipse cx="' + n(k * (84 + i * 4)) + '" cy="' + (-246 + i * 22) + '" rx="12" ry="14" fill="' + c + '" stroke="' + W.benang + '" stroke-width="3"/>';
        s += '<circle cx="' + (k * 101) + '" cy="-142" r="7" fill="' + W.jingga + '" stroke="' + W.benang + '" stroke-width="2.5"/>';
        s += benang('M' + (k * 74) + ' -262Q' + (k * 44) + ' -300 0 -296', c, 9);
      });
    } else if (j === 'sanggul') {
      s += '<ellipse cx="0" cy="-304" rx="32" ry="22" fill="' + c + '" stroke="' + W.benang + '" stroke-width="3.5"/>' +
        '<path d="M-14 -306q14 -12 26 2" stroke="' + gelap(c, .3) + '" stroke-width="3" fill="none" stroke-linecap="round"/>';
      s += benang('M-76 -262Q-52 -298 -8 -294', c, 8) + benang('M76 -262Q52 -298 8 -294', c, 8);
    } else if (j === 'berdiri') {
      s += benang('M-48 -280L-40 -312L-26 -287L-14 -322L0 -290L14 -320L26 -288L40 -310L48 -280', c, 9);
    } else if (j === 'poni') {
      s += benang('M-72 -262Q-40 -304 0 -298Q40 -304 72 -262', c, 9);
      for (var x = -42; x <= 42; x += 14) s += benang('M' + x + ' -294q' + (x < 0 ? -3 : 3) + ' 12 ' + (x < 0 ? -2 : 2) + ' 22', c, 7);
    } else if (j === 'keriting') {
      for (var i2 = 0; i2 < 9; i2++) {
        var a = Math.PI * (1.05 + i2 * .1125), px = Math.cos(a) * 70, py = -262 + Math.sin(a) * 40;
        s += benang('M' + n(px) + ' ' + n(py + 9) + 'a9 9 0 1 1 .1 0', c, 6);
      }
    } else if (j === 'gelombang') {
      s += benang('M-60 -284Q-30 -306 0 -298Q30 -306 60 -284', c, 10);
      s += benang('M-70 -276C-102 -250 -78 -230 -104 -198', c, 10) + benang('M70 -276C102 -250 78 -230 104 -198', c, 10);
    }
    return s;
  }
  function aksesoriKepala(a, mata) {
    var s = '';
    if (a.indexOf('kacamata') >= 0) {
      s += '<path d="M-56 -252L-86 -248M54 -254L86 -250" stroke="' + W.benang + '" stroke-width="3.5"/>';
      s += '<circle cx="' + mata[0][0] + '" cy="' + mata[0][1] + '" r="25" fill="rgba(255,255,255,.18)" stroke="' + W.benang + '" stroke-width="3.5"/>' +
        '<circle cx="' + mata[1][0] + '" cy="' + mata[1][1] + '" r="25" fill="rgba(255,255,255,.18)" stroke="' + W.benang + '" stroke-width="3.5"/>' +
        '<path d="M-8 -256Q0 -263 6 -257" stroke="' + W.benang + '" stroke-width="3.5" fill="none"/>';
    }
    if (a.indexOf('kumis') >= 0) {
      s += flanel('M0 -214C-14 -226 -42 -224 -52 -206C-36 -210 -16 -206 0 -210C16 -206 36 -210 52 -206C42 -224 14 -226 0 -214Z', '#A29E96', { tebal: 3 });
    }
    if (a.indexOf('topiPet') >= 0) {
      s += flanel('M-64 -274C-64 -330 64 -330 64 -274Z', W.jingga) + flanel('M40 -282Q102 -288 118 -268Q82 -260 40 -272Z', gelap(W.jingga, .12)) +
        '<circle cx="0" cy="-318" r="6" fill="' + W.kuning + '" stroke="' + W.benang + '" stroke-width="2.5"/>' + jahit('M-52 -282Q0 -292 52 -282', 'rgba(58,35,22,.45)');
    }
    if (a.indexOf('topiLebar') >= 0) {
      s += flanel('M-122 -280C-110 -300 110 -300 122 -280C110 -266 -110 -266 -122 -280Z', '#D8B06C') + flanel('M-58 -286C-58 -336 58 -336 58 -286Z', '#E2BF7E') +
        '<path d="M-58 -296Q0 -304 58 -296" stroke="' + W.plum + '" stroke-width="8" fill="none"/>';
    }
    if (a.indexOf('bunga') >= 0) {
      for (var i = 0; i < 5; i++) {
        var t = i * Math.PI * 2 / 5;
        s += '<circle cx="' + n(56 + Math.cos(t) * 10) + '" cy="' + n(-280 + Math.sin(t) * 10) + '" r="8" fill="#E66A9A" stroke="' + W.benang + '" stroke-width="2.2"/>';
      }
      s += '<circle cx="56" cy="-280" r="6" fill="' + W.kuning + '" stroke="' + W.benang + '" stroke-width="2.2"/>';
    }
    if (a.indexOf('pita') >= 0) {
      s += flanel('M52 -294L28 -308L30 -280Z', '#B83A70', { tebal: 2.8 }) + flanel('M52 -294L76 -308L74 -280Z', '#B83A70', { tebal: 2.8 }) +
        '<circle cx="52" cy="-294" r="7" fill="#D24F86" stroke="' + W.benang + '" stroke-width="2.5"/>';
    }
    /* aksesori Lemari Kostum (brief 6b L): flanel, garis benang, jahitan, sama dengan aksesori tokoh lain */
    if (a.indexOf('ikatKepala') >= 0) {
      s += '<path d="M-84 -250Q0 -292 84 -250" stroke="' + W.benang + '" stroke-width="20" fill="none" stroke-linecap="round"/><path d="M-84 -250Q0 -292 84 -250" stroke="' + W.jingga + '" stroke-width="13" fill="none" stroke-linecap="round"/>' +
        jahit('M-70 -258Q0 -290 70 -258', 'rgba(58,35,22,.4)') + flanel('M80 -254L112 -270L106 -240Z', W.jingga, { tebal: 2.8 }) + flanel('M80 -254L108 -228L90 -222Z', gelap(W.jingga, .12), { tebal: 2.8 });
    }
    if (a.indexOf('headset') >= 0) {
      s += '<path d="M-84 -236Q-92 -318 0 -318Q92 -318 84 -236" stroke="' + W.benang + '" stroke-width="13" fill="none"/><path d="M-84 -236Q-92 -318 0 -318Q92 -318 84 -236" stroke="' + W.denim + '" stroke-width="7" fill="none"/>';
      [-1, 1].forEach(function (k) { s += kotakFlanel(k * 88 - 14, -256, 28, 40, 10, W.denim, { bayang: false, warnaJahit: 'rgba(255,244,223,.5)' }); });
      s += '<path d="M90 -226Q98 -196 54 -196" stroke="' + W.benang + '" stroke-width="5" fill="none" stroke-linecap="round"/><circle cx="50" cy="-196" r="7" fill="' + W.benang + '"/>';
    }
    if (a.indexOf('topiPesta') >= 0) {
      s += flanel('M-36 -284L4 -368L40 -286Z', W.denim) + '<circle cx="-8" cy="-306" r="6" fill="' + W.kuning + '"/><circle cx="18" cy="-322" r="6" fill="' + W.kuning + '"/><circle cx="4" cy="-342" r="5" fill="' + W.kuning + '"/>' +
        jahit('M-30 -290Q2 -282 34 -292', 'rgba(255,244,223,.55)') + '<circle cx="4" cy="-372" r="11" fill="' + W.kuning + '" stroke="' + W.benang + '" stroke-width="3"/>';
    }
    if (a.indexOf('topiKoki') >= 0) {
      s += '<circle cx="-34" cy="-322" r="26" fill="#FFFDF6" stroke="' + W.benang + '" stroke-width="3.5"/><circle cx="34" cy="-322" r="26" fill="#FFFDF6" stroke="' + W.benang + '" stroke-width="3.5"/>' +
        '<circle cx="0" cy="-338" r="32" fill="#FFFDF6" stroke="' + W.benang + '" stroke-width="3.5"/>' + kotakFlanel(-54, -312, 108, 30, 8, '#FFFDF6', { bayang: false, warnaJahit: 'rgba(58,35,22,.35)' });
    }
    if (a.indexOf('mahkota') >= 0) {
      s += flanel('M-58 -280L-60 -322L-34 -300L-12 -336L12 -302L36 -332L60 -302L58 -280Z', W.kuning) + jahit('M-50 -288L50 -288', 'rgba(58,35,22,.4)') +
        '<circle cx="-12" cy="-336" r="6" fill="#B83A70" stroke="' + W.benang + '" stroke-width="2.5"/><circle cx="36" cy="-332" r="6" fill="' + W.hijau + '" stroke="' + W.benang + '" stroke-width="2.5"/><circle cx="-60" cy="-322" r="6" fill="' + W.denim + '" stroke="' + W.benang + '" stroke-width="2.5"/>';
    }
    return s;
  }
  /* aksesori yang menutupi puncak kepala: rambut jambul disembunyikan supaya tidak menembus topi */
  var TOPI = ['topiPet', 'topiLebar', 'topiPesta', 'topiKoki', 'mahkota'];
  function aksesoriBadan(a) {
    var s = '';
    if (a.indexOf('kardigan') >= 0) {
      s += flanel('M-66 -150L-18 -152L-12 60L-66 60Z', '#F1E3C6', { tebal: 3 }) + flanel('M66 -150L18 -152L12 60L66 60Z', '#F1E3C6', { tebal: 3 });
      [-110, -70, -30].forEach(function (y) { s += '<circle cx="-22" cy="' + y + '" r="5" fill="' + W.kraft + '" stroke="' + W.benang + '" stroke-width="2"/>'; });
    }
    if (a.indexOf('celemek') >= 0) {
      s += '<path d="M-38 -150L-52 -178M38 -150L52 -178" stroke="' + W.kuning + '" stroke-width="7" stroke-linecap="round"/>';
      s += flanel('M-46 -150L46 -150L54 60L-54 60Z', W.kuning, { tebal: 3 }) + kotakFlanel(-26, -90, 52, 36, 8, '#FFDC80', { bayang: false, warnaJahit: 'rgba(58,35,22,.4)' });
    }
    if (a.indexOf('syal') >= 0) {
      s += flanel('M-74 -186Q0 -170 74 -186L72 -160Q0 -146 -72 -160Z', W.hijau, { tebal: 3 }) + flanel('M-50 -164L-24 -160L-30 -84L-56 -88Z', W.hijau, { tebal: 3 });
      [-150, -126, -102].forEach(function (y) { s += '<path d="M-52 ' + y + 'L-28 ' + (y + 3) + '" stroke="' + W.kuning + '" stroke-width="6"/>'; });
      s += jahit('M-64 -172Q0 -158 64 -172', 'rgba(255,244,223,.55)');
    }
    if (a.indexOf('dasiKupu') >= 0) {
      s += flanel('M0 -166L-34 -184L-34 -146Z', '#B83A70', { tebal: 3 }) + flanel('M0 -166L34 -184L34 -146Z', '#B83A70', { tebal: 3 }) +
        '<circle cx="0" cy="-166" r="9" fill="#D24F86" stroke="' + W.benang + '" stroke-width="3"/>';
    }
    return s;
  }
  function motif(j, b) {
    var s = '', c = gelap(b, .18);
    if (j === 'garis') for (var y = -140; y < 60; y += 38) s += '<rect x="-64.5" y="' + y + '" width="129" height="15" fill="' + c + '"/>';
    if (j === 'bintik') for (var yy = -138, k = 0; yy < 60; yy += 34, k++) for (var x = -46 + (k % 2) * 18; x < 60; x += 36) s += '<circle cx="' + x + '" cy="' + yy + '" r="7" fill="' + c + '"/>';
    return s;
  }
  function posLengan(sisi, pose) {
    var t = { turun: [96, -62], lambai: [124, -226], angkat: [70, -338], pegang: [118, -150], ketuk: [138, -190], pinggang: [88, -96] }[pose] || [96, -62];
    return { sisi: sisi, bahu: [sisi * 58, -128], tangan: [sisi * t[0], t[1]], pose: pose };
  }
  function tongkat(L) {
    return '<line x1="' + L.tangan[0] + '" y1="' + L.tangan[1] + '" x2="' + n(L.tangan[0] * .55 + L.sisi * 26) + '" y2="90" stroke="' + KAYU + '" stroke-width="4" stroke-linecap="round"/>';
  }
  function lengan(L, b, u) {
    var bx = L.bahu[0], by = L.bahu[1], hx = L.tangan[0], hy = L.tangan[1];
    var d = 'M' + bx + ' ' + by + 'Q' + n(bx + L.sisi * 34) + ' ' + n((by + hy) / 2 + (hy < by ? 8 : 14)) + ' ' + hx + ' ' + hy;
    return '<path d="' + d + '" stroke="' + W.benang + '" stroke-width="27" fill="none" stroke-linecap="round"/><path d="' + d + '" stroke="' + b + '" stroke-width="20" fill="none" stroke-linecap="round"/>' +
      '<circle cx="' + hx + '" cy="' + hy + '" r="16" fill="' + u + '" stroke="' + W.benang + '" stroke-width="3"/>' +
      '<ellipse cx="' + n(hx - L.sisi * 13) + '" cy="' + n(hy - 8) + '" rx="7" ry="9" fill="' + u + '" stroke="' + W.benang + '" stroke-width="2.5" transform="rotate(' + (L.sisi * -25) + ' ' + n(hx - L.sisi * 13) + ' ' + n(hy - 8) + ')"/>';
  }

  function kepala(o, b, u, e) {
    var id = 'kp' + (++nomor), s = '', kucing = o.jenis === 'kucing';
    var dome = 'M-86 -205C-92 -250 -60 -292 0 -292C60 -292 92 -250 86 -205C50 -197 -50 -197 -86 -205Z';
    if (kucing) {
      [-1, 1].forEach(function (k) {
        s += flanel('M' + (k * 74) + ' -258L' + (k * 66) + ' -322L' + (k * 26) + ' -286Z', b) + '<path d="M' + (k * 64) + ' -270L' + (k * 62) + ' -306L' + (k * 38) + ' -284Z" fill="#F7B3C8"/>';
      });
    }
    s += '<clipPath id="' + id + '"><path d="' + dome + '"/></clipPath><path d="' + dome + '" fill="' + b + '"/>';
    s += '<g clip-path="url(#' + id + ')"><path d="M-100 -190L-100 -230Q0 -247 100 -230L100 -190Z" fill="' + u + '"/>' + jahit('M-92 -229Q0 -245 92 -229') +
      '<path d="' + dome + '" fill="url(#serat)"/><path d="M-100 -300L-100 -196L-66 -196C-76 -230 -66 -264 -30 -288Z" fill="rgba(30,15,8,.10)"/></g>';
    s += '<path d="' + dome + '" fill="none" stroke="' + W.benang + '" stroke-width="3.5" stroke-linejoin="round"/>';
    var ek = EKSPRESI[e] || EKSPRESI.senang, jenisK = o.kancing || 'beda';
    var r1 = jenisK === 'beda' ? 19 : 17, r2 = jenisK === 'beda' ? 15 : 17, mata = [[-32, -252], [30, -254]];
    if (kucing) {
      s += '<path d="M-34 -282q8 -8 16 0M-8 -288q8 -8 16 0M18 -282q8 -8 16 0" stroke="' + gelap(b, .3) + '" stroke-width="5" fill="none" stroke-linecap="round"/>';
      s += '<path d="M-9 -232L9 -232L0 -222Z" fill="#E87EA6" stroke="' + W.benang + '" stroke-width="2.5" stroke-linejoin="round"/>';
      [-1, 1].forEach(function (k) { s += '<path d="M' + (k * 38) + ' -220L' + (k * 98) + ' -230M' + (k * 38) + ' -214L' + (k * 100) + ' -212" stroke="' + W.benang + '" stroke-width="2.2" stroke-linecap="round"/>'; });
    }
    if (ek.pipi) s += '<ellipse cx="-60" cy="-222" rx="13" ry="7" fill="' + LIDAH + '" opacity="' + n(ek.pipi * .6) + '"/><ellipse cx="60" cy="-224" rx="13" ry="7" fill="' + LIDAH + '" opacity="' + n(ek.pipi * .6) + '"/>';
    var wk = o.warnaKancing, R1 = r1 + 6, R2 = r2 + 6;
    /* Mata: alas flanel putih dengan kancing sebagai pupil (lebih hidup daripada kancing saja). */
    s += '<circle cx="' + mata[0][0] + '" cy="' + mata[0][1] + '" r="' + R1 + '" fill="#FFFDF6" stroke="' + W.benang + '" stroke-width="3"/><circle cx="' + mata[1][0] + '" cy="' + mata[1][1] + '" r="' + R2 + '" fill="#FFFDF6" stroke="' + W.benang + '" stroke-width="3"/>';
    s += kancing(mata[0][0] + 1, mata[0][1] + 3, n(r1 * .78), wk, { hati: jenisK === 'hati' }) + kancing(mata[1][0] - 1, mata[1][1] + 3, n(r2 * .78), wk, { hati: jenisK === 'hati' });
    if (ek.kelopak) s += kelopak(mata[0][0], mata[0][1], R1, ek.kelopak, b, ek.senyum) + kelopak(mata[1][0], mata[1][1], R2, ek.kelopak, b, ek.senyum);
    s += '<g class="kedip" style="display:none">' + kelopak(mata[0][0], mata[0][1], R1, 1, b) + kelopak(mata[1][0], mata[1][1], R2, 1, b) + '</g>';
    var ca = gelap(b, .42);
    s += alis(-32, -280 - (ek.naik || 0), ek.miring || 0, ca) + alis(30, -282 - (ek.naik || 0) * (e === 'penasaran' ? .4 : 1), -(ek.miring || 0), ca);
    if (ek.sudut) s += '<path d="M-82 -214q7 1 9 8M82 -214q-7 1 -9 8" stroke="' + W.benang + '" stroke-width="3" fill="none" stroke-linecap="round"/>';
    if (ek.gelombang) s += '<path d="M-36 -203q9 -6 18 0t18 0t18 0t18 0" stroke="' + W.benang + '" stroke-width="3.5" fill="none" stroke-linecap="round"/>';
    var ak = o.aksesori || [], tutupKepala = o.rambut === 'jambul' && ak.some(function (x) { return TOPI.indexOf(x) >= 0; });
    s += (tutupKepala ? '' : rambut(o.rambut || 'tidak', o.warnaRambut || RAMBUT)) + aksesoriKepala(ak, mata);
    return s;
  }

  /* Boneka kaus kaki umum. o: {x, y, s, cermin, warna, ujung, motif, rambut, warnaRambut, aksesori[], kancing, ekspresi, mulut 0-1, lenganKiri, lenganKanan, jenis, id, kelas} */
  function boneka(o) {
    o = o || {};
    var b = o.warna || '#2E9C91', u = o.ujung || terang(b, .35), e = o.ekspresi || 'senang';
    var m = Math.max(o.mulut || 0, e === 'kaget' ? .35 : 0), ek = EKSPRESI[e] || EKSPRESI.senang, ak = o.aksesori || [];
    var lk = posLengan(-1, o.lenganKiri || 'turun'), lr = posLengan(1, o.lenganKanan || 'turun'), s = '';
    if (o.jenis === 'kucing') s += benang('M58 -40C130 -40 138 -128 102 -158', b, 22) + '<circle cx="102" cy="-158" r="10" fill="' + u + '" stroke="' + W.benang + '" stroke-width="3"/>';
    s += tongkat(lk) + tongkat(lr);
    s += flanel('M-66 90L-66 -150C-66 -185 -84 -196 -86 -205L86 -205C84 -196 66 -185 66 -150L66 90Z', b);
    s += motif(o.motif, b) + '<path d="M-66 90L-66 -150C-66 -172 -74 -184 -80 -192L-54 -186C-48 -170 -46 -150 -46 90Z" fill="rgba(30,15,8,.12)"/>';
    s += flanel('M-86 -205C-85 -199 -80 -192 -75 -187Q0 -176 75 -187C80 -192 85 -199 86 -205Z', u, { tebal: 3 }) + jahit('M-70 -186Q0 -175 70 -186');
    s += aksesoriBadan(ak);
    s += '<path class="rongga" d="' + ronggaD(m) + '" fill="' + RONGGA + '" stroke="' + W.benang + '" stroke-width="3" stroke-linejoin="round"/>';
    s += '<ellipse class="lidah" cx="10" cy="' + n(-206 - m * 6) + '" rx="34" ry="' + n(m * 9) + '" fill="' + LIDAH + '"' + (m < .08 ? ' opacity="0"' : '') + '/>';
    s += '<g class="kepala" transform="' + kepalaT(m, ek.kepala) + '">' + kepala(o, b, u, e) + '</g>';
    s += lengan(lk, b, u) + lengan(lr, b, u);
    if (o.benda) s += bendaDiTangan(o.benda, lr.tangan[0], lr.tangan[1]);
    var sk = o.s || 1;
    return '<g class="boneka' + (o.kelas ? ' ' + o.kelas : '') + '" data-jenis="kaos" data-miring="' + (ek.kepala || 0) + '"' + (o.id ? ' id="' + o.id + '"' : '') +
      ' transform="translate(' + (o.x || 0) + ' ' + (o.y || 0) + ') scale(' + n((o.cermin ? -1 : 1) * sk * 100) / 100 + ' ' + sk + ')">' + s + '</g>';
  }
  function tokoh(nama, o) { var t = {}, k; for (k in TOKOH[nama]) t[k] = TOKOH[nama][k]; for (k in (o || {})) t[k] = o[k]; return boneka(t); }
  /* Soki buatan murid (Save.data.boneka) menjadi opsi boneka. Rambut kuning tidak terlihat di kaus kaki kuning, jadi diganti cokelat. */
  function sokiDari(b, o) {
    b = b || {};
    var w = (KAOS.filter(function (k) { return k[0] === b.warna; })[0] || KAOS[0])[1], kuning = b.warna === 'kuning';
    var t = { warna: w, ujung: kuning ? '#F28C28' : '#F7C548', motif: b.motif || 'polos', kancing: b.mata || 'beda', rambut: b.rambut || 'jambul', warnaRambut: kuning ? '#7A4A2A' : '#F7C548' }, k;
    for (k in (o || {})) t[k] = o[k];
    /* aksesori Lemari Kostum ikut ke semua adegan, ditambah aksesori adegan (mis. kacamata Soki Jadi Guru) */
    t.aksesori = (b.aksesori || []).concat((o && o.aksesori) || []);
    return boneka(t);
  }

  function bendaDiTangan(j, x, y) {
    if (j === 'krayon') return '<g transform="translate(' + x + ' ' + y + ') rotate(-20)"><rect x="-6" y="-44" width="14" height="40" rx="3" fill="' + W.denim + '" stroke="' + W.benang + '" stroke-width="2.5"/><path d="M-6 -44L1 -58L8 -44Z" fill="' + W.denim + '" stroke="' + W.benang + '" stroke-width="2.5" stroke-linejoin="round"/></g>';
    return '';
  }

  /* Comot si buaya kaus kaki, menghadap kanan. Rahang atas berputar di sekitar (-60,-200). */
  var COMOT = { b: '#5BAA4A', u: '#B9E09E', g: '#3F8536' };
  function comotT(m, miring) { return 'rotate(' + n(-m * 24 + (miring || 0)) + ' -60 -200)'; }
  function comotRongga(m) {
    var a = -m * 24 * Math.PI / 180, dx = 210, dy = -6;
    var x = -60 + dx * Math.cos(a) - dy * Math.sin(a), y = -200 + dx * Math.sin(a) + dy * Math.cos(a);
    return 'M-54 -200L146 -205L' + n(x - 4) + ' ' + n(y + 1) + 'Z';
  }
  function yMulut(x) { return -200 - (x + 60) * 6 / 210; }
  function gigi(atas) {
    var s = '', mulai = atas ? -26 : -15;
    for (var x = mulai; x < 128; x += 22) {
      var y0 = yMulut(x), y1 = yMulut(x + 22), ym = (y0 + y1) / 2;
      s += '<path d="M' + x + ' ' + n(y0) + 'L' + (x + 11) + ' ' + n(ym + (atas ? 12 : -12)) + 'L' + (x + 22) + ' ' + n(y1) + 'Z" fill="' + W.krem + '" stroke="' + W.benang + '" stroke-width="2.2" stroke-linejoin="round"/>';
    }
    return s;
  }
  function comot(o) {
    o = o || {};
    var e = o.ekspresi || 'senang', m = Math.max(o.mulut || 0, e === 'kaget' ? .35 : 0), C = COMOT, s = '';
    var lk = posLengan(-1, o.lenganKiri || 'turun'), lr = posLengan(1, o.lenganKanan || 'turun');
    var miring = e === 'malu' ? 9 : 0;
    s += tongkat(lk) + tongkat(lr);
    s += flanel('M-66 90L-66 -150C-66 -182 -62 -196 -60 -200L150 -206C154 -195 140 -184 116 -180C84 -175 66 -166 66 -140L66 90Z', C.b);
    s += motif('garis', C.b);
    s += flanel('M-54 -199L146 -205C150 -196 138 -186 116 -182C70 -176 20 -178 -30 -186Z', C.u, { tebal: 2.5 });
    s += gigi(false);
    s += '<path class="rongga" d="' + comotRongga(m) + '" fill="' + RONGGA + '" stroke="' + W.benang + '" stroke-width="3" stroke-linejoin="round"/>';
    if (o.benda === 'krayon') s += '<g transform="rotate(-8 100 -212)"><rect x="70" y="-220" width="62" height="15" rx="4" fill="' + W.denim + '" stroke="' + W.benang + '" stroke-width="2.5"/><path d="M132 -220L148 -212.5L132 -205Z" fill="' + W.denim + '" stroke="' + W.benang + '" stroke-width="2.5" stroke-linejoin="round"/></g>';
    var k = '';
    k += flanel('M-70 -198C-86 -248 -40 -288 10 -278C60 -268 110 -262 146 -244C164 -234 162 -212 150 -206L-60 -200Z', C.b);
    k += '<path d="M60 -266q6 12 2 24M90 -258q6 10 2 20M30 -272q6 12 2 26" stroke="' + C.g + '" stroke-width="9" fill="none" stroke-linecap="round"/>';
    k += gigi(true);
    k += '<ellipse cx="132" cy="-236" rx="7" ry="5" fill="' + W.kuning + '" stroke="' + W.benang + '" stroke-width="2"/><ellipse cx="116" cy="-240" rx="6" ry="4.5" fill="' + W.kuning + '" stroke="' + W.benang + '" stroke-width="2"/>';
    var ma = [[-14, -276, 24, 16], [34, -268, 22, 15]], lihat = e === 'malu' ? [4, 6] : e === 'rakus' ? [6, 0] : [3, -1];
    ma.forEach(function (p) {
      k += '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="' + p[2] + '" fill="' + C.b + '" stroke="' + W.benang + '" stroke-width="3.5"/>';
      k += '<circle cx="' + p[0] + '" cy="' + (p[1] - 2) + '" r="' + p[3] + '" fill="#FFFFFF" stroke="' + W.benang + '" stroke-width="2.5"/>';
      k += '<circle cx="' + (p[0] + lihat[0]) + '" cy="' + (p[1] - 2 + lihat[1]) + '" r="7" fill="#2A1810"/><circle cx="' + (p[0] + lihat[0] - 2.5) + '" cy="' + (p[1] - 5 + lihat[1]) + '" r="2.4" fill="#fff"/>';
      if (e === 'rakus') k += kelopak(p[0], p[1] - 2, p[3], .42, C.b);
      if (e === 'malu') k += kelopak(p[0], p[1] - 2, p[3], .3, C.b);
      if (e === 'bangga') k += kelopak(p[0], p[1] - 2, p[3], 1, C.b, true);
      if (e === 'kaget') k += '<path d="M' + (p[0] - 14) + ' ' + (p[1] - p[2] - 10) + 'q14 -8 28 0" stroke="' + W.benang + '" stroke-width="4" fill="none" stroke-linecap="round"/>';
    });
    k += '<g class="kedip" style="display:none">' + ma.map(function (p) { return kelopak(p[0], p[1] - 2, p[3], 1, C.b); }).join('') + '</g>';
    if (e === 'malu' || e === 'bangga') k += '<ellipse cx="80" cy="-226" rx="14" ry="7" fill="' + LIDAH + '" opacity=".55"/>';
    s += '<g class="kepala" transform="' + comotT(m, miring) + '">' + k + '</g>';
    s += lengan(lk, C.b, C.u) + lengan(lr, C.b, C.u);
    var sk = o.s || 1;
    return '<g class="boneka comot' + (o.kelas ? ' ' + o.kelas : '') + '" data-jenis="comot" data-miring="' + miring + '"' + (o.id ? ' id="' + o.id + '"' : '') +
      ' transform="translate(' + (o.x || 0) + ' ' + (o.y || 0) + ') scale(' + n((o.cermin ? -1 : 1) * sk * 100) / 100 + ' ' + sk + ')">' + s + '</g>';
  }

  /* Gerak mulut dan kedip untuk boneka yang sudah ada di DOM (dipakai spike dan nanti mesin gim). */
  function aturMulut(el, m) {
    var k = el.querySelector('.kepala'), r = el.querySelector('.rongga'), l = el.querySelector('.lidah'), mir = +(el.getAttribute('data-miring') || 0);
    if (el.getAttribute('data-jenis') === 'comot') { k.setAttribute('transform', comotT(m, mir)); r.setAttribute('d', comotRongga(m)); return; }
    k.setAttribute('transform', kepalaT(m, mir)); r.setAttribute('d', ronggaD(m));
    l.setAttribute('ry', n(m * 9)); l.setAttribute('cy', n(-206 - m * 6)); l.setAttribute('opacity', m < .08 ? 0 : 1);
  }
  function aturKedip(el, tutup) { Array.prototype.forEach.call(el.querySelectorAll('.kedip'), function (g) { g.style.display = tutup ? 'inline' : 'none'; }); }

  /* ---------------------------------------------------------------- Kak Ayu (manusia, gaya flanel) */
  function tanganKulit(x, y, r) { return '<circle cx="' + x + '" cy="' + y + '" r="' + (r || 15) + '" fill="' + KULIT + '" stroke="' + W.benang + '" stroke-width="3"/>'; }
  function kakAyu(o) {
    o = o || {};
    var e = o.ekspresi || 'senang', s = '', kulitT = terang(KULIT, .08);
    s += '<ellipse cx="62" cy="-196" rx="22" ry="40" fill="' + RAMBUT + '" stroke="' + W.benang + '" stroke-width="3" transform="rotate(-28 62 -196)"/>' +
      '<circle cx="50" cy="-222" r="9" fill="' + W.kuning + '" stroke="' + W.benang + '" stroke-width="2.5"/>';
    s += flanel('M-92 10C-94 -56 -82 -98 -44 -112L44 -112C82 -98 94 -56 92 10Z', W.plum);
    s += jahit('M-80 -2C-82 -54 -72 -90 -40 -102', 'rgba(255,244,223,.55)') + jahit('M80 -2C82 -54 72 -90 40 -102', 'rgba(255,244,223,.55)');
    s += '<g transform="translate(-36 -70) scale(.16)">' + miniKaos() + '</g>';
    s += '<rect x="-15" y="-132" width="30" height="26" fill="' + KULIT + '" stroke="' + W.benang + '" stroke-width="3"/>';
    s += '<ellipse cx="-50" cy="-176" rx="9" ry="12" fill="' + KULIT + '" stroke="' + W.benang + '" stroke-width="3"/><ellipse cx="50" cy="-176" rx="9" ry="12" fill="' + KULIT + '" stroke="' + W.benang + '" stroke-width="3"/>';
    s += '<ellipse cx="0" cy="-178" rx="50" ry="54" fill="' + kulitT + '" stroke="' + W.benang + '" stroke-width="3.5"/><ellipse cx="0" cy="-178" rx="50" ry="54" fill="url(#serat)"/>';
    s += flanel('M-52 -172C-58 -228 -22 -244 6 -242C46 -240 60 -210 52 -172C42 -198 12 -214 -18 -206C-34 -200 -46 -190 -52 -172Z', RAMBUT, { polos: true });
    s += '<path d="M-56 -176C-58 -246 58 -246 56 -176" stroke="' + W.benang + '" stroke-width="9" fill="none"/><path d="M-56 -176C-58 -246 58 -246 56 -176" stroke="' + W.denim + '" stroke-width="5" fill="none"/>';
    s += '<rect x="-66" y="-194" width="20" height="34" rx="8" fill="' + W.denim + '" stroke="' + W.benang + '" stroke-width="3"/>';
    s += '<path d="M-56 -164Q-50 -136 -22 -138" stroke="' + W.benang + '" stroke-width="4" fill="none" stroke-linecap="round"/><circle cx="-20" cy="-138" r="5" fill="' + W.benang + '"/>';
    var mataY = -182, alisY = -202;
    if (e === 'kaget') { alisY -= 8; }
    if (e === 'bangga') s += '<path d="M-28 -180q8 -9 16 0M12 -180q8 -9 16 0" stroke="' + W.benang + '" stroke-width="4" fill="none" stroke-linecap="round"/>';
    else {
      var lx = e === 'berpikir' ? 4 : 0, ly = e === 'berpikir' ? -4 : 0, ry = e === 'kaget' ? 9 : 7;
      s += '<ellipse cx="' + (-20 + lx) + '" cy="' + (mataY + ly) + '" rx="6" ry="' + ry + '" fill="' + W.benang + '"/><ellipse cx="' + (20 + lx) + '" cy="' + (mataY + ly) + '" rx="6" ry="' + ry + '" fill="' + W.benang + '"/>' +
        '<circle cx="' + (-22 + lx) + '" cy="' + (mataY - 3 + ly) + '" r="2" fill="#fff"/><circle cx="' + (18 + lx) + '" cy="' + (mataY - 3 + ly) + '" r="2" fill="#fff"/>';
    }
    s += '<path d="M-30 ' + alisY + 'q10 ' + (e === 'berpikir' ? -6 : -4) + ' 20 0M10 ' + (alisY + (e === 'berpikir' ? -4 : 0)) + 'q10 -4 20 0" stroke="' + RAMBUT + '" stroke-width="4" fill="none" stroke-linecap="round"/>';
    s += '<ellipse cx="-32" cy="-162" rx="9" ry="5" fill="' + LIDAH + '" opacity=".45"/><ellipse cx="32" cy="-162" rx="9" ry="5" fill="' + LIDAH + '" opacity=".45"/>';
    if (e === 'kaget') s += '<ellipse cx="0" cy="-150" rx="8" ry="10" fill="' + RONGGA + '" stroke="' + W.benang + '" stroke-width="2.5"/>';
    else if (e === 'berpikir') s += '<path d="M-8 -150q10 -3 18 2" stroke="' + W.benang + '" stroke-width="3.5" fill="none" stroke-linecap="round"/>';
    else s += '<path d="M-16 -156Q0 -138 16 -156Z" fill="' + RONGGA + '" stroke="' + W.benang + '" stroke-width="3" stroke-linejoin="round"/>';
    var papan = '<g transform="rotate(-8 -54 -46)">' + kotakFlanel(-96, -84, 70, 86, 6, W.kraft, { bayang: false, jahit: false }) + '<rect x="-88" y="-72" width="54" height="66" fill="' + W.krem + '" stroke="' + W.benang + '" stroke-width="2"/>' +
      '<rect x="-72" y="-90" width="22" height="12" rx="3" fill="#B9B3A8" stroke="' + W.benang + '" stroke-width="2.5"/><path d="M-82 -58h40M-82 -46h34M-82 -34h40" stroke="#C9B9A0" stroke-width="3"/></g>';
    s += papan + tanganKulit(-38, -40);
    if (e === 'senang') s += '<path d="M60 -96Q96 -130 92 -190" stroke="' + W.benang + '" stroke-width="27" fill="none" stroke-linecap="round"/><path d="M60 -96Q96 -130 92 -190" stroke="' + W.plum + '" stroke-width="20" fill="none" stroke-linecap="round"/>' + tanganKulit(92, -200, 17);
    if (e === 'berpikir') s += '<path d="M60 -96Q70 -118 34 -140" stroke="' + W.benang + '" stroke-width="27" fill="none" stroke-linecap="round"/><path d="M60 -96Q70 -118 34 -140" stroke="' + W.plum + '" stroke-width="20" fill="none" stroke-linecap="round"/>' +
      '<path d="M26 -150L50 -184" stroke="' + W.denim + '" stroke-width="6" stroke-linecap="round"/>' + tanganKulit(30, -142, 14);
    if (e === 'kaget') s += '<path d="M60 -96Q92 -112 78 -150" stroke="' + W.benang + '" stroke-width="27" fill="none" stroke-linecap="round"/><path d="M60 -96Q92 -112 78 -150" stroke="' + W.plum + '" stroke-width="20" fill="none" stroke-linecap="round"/>' +
      '<rect x="64" y="-180" width="30" height="34" rx="12" fill="' + KULIT + '" stroke="' + W.benang + '" stroke-width="3"/>';
    if (e === 'bangga') s += '<path d="M60 -96Q98 -104 92 -142" stroke="' + W.benang + '" stroke-width="27" fill="none" stroke-linecap="round"/><path d="M60 -96Q98 -104 92 -142" stroke="' + W.plum + '" stroke-width="20" fill="none" stroke-linecap="round"/>' +
      tanganKulit(92, -146, 15) + '<rect x="86" y="-182" width="12" height="28" rx="6" fill="' + KULIT + '" stroke="' + W.benang + '" stroke-width="3"/>';
    var sk = o.s || 1;
    return '<g class="kak-ayu" transform="translate(' + (o.x || 0) + ' ' + (o.y || 0) + ') scale(' + sk + ')">' + s + '</g>';
  }
  function kakAyuKepala(u, e) {
    var id = 'av' + (++nomor);
    return '<svg viewBox="-72 -262 144 144" width="' + u + '" height="' + u + '" aria-hidden="true"><circle cx="0" cy="-190" r="69" fill="' + W.kuning + '" stroke="' + W.benang + '" stroke-width="5"/>' +
      '<clipPath id="' + id + '"><circle cx="0" cy="-190" r="66"/></clipPath><g clip-path="url(#' + id + ')">' + kakAyu({ ekspresi: e || 'senang' }) + '</g></svg>';
  }
  function miniKaos() {
    return '<path d="M-60 0V-120C-60 -170 -40 -200 0 -200C40 -200 60 -170 60 -120V0Z" fill="#2E9C91" stroke="' + W.benang + '" stroke-width="10"/>' +
      '<circle cx="-22" cy="-140" r="16" fill="' + W.benang + '"/><circle cx="22" cy="-140" r="13" fill="' + W.benang + '"/><path d="M-40 -100Q0 -80 40 -100" stroke="' + W.benang + '" stroke-width="10" fill="none"/>';
  }

  /* ---------------------------------------------------------------- panggung dan aula */
  var GEO = {
    biasa: { bx: 118, by: 78, bw: 1044, bh: 414, ox: 166, oy: 134, ow: 948, oh: 312, papan: 440, papanH: 52, dasar: 476, potong: 492, tirai: 92 },
    hp: { bx: 54, by: 100, bw: 1172, bh: 334, ox: 96, oy: 146, ow: 1088, oh: 246, papan: 386, papanH: 48, dasar: 418, potong: 434, tirai: 86 }
  };

  function aula(o) {
    o = o || {};
    var s = '<rect width="1280" height="720" fill="url(#dindingAula)"/>';
    [[14, 1], [1186, -1]].filter(function (j) { return !(o.tanpaJendelaKiri && j[1] > 0); }).forEach(function (j) {
      var x = j[0];
      s += '<path d="M' + (x + 40) + ' 140L' + (x + 40 + j[1] * 260) + ' 720L' + (x + 40 - j[1] * 40) + ' 720Z" fill="url(#kerucut)" opacity=".5"/>';
      s += '<rect x="' + x + '" y="120" width="80" height="250" rx="40" fill="url(#kaca)" stroke="' + W.benang + '" stroke-width="5"/>' +
        '<path d="M' + (x + 40) + ' 124V368M' + (x + 4) + ' 250H' + (x + 76) + '" stroke="' + W.benang + '" stroke-width="5"/>';
    });
    var tali = 'M0 18Q640 72 1280 18';
    s += '<path d="' + tali + '" stroke="#1E120E" stroke-width="3" fill="none"/>';
    var r = acak(4);
    for (var i = 0; i <= 32; i++) {
      var t = i / 32, x2 = 1280 * t, y2 = 18 + 4 * 27 * t * (1 - t) * 1.0 + 0;
      s += '<circle cx="' + n(x2) + '" cy="' + n(y2 + 8) + '" r="12" fill="url(#sorot)"/><circle cx="' + n(x2) + '" cy="' + n(y2 + 8) + '" r="4.5" fill="' + (r() > .3 ? '#FFE08A' : '#FFC53A') + '"/>';
    }
    if (o.bendera !== false) {
      var warna = [W.plum, '#2E9C91', W.kuning, W.jingga, W.denim];
      for (var j = 0; j < 22; j++) {
        var t1 = j / 22, t2 = (j + 1) / 22, xa = 1280 * t1, xb = 1280 * t2, ya = 46 + 70 * t1 * (1 - t1) * 4 * .5, yb = 46 + 70 * t2 * (1 - t2) * 4 * .5;
        s += '<path d="M' + n(xa + 6) + ' ' + n(ya) + 'L' + n(xb - 6) + ' ' + n(yb) + 'L' + n((xa + xb) / 2) + ' ' + n((ya + yb) / 2 + 30) + 'Z" fill="' + warna[j % 5] + '" stroke="' + W.benang + '" stroke-width="2.5" stroke-linejoin="round"/>';
      }
      s += '<path d="M0 46Q640 116 1280 46" stroke="#1E120E" stroke-width="2.5" fill="none"/>';
    }
    s += '<rect y="640" width="1280" height="80" fill="#24150F" opacity=".55"/>';
    return s;
  }

  function latarKelas(g, o) {
    o = o || {};
    var x = g.ox, y = g.oy, w = g.ow, h = g.oh, s = '';
    s += '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" fill="' + (o.gelap ? '#BFAE90' : '#F3DFB8') + '"/>';
    s += '<rect x="' + x + '" y="' + n(y + h * .64) + '" width="' + w + '" height="' + n(h * .36) + '" fill="' + (o.gelap ? '#6E8E70' : '#94C298') + '"/><rect x="' + x + '" y="' + n(y + h * .64) + '" width="' + w + '" height="8" fill="#6FA374"/>';
    var bx = x + w * .5, by = y + 30;
    s += '<rect x="' + n(bx) + '" y="' + by + '" width="' + n(w * .3) + '" height="120" rx="6" fill="' + KAYU + '" stroke="' + W.benang + '" stroke-width="4"/>' +
      '<rect x="' + n(bx + 10) + '" y="' + (by + 10) + '" width="' + n(w * .3 - 20) + '" height="100" fill="#2F5D46"/>' +
      '<path d="M' + n(bx + 30) + ' ' + (by + 40) + 'q40 -10 80 4M' + n(bx + 60) + ' ' + (by + 74) + 'q50 8 90 -4" stroke="rgba(255,255,255,.18)" stroke-width="6" fill="none" stroke-linecap="round"/>';
    var cx = x + w * .4, cy = y + 66;
    s += '<circle cx="' + n(cx) + '" cy="' + cy + '" r="26" fill="#FFFDF6" stroke="' + W.benang + '" stroke-width="4"/>';
    for (var i = 0; i < 12; i++) { var a = i * Math.PI / 6; s += '<line x1="' + n(cx + Math.cos(a) * 19) + '" y1="' + n(cy + Math.sin(a) * 19) + '" x2="' + n(cx + Math.cos(a) * 23) + '" y2="' + n(cy + Math.sin(a) * 23) + '" stroke="' + W.benang + '" stroke-width="2"/>'; }
    s += '<path d="M' + n(cx) + ' ' + cy + 'V' + (cy - 14) + 'M' + n(cx) + ' ' + cy + 'H' + n(cx + 10) + '" stroke="' + W.benang + '" stroke-width="3" stroke-linecap="round"/>';
    var rx = x + w - 172, ry = y + 154;
    s += '<rect x="' + rx + '" y="' + (ry + 54) + '" width="74" height="8" fill="' + KAYU + '" stroke="' + W.benang + '" stroke-width="3"/>';
    ['#E66A9A', W.denim, W.kuning, '#2E9C91', W.jingga].forEach(function (c, k) { s += '<rect x="' + (rx + 4 + k * 14) + '" y="' + (ry + 14 + (k % 2) * 6) + '" width="12" height="' + (40 - (k % 2) * 6) + '" fill="' + c + '" stroke="' + W.benang + '" stroke-width="2"/>'; });
    s += '<rect x="' + n(x + w * .16) + '" y="' + (y + 186) + '" width="96" height="44" rx="4" fill="#C79A63" stroke="' + W.benang + '" stroke-width="3"/>' +
      '<circle cx="' + n(x + w * .16 + 22) + '" cy="' + (y + 208) + '" r="10" fill="' + W.kuning + '"/><path d="M' + n(x + w * .16 + 44) + ' ' + (y + 220) + 'l12 -14 12 14z" fill="#E66A9A"/><path d="M' + n(x + w * .16 + 70) + ' ' + (y + 222) + 'q8 -16 16 0z" fill="' + W.jingga + '"/>';
    s += '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" fill="url(#sapuan)"/>';
    return s;
  }
  function latarLorong(g) {
    var x = g.ox, y = g.oy, w = g.ow, h = g.oh, s = '';
    s += '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" fill="#BFE3F2"/>';
    s += '<ellipse cx="' + (x + 200) + '" cy="' + (y + 60) + '" rx="60" ry="20" fill="#FFFFFF" opacity=".9"/><ellipse cx="' + (x + 250) + '" cy="' + (y + 48) + '" rx="40" ry="18" fill="#FFFFFF" opacity=".9"/>';
    s += '<circle cx="' + (x + 120) + '" cy="' + (y + 150) + '" r="70" fill="#6FA85A" stroke="' + W.benang + '" stroke-width="4"/><rect x="' + (x + 110) + '" y="' + (y + 190) + '" width="20" height="80" fill="' + KAYU + '"/>';
    s += '<rect x="' + x + '" y="' + n(y + h * .62) + '" width="' + w + '" height="' + n(h * .38) + '" fill="#E7CFA2"/><rect x="' + x + '" y="' + n(y + h * .62) + '" width="' + w + '" height="10" fill="#C9A87A"/>';
    for (var px = x + 30; px < x + w; px += 180) {
      s += '<rect x="' + px + '" y="' + y + '" width="36" height="' + n(h * .64) + '" fill="#F6E7CB" stroke="' + W.benang + '" stroke-width="3"/><rect x="' + px + '" y="' + y + '" width="10" height="' + n(h * .64) + '" fill="rgba(58,35,22,.12)"/>';
    }
    s += '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="34" fill="#D9B98A" stroke="' + W.benang + '" stroke-width="3"/>';
    s += '<rect x="' + (x + 250) + '" y="' + n(y + h * .5) + '" width="120" height="16" fill="#C9A87A" stroke="' + W.benang + '" stroke-width="3"/>';
    [0, 1, 2].forEach(function (k) {
      var pxx = x + 262 + k * 40, pyy = y + h * .5 - 4;
      s += '<path d="M' + pxx + ' ' + n(pyy) + 'h24l-4 -20h-16z" fill="' + W.jingga + '" stroke="' + W.benang + '" stroke-width="2.5"/><circle cx="' + (pxx + 12) + '" cy="' + n(pyy - 30) + '" r="12" fill="#5BAA4A" stroke="' + W.benang + '" stroke-width="2.5"/>';
    });
    s += '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" fill="url(#sapuan)"/>';
    return s;
  }
  function jendela(x, y, w, h, o) {
    o = o || {};
    var s = '<rect x="' + (x - 8) + '" y="' + (y - 8) + '" width="' + (w + 16) + '" height="' + (h + 16) + '" rx="6" fill="' + W.kraft + '" stroke="' + W.benang + '" stroke-width="4"/><rect x="' + (x - 8) + '" y="' + (y - 8) + '" width="' + (w + 16) + '" height="' + (h + 16) + '" rx="6" fill="url(#kardus)"/>';
    s += '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" fill="' + (o.hujan ? '#8AA3B8' : '#9FD6EE') + '" stroke="' + W.benang + '" stroke-width="3"/>';
    if (!o.hujan) s += '<circle cx="' + (x + w - 30) + '" cy="' + (y + 30) + '" r="16" fill="' + W.kuning + '"/><ellipse cx="' + (x + 50) + '" cy="' + (y + 60) + '" rx="30" ry="12" fill="#fff"/>';
    s += '<path d="M' + (x + w / 2) + ' ' + y + 'V' + (y + h) + 'M' + x + ' ' + (y + h / 2) + 'H' + (x + w) + '" stroke="' + W.benang + '" stroke-width="5"/>';
    s += '<path d="M' + (x - 6) + ' ' + (y - 4) + 'Q' + (x + w * .2) + ' ' + (y + h * .4) + ' ' + (x - 2) + ' ' + (y + h + 4) + 'L' + (x - 20) + ' ' + (y + h + 4) + 'L' + (x - 20) + ' ' + (y - 4) + 'Z" fill="#E66A9A" stroke="' + W.benang + '" stroke-width="3"/>';
    return s;
  }
  function pintu(x, y, w, h, o) {
    o = o || {};
    var s = '<rect x="' + (x - 12) + '" y="' + (y - 12) + '" width="' + (w + 24) + '" height="' + (h + 12) + '" fill="' + gelap(W.kraft, .25) + '" stroke="' + W.benang + '" stroke-width="4"/>';
    if (o.terbuka) {
      /* daun pintu terayun ke dalam: ruang kelas yang terang terlihat di baliknya */
      s += '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" fill="#F6E2B4"/><rect x="' + x + '" y="' + (y + h * .64) + '" width="' + w + '" height="' + n(h * .36) + '" fill="#94C298"/>';
      s += '<path d="M' + x + ' ' + y + 'L' + (x + 34) + ' ' + (y + 16) + 'L' + (x + 34) + ' ' + (y + h - 6) + 'L' + x + ' ' + (y + h) + 'Z" fill="' + W.kraft + '" stroke="' + W.benang + '" stroke-width="3.5" stroke-linejoin="round"/>' +
        '<circle cx="' + (x + 26) + '" cy="' + n(y + h * .56) + '" r="6" fill="' + W.kuning + '" stroke="' + W.benang + '" stroke-width="2.5"/>';
      return s;
    }
    var t = o.getar ? ' transform="rotate(-1.2 ' + (x + w / 2) + ' ' + (y + h) + ')"' : '';
    s += '<g' + t + '>' + flanel(rr(x, y, w, h, 6), W.kraft, { polos: true }) + '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" fill="url(#kardus)"/>';
    s += '<rect x="' + (x + 24) + '" y="' + (y + 26) + '" width="' + (w - 48) + '" height="64" rx="6" fill="#9FD6EE" stroke="' + W.benang + '" stroke-width="3"/>';
    s += '<rect x="' + (x + 20) + '" y="' + (y + 112) + '" width="' + (w - 40) + '" height="' + (h - 150) + '" rx="6" fill="none" stroke="' + gelap(W.kraft, .2) + '" stroke-width="4"/>';
    s += '<circle cx="' + (x + w - 22) + '" cy="' + (y + h * .56) + '" r="9" fill="' + W.kuning + '" stroke="' + W.benang + '" stroke-width="3"/></g>';
    if (o.getar) s += '<path d="M' + (x - 34) + ' ' + (y + 120) + 'l-18 -8M' + (x - 34) + ' ' + (y + 144) + 'l-22 0M' + (x - 34) + ' ' + (y + 168) + 'l-18 8" stroke="' + W.krem + '" stroke-width="5" stroke-linecap="round"/>';
    return s;
  }
  /* kursi kardus kelas (dasar di y), dengan tas di atasnya bila o.tas */
  function kursi(x, y, o) {
    o = o || {};
    var s = '<rect x="' + (x - 46) + '" y="' + (y - 150) + '" width="92" height="96" rx="10" fill="' + W.jingga + '" stroke="' + W.benang + '" stroke-width="3.5"/>' +
      jahit(rr(x - 38, y - 142, 76, 80, 6), 'rgba(58,35,22,.4)') +
      '<rect x="' + (x - 56) + '" y="' + (y - 58) + '" width="112" height="18" rx="6" fill="' + gelap(W.jingga, .12) + '" stroke="' + W.benang + '" stroke-width="3.5"/>' +
      '<path d="M' + (x - 46) + ' ' + (y - 40) + 'V' + y + 'M' + (x + 46) + ' ' + (y - 40) + 'V' + y + '" stroke="' + W.benang + '" stroke-width="6"/>';
    if (o.tas) s += '<g class="tas">' + flanel(rr(x - 34, y - 112, 68, 56, 14), W.denim) + '<path d="M' + (x - 18) + ' ' + (y - 112) + 'q18 -30 36 0" stroke="' + W.benang + '" stroke-width="5" fill="none"/>' +
      kotakFlanel(x - 20, y - 98, 40, 24, 6, W.kuning, { bayang: false, jahit: false }) + '</g>';
    return s;
  }
  function meja(x, y, w) {
    return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="16" rx="4" fill="' + KAYU + '" stroke="' + W.benang + '" stroke-width="3.5"/><rect x="' + (x + 10) + '" y="' + (y + 16) + '" width="12" height="60" fill="' + gelap(KAYU, .2) + '"/><rect x="' + (x + w - 22) + '" y="' + (y + 16) + '" width="12" height="60" fill="' + gelap(KAYU, .2) + '"/>';
  }

  function tiraiTerbuka(g) {
    var x = g.ox, y = g.oy, h = g.oh, w = g.tirai, s = '';
    var d = 'M' + x + ' ' + y + 'L' + (x + w) + ' ' + y + 'C' + (x + w - 10) + ' ' + n(y + h * .35) + ' ' + (x + 46) + ' ' + n(y + h * .5) + ' ' + (x + 40) + ' ' + n(y + h * .6) +
      'C' + (x + 48) + ' ' + n(y + h * .72) + ' ' + (x + w + 6) + ' ' + n(y + h * .86) + ' ' + (x + w + 12) + ' ' + (y + h) + 'L' + x + ' ' + (y + h) + 'Z';
    var lipat = 'M' + (x + 22) + ' ' + y + 'Q' + (x + 26) + ' ' + n(y + h * .4) + ' ' + (x + 22) + ' ' + n(y + h * .6) + 'Q' + (x + 26) + ' ' + n(y + h * .8) + ' ' + (x + 34) + ' ' + (y + h) +
      'M' + (x + 52) + ' ' + y + 'Q' + (x + 50) + ' ' + n(y + h * .4) + ' ' + (x + 34) + ' ' + n(y + h * .6) + 'Q' + (x + 56) + ' ' + n(y + h * .82) + ' ' + (x + 70) + ' ' + (y + h);
    var satu = flanel(d, W.plum) + '<path d="' + lipat + '" stroke="#4E1238" stroke-width="7" fill="none" stroke-linecap="round" opacity=".7"/>' +
      '<ellipse cx="' + (x + 40) + '" cy="' + n(y + h * .6) + '" rx="22" ry="9" fill="' + W.kuning + '" stroke="' + W.benang + '" stroke-width="3"/>' +
      '<path d="M' + (x + 52) + ' ' + n(y + h * .62) + 'l6 26M' + (x + 58) + ' ' + n(y + h * .61) + 'l9 24" stroke="' + W.kuning + '" stroke-width="4" stroke-linecap="round"/>';
    s += satu + '<g transform="translate(' + (2 * x + g.ow) + ' 0) scale(-1 1)">' + satu + '</g>';
    return s + lambrekin(g);
  }
  function tiraiTertutup(g) {
    var x = g.ox, y = g.oy, w = g.ow, h = g.oh, tengah = x + w / 2, s = '';
    [[x, tengah + 6], [tengah - 6, x + w]].forEach(function (p) {
      s += flanel('M' + p[0] + ' ' + y + 'H' + p[1] + 'V' + (y + h) + 'H' + p[0] + 'Z', W.plum);
      for (var lx = p[0] + 30; lx < p[1] - 10; lx += 46) s += '<path d="M' + lx + ' ' + y + 'Q' + (lx + 6) + ' ' + n(y + h / 2) + ' ' + lx + ' ' + (y + h) + '" stroke="#4E1238" stroke-width="8" fill="none" opacity=".6"/>';
    });
    return s + lambrekin(g);
  }
  function lambrekin(g) {
    var x = g.ox, y = g.oy, w = g.ow, k = 10, sw = w / k, d = 'M' + x + ' ' + y + 'H' + (x + w) + 'V' + (y + 24), s = '';
    for (var i = k; i >= 1; i--) { var x2 = x + (i - 1) * sw; d += 'Q' + n(x2 + sw / 2) + ' ' + (y + 54) + ' ' + n(x2) + ' ' + (y + 24); }
    s += flanel(d + 'Z', '#5A1640');
    for (var j = 0; j < k; j++) s += '<circle cx="' + n(x + j * sw + sw / 2) + '" cy="' + (y + 44) + '" r="5" fill="' + W.kuning + '" stroke="' + W.benang + '" stroke-width="2"/>';
    return s;
  }
  function bingkai(g) {
    var d = rr(g.bx, g.by, g.bw, g.bh, 16) + rr(g.ox, g.oy, g.ow, g.oh, 4), s = '';
    s += '<path d="' + rr(g.bx + 4, g.by + 10, g.bw, g.bh, 16) + '" fill="rgba(20,10,6,.35)"/>';
    s += '<path fill-rule="evenodd" d="' + d + '" fill="' + W.kraft + '" stroke="' + W.benang + '" stroke-width="4"/><path fill-rule="evenodd" d="' + d + '" fill="url(#kardus)"/>';
    s += '<path d="' + rr(g.ox - 14, g.oy - 14, g.ow + 28, g.oh + 28, 10) + '" fill="none" stroke="#2E9C91" stroke-width="10"/>';
    s += jahit(rr(g.bx + 10, g.by + 10, g.bw - 20, g.bh - 20, 10), 'rgba(58,35,22,.45)');
    for (var x = g.bx + 30; x < g.bx + 360; x += 26) s += '<circle cx="' + x + '" cy="' + (g.by + (g.oy - g.by) / 2 - 10) + '" r="4" fill="' + W.kuning + '"/>';
    for (var x2 = g.bx + g.bw - 360; x2 < g.bx + g.bw - 26; x2 += 26) s += '<circle cx="' + x2 + '" cy="' + (g.by + (g.oy - g.by) / 2 - 10) + '" r="4" fill="' + W.kuning + '"/>';
    return s;
  }
  function papanDepan(g) {
    var x = g.bx - 8, y = g.papan, w = g.bw + 16, h = g.papanH, s = '';
    s += '<rect x="' + x + '" y="' + (y - 6) + '" width="' + w + '" height="10" fill="rgba(20,10,6,.3)"/>';
    s += flanel(rr(x, y, w, h, 10), '#D49B60', { polos: true }) + '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="10" fill="url(#kardus)"/>';
    var d = 'M' + (x + 14) + ' ' + (y + h / 2);
    for (var i = 0; x + 14 + (i + 1) * 40 < x + w - 10; i++) d += 'q10 -10 20 0t20 0';
    s += '<path d="' + d + '" stroke="' + W.denim + '" stroke-width="6" fill="none" stroke-linecap="round"/>';
    s += jahit(rr(x + 6, y + 6, w - 12, h - 12, 6), 'rgba(58,35,22,.45)');
    return s;
  }
  var LAMPU = [['hijau', 'centang', W.hijau, '#8BF0A8'], ['jingga', 'jamPasir', W.jingga, '#FFD08A'], ['plum', 'telapak', W.plum, '#F08CC8']];
  function lampuIzin(cx, cy, aktif) {
    var s = '';
    LAMPU.forEach(function (L, i) {
      var x = cx + (i - 1) * 60, nyala = aktif === L[0];
      if (nyala) s += '<circle cx="' + x + '" cy="' + cy + '" r="46" fill="url(#pendar' + L[0].charAt(0).toUpperCase() + L[0].slice(1) + ')"/>';
      s += '<path d="' + rr(x - 24, cy - 22, 48, 44, 8) + '" fill="#B9B3A8" stroke="' + W.benang + '" stroke-width="3"/><path d="M' + (x - 22) + ' ' + (cy - 12) + 'H' + (x + 22) + 'M' + (x - 22) + ' ' + (cy + 12) + 'H' + (x + 22) + '" stroke="#D8D3CA" stroke-width="2.5"/>';
      s += '<circle cx="' + x + '" cy="' + cy + '" r="17" fill="' + (nyala ? L[2] : '#6A655F') + '" stroke="' + W.benang + '" stroke-width="3"/>';
      s += ikonG(L[1], x, cy, 24, nyala ? '#FFFFFF' : '#B7B0A6');
    });
    return '<g class="lampu-izin">' + s + '</g>';
  }
  function plakat(g, lebar) {
    return kotakFlanel(g.bx + 26, g.by + 8, lebar || 380, 44, 12, W.plum, { bayang: false, warnaJahit: 'rgba(255,244,223,.5)' });
  }

  /* latar panggung per nama; js/engine/properti.js menambah prakarya, taman, teras, rumah */
  var LATAR = { kelas: latarKelas, lorong: latarLorong };

  /* detail ambient di atas lukisan taman: dua awan flanel melayang dan burung kecil (lukisan sendiri diam) */
  function langitHidup(g) {
    var s = '', x = g.ox, y = g.oy;
    [[.2, 62, .8], [.56, 50, .6]].forEach(function (a, i) {
      var cx = x + g.ow * a[0], cy = y + a[1], k = a[2];
      s += '<g class="awan-geser" style="animation-delay:-' + (i * 7) + 's"><ellipse cx="' + n(cx) + '" cy="' + cy + '" rx="' + n(54 * k) + '" ry="' + n(17 * k) + '" fill="#fff" opacity=".92"/>' +
        '<ellipse cx="' + n(cx + 28 * k) + '" cy="' + n(cy - 9 * k) + '" rx="' + n(30 * k) + '" ry="' + n(15 * k) + '" fill="#fff" opacity=".92"/></g>';
    });
    s += '<g class="awan-geser" style="animation-duration:11s"><path d="M' + n(x + g.ow * .42) + ' ' + (y + 82) + 'q7 -7 14 0q7 -7 14 0M' + n(x + g.ow * .46) + ' ' + (y + 70) + 'q5 -5 10 0q5 -5 10 0" stroke="' + W.benang + '" stroke-width="3" fill="none" stroke-linecap="round"/></g>';
    return s;
  }
  /* Panggung utuh 1280x720 tanpa HUD. o: {hp, latar, latarOpsi, properti, isi, tirai: 'buka'|'tutup', lampu, sayap, plakat} */
  function panggung(o) {
    o = o || {};
    var g = o.hp ? GEO.hp : GEO.biasa, s = aula(o);
    s += '<g id="wadah-sayap">' + (o.sayap || '') + '</g>';
    /* latar lukisan AI (tools/proses-latar.py) bila berkasnya ada; bawahnya tetap terlihat, atasnya terpotong sesuai bukaan.
       Tanpa berkas: latar digambar kode. Keadaan redup (L3) tetap ditumpuk properti di atasnya. */
    var lukis = gambar('latar-' + o.latar), op = o.latarOpsi || {};
    var latar = lukis ? '<rect x="' + g.ox + '" y="' + g.oy + '" width="' + g.ow + '" height="' + g.oh + '" fill="#F3DFB8"/>' +
      '<image href="' + lukis + '" x="' + g.ox + '" y="' + g.oy + '" width="' + g.ow + '" height="' + g.oh + '" preserveAspectRatio="xMidYMax slice"/>' +
      (o.latar === 'taman' ? langitHidup(g) : '') +
      (op.gelap || op.mendung ? '<rect x="' + g.ox + '" y="' + g.oy + '" width="' + g.ow + '" height="' + g.oh + '" fill="rgba(40,50,70,.28)"/>' : '')
      : LATAR[o.latar] ? LATAR[o.latar](g, op) : latarKelas(g, o.latarOpsi);
    s += '<svg x="' + g.ox + '" y="' + g.oy + '" width="' + g.ow + '" height="' + g.oh + '" viewBox="' + g.ox + ' ' + g.oy + ' ' + g.ow + ' ' + g.oh + '">' + latar + '<g id="wadah-properti">' + (o.properti || '') + '</g></svg>';
    s += '<svg x="0" y="0" width="1280" height="' + g.potong + '" viewBox="0 0 1280 ' + g.potong + '"><g id="wadah-isi">' + (o.isi || '') + '</g></svg>';
    s += o.tirai === 'tutup' ? tiraiTertutup(g) : tiraiTerbuka(g);
    s += bingkai(g) + (o.plakat === false ? '' : plakat(g, o.lebarPlakat));
    s += '<g id="wadah-lampu">' + lampuIzin(g.ox + g.ow / 2, g.by + (g.oy - g.by) / 2 + 2, o.lampu) + '</g>';
    s += papanDepan(g);
    return s;
  }

  /* Penonton: siluet kepala dari belakang di tepi bawah. */
  function penonton(o) {
    o = o || {};
    var r = acak(o.benih || 9), s = '', jml = o.jumlah || 16, y0 = o.y || 720, x0 = o.dari || 0, x1 = o.sampai || 1280, condong = o.condong ? 1 : 0;
    for (var i = 0; i < jml; i++) {
      var x = x0 + (x1 - x0) * (i + .5) / jml + (r() - .5) * 20, rk = 30 + r() * 10, y = y0 - 10 - r() * 14, gaya = Math.floor(r() * 4);
      var tx = condong ? (640 - x) * .02 : 0;
      var k = '<ellipse cx="0" cy="40" rx="' + n(rk * 1.6) + '" ry="38" fill="' + GELAP + '"/><circle cx="0" cy="-8" r="' + n(rk) + '" fill="' + GELAP + '"/>';
      if (gaya === 1) k += '<ellipse cx="' + n(rk * .8) + '" cy="6" rx="10" ry="20" fill="' + GELAP + '"/>';
      if (gaya === 2) k += '<circle cx="' + n(-rk * .55) + '" cy="' + n(-rk * .7) + '" r="' + n(rk * .45) + '" fill="' + GELAP + '"/><circle cx="' + n(rk * .55) + '" cy="' + n(-rk * .7) + '" r="' + n(rk * .45) + '" fill="' + GELAP + '"/>';
      if (gaya === 3) k += '<path d="M' + n(-rk) + ' ' + n(-rk * .4) + 'Q0 ' + n(-rk * 1.5) + ' ' + n(rk) + ' ' + n(-rk * .4) + 'L' + n(rk * 1.5) + ' ' + n(-rk * .3) + 'Z" fill="' + GELAP + '"/>';
      k += '<path d="M' + n(-rk * .8) + ' ' + n(-rk * .6) + 'Q0 ' + n(-rk * 1.35) + ' ' + n(rk * .8) + ' ' + n(-rk * .6) + '" stroke="rgba(255,197,58,.45)" stroke-width="3" fill="none" stroke-linecap="round"/>';
      s += '<g transform="translate(' + n(x + tx) + ' ' + n(y) + ') rotate(' + n(condong ? (640 - x) * .006 : 0) + ')">' + k + '</g>';
    }
    return s;
  }

  /* Gelembung pikiran flanel dengan ikon kebutuhan; ekor menuju (ex, ey). */
  function gelembung(x, y, ikonNama, ex, ey) {
    var bulat = [[0, 0, 44], [-38, 8, 30], [38, 8, 30], [-20, -26, 30], [22, -26, 30]], s = '';
    bulat.forEach(function (c) { s += '<circle cx="' + (x + c[0]) + '" cy="' + (y + c[1]) + '" r="' + c[2] + '" fill="' + W.benang + '" stroke="' + W.benang + '" stroke-width="7"/>'; });
    bulat.forEach(function (c) { s += '<circle cx="' + (x + c[0]) + '" cy="' + (y + c[1]) + '" r="' + c[2] + '" fill="' + W.krem + '"/>'; });
    [[.45, 12], [.75, 8]].forEach(function (t) { s += '<circle cx="' + n(x + (ex - x) * t[0]) + '" cy="' + n(y + 30 + (ey - y - 30) * t[0]) + '" r="' + t[1] + '" fill="' + W.krem + '" stroke="' + W.benang + '" stroke-width="3"/>'; });
    return s + ikonG(ikonNama, x, y - 2, 56, W.benang);
  }

  /* ---------------------------------------------------------------- ikon (kotak 48) */
  function tgn(c) {
    return '<rect x="13" y="7" width="6" height="22" rx="3" fill="' + c + '"/><rect x="20" y="4" width="6" height="24" rx="3" fill="' + c + '"/><rect x="27" y="6" width="6" height="22" rx="3" fill="' + c + '"/>' +
      '<rect x="34" y="11" width="6" height="18" rx="3" fill="' + c + '"/><rect x="5" y="20" width="6" height="16" rx="3" fill="' + c + '" transform="rotate(-35 8 28)"/><rect x="12" y="20" width="28" height="24" rx="10" fill="' + c + '"/>';
  }
  var IKON = {
    jeda: function (c) { return '<rect x="12" y="9" width="9" height="30" rx="3" fill="' + c + '"/><rect x="27" y="9" width="9" height="30" rx="3" fill="' + c + '"/>'; },
    suara: function (c) { return '<path d="M7 18h8l11-9v30l-11-9H7z" fill="' + c + '"/><path d="M31 17q5 7 0 14M36 11q10 13 0 26" stroke="' + c + '" stroke-width="4" fill="none" stroke-linecap="round"/>'; },
    layarPenuh: function (c) { return '<path d="M8 18V8h10M30 8h10v10M40 30v10H30M18 40H8V30" stroke="' + c + '" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>'; },
    atur: function (c) { var s = ''; for (var k = 0; k < 8; k++) s += '<rect x="20.5" y="3" width="7" height="10" rx="2" fill="' + c + '" transform="rotate(' + (k * 45) + ' 24 24)"/>'; return s + '<circle cx="24" cy="24" r="12" fill="none" stroke="' + c + '" stroke-width="6"/>'; },
    buku: function (c) { return '<path d="M5 11q9-5 17 2v28q-8-6-17-2zM43 11q-9-5-17 2v28q8-6 17-2z" fill="' + c + '"/>'; },
    kursi: function (c) { return '<rect x="13" y="5" width="22" height="20" rx="5" fill="' + c + '"/><rect x="9" y="25" width="30" height="8" rx="3" fill="' + c + '"/><path d="M13 33v10M35 33v10" stroke="' + c + '" stroke-width="5" stroke-linecap="round"/>'; },
    kancing: function (c) { return '<circle cx="24" cy="24" r="19" fill="' + c + '"/><circle cx="24" cy="24" r="13" fill="none" stroke="rgba(255,255,255,.35)" stroke-width="2"/><circle cx="19" cy="19" r="3" fill="#5A3A1E"/><circle cx="29" cy="19" r="3" fill="#5A3A1E"/><circle cx="19" cy="29" r="3" fill="#5A3A1E"/><circle cx="29" cy="29" r="3" fill="#5A3A1E"/>'; },
    dengar: function (c) { return '<path d="M5 18h8l10-8v28l-10-8H5z" fill="' + c + '"/><path d="M30 14a12 12 0 1 1 -1 20" stroke="' + c + '" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M24 30l6 6 2-8z" fill="' + c + '"/>'; },
    pelan: function (c) { return '<path d="M6 34Q14 10 34 16Q42 20 40 34Z" fill="' + c + '"/><circle cx="41" cy="27" r="5" fill="' + c + '"/><path d="M12 34v6M32 34v6" stroke="' + c + '" stroke-width="5" stroke-linecap="round"/><path d="M14 30q8-10 18 0" stroke="rgba(255,255,255,.5)" stroke-width="3" fill="none"/>'; },
    centang: function (c) { return '<path d="M9 25l10 10 20-21" stroke="' + c + '" stroke-width="7" fill="none" stroke-linecap="round" stroke-linejoin="round"/>'; },
    mulut: function (c) {
      return '<path d="M4 25C3 11 15 4 27 5C38 6 45 13 45 21L27 22Z" fill="' + c + '"/><path d="M5 31L27 28L43 29C41 39 28 45 15 43C8 41 5 37 5 31Z" fill="' + c + '"/>' +
        '<circle cx="21" cy="13" r="4.5" fill="#6E1F4F"/><path d="M12 7q5 -6 10 -2" stroke="' + c + '" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M36 34q5 -2 6 2" stroke="#6E1F4F" stroke-width="2.5" fill="none"/>';
    },
    tangan: tgn, telapak: tgn,
    toilet: function (c) { return '<rect x="11" y="5" width="18" height="11" rx="2" fill="' + c + '"/><path d="M7 19h32q0 12-12 15v8h-10v-8Q7 31 7 19z" fill="' + c + '"/>'; },
    jamPasir: function (c) { return '<path d="M11 6h26M11 42h26" stroke="' + c + '" stroke-width="5" stroke-linecap="round"/><path d="M15 9h18l-9 15 9 15H15l9-15z" fill="' + c + '"/>'; },
    putar: function (c) { return '<path d="M37 19A14 14 0 1 0 38 31" stroke="' + c + '" stroke-width="5.5" fill="none" stroke-linecap="round"/><path d="M28 13l12 2-4 11z" fill="' + c + '"/>'; },
    unduh: function (c) { return '<path d="M24 6v24M14 21l10 10 10-10" stroke="' + c + '" stroke-width="5.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M8 32v8h32v-8" stroke="' + c + '" stroke-width="5.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>'; },
    cetak: function (c) { return '<rect x="13" y="5" width="22" height="12" rx="2" fill="none" stroke="' + c + '" stroke-width="4"/><rect x="5" y="17" width="38" height="17" rx="5" fill="' + c + '"/><rect x="13" y="28" width="22" height="15" rx="2" fill="#FFFFFF" stroke="' + c + '" stroke-width="4"/>'; },
    piala: function (c) { return '<path d="M14 6h20v12a10 10 0 0 1-20 0z" fill="' + c + '"/><path d="M14 10H7q0 10 9 11M34 10h7q0 10-9 11" stroke="' + c + '" stroke-width="4" fill="none"/><path d="M24 28v7M16 42h16l-2-7H18z" fill="' + c + '" stroke="' + c + '" stroke-width="3" stroke-linejoin="round"/>'; },
    kiri: function (c) { return '<path d="M30 9L15 24l15 15" stroke="' + c + '" stroke-width="7" fill="none" stroke-linecap="round" stroke-linejoin="round"/>'; },
    kanan: function (c) { return '<path d="M18 9l15 15-15 15" stroke="' + c + '" stroke-width="7" fill="none" stroke-linecap="round" stroke-linejoin="round"/>'; },
    tutup: function (c) { return '<path d="M12 12l24 24M36 12L12 36" stroke="' + c + '" stroke-width="6" stroke-linecap="round"/>'; },
    bintang: function (c) { return '<path d="M24 4l6 13 14 2-10 10 3 14-13-7-13 7 3-14L4 19l14-2z" fill="' + c + '" stroke-linejoin="round"/>'; },
    mik: function (c) { return '<rect x="17" y="4" width="14" height="24" rx="7" fill="' + c + '"/><path d="M11 22q0 12 13 12t13-12M24 34v8M16 43h16" stroke="' + c + '" stroke-width="4" fill="none" stroke-linecap="round"/>'; },
    lemari: function (c) { return '<path d="M24 14a5 5 0 1 1 5-5M24 14v4L43 33H5L24 18" stroke="' + c + '" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"/><rect x="8" y="35" width="32" height="7" rx="3" fill="' + c + '"/>'; },
    info: function (c) { return '<circle cx="24" cy="24" r="19" fill="none" stroke="' + c + '" stroke-width="4.5"/><circle cx="24" cy="15" r="3.5" fill="' + c + '"/><path d="M24 22v13" stroke="' + c + '" stroke-width="5" stroke-linecap="round"/>'; },
    orang: function (c) { return '<circle cx="24" cy="15" r="9" fill="' + c + '"/><path d="M7 42q2-16 17-16t17 16z" fill="' + c + '"/>'; },
    gelas: function (c) { return '<path d="M12 8h24l-4 34H16z" fill="none" stroke="' + c + '" stroke-width="4" stroke-linejoin="round"/><path d="M14 22h20l-2 18H16z" fill="' + c + '" opacity=".6"/>'; },
    bola: function (c) { return '<circle cx="24" cy="24" r="18" fill="none" stroke="' + c + '" stroke-width="4"/><path d="M6 24h36M24 6q12 18 0 36M24 6q-12 18 0 36" stroke="' + c + '" stroke-width="3" fill="none"/>'; },
    ketuk: function (c) { return '<rect x="10" y="14" width="24" height="22" rx="8" fill="' + c + '"/><rect x="14" y="8" width="20" height="10" rx="4" fill="' + c + '"/><path d="M38 12l6-4M40 20h6M38 28l6 4" stroke="' + c + '" stroke-width="3.5" stroke-linecap="round"/>'; },
    senyap: function (c) { return '<path d="M5 18h8l11-9v30l-11-9H5z" fill="' + c + '"/><path d="M30 17l12 14M42 17L30 31" stroke="' + c + '" stroke-width="4.5" stroke-linecap="round"/>'; },
    gembok: function (c) { return '<path d="M15 22v-6a9 9 0 0 1 18 0v6" stroke="' + c + '" stroke-width="5" fill="none"/><rect x="9" y="21" width="30" height="22" rx="5" fill="' + c + '"/>'; },
    pintu: function (c) { return '<rect x="11" y="4" width="26" height="40" rx="3" fill="none" stroke="' + c + '" stroke-width="4.5"/><circle cx="30" cy="26" r="3" fill="' + c + '"/>'; },
    duduk: function (c) { return '<rect x="12" y="8" width="24" height="18" rx="4" fill="' + c + '"/><rect x="8" y="26" width="32" height="7" rx="3" fill="' + c + '"/><path d="M12 33v10M36 33v10" stroke="' + c + '" stroke-width="5" stroke-linecap="round"/>'; },
    tanya: function (c) { return '<path d="M16 16a8 8 0 1 1 11 8c-2 1-3 3-3 6" stroke="' + c + '" stroke-width="5.5" fill="none" stroke-linecap="round"/><circle cx="24" cy="38" r="3.8" fill="' + c + '"/>'; },
    tiket: function (c) { return '<path d="M5 13h38v7a4 4 0 0 0 0 8v7H5v-7a4 4 0 0 0 0-8z" fill="' + c + '"/><path d="M30 14v20" stroke="rgba(255,255,255,.6)" stroke-width="2.5" stroke-dasharray="3 3"/>'; }
  };
  function ikonG(nama, x, y, u, warna) {
    var f = IKON[nama]; if (!f) return '';
    return '<g transform="translate(' + n(x - u / 2) + ' ' + n(y - u / 2) + ') scale(' + n(u / 48 * 1000) / 1000 + ')">' + f(warna || W.benang) + '</g>';
  }
  function ikon(nama, u, warna) { var f = IKON[nama]; return f ? '<svg viewBox="0 0 48 48" width="' + u + '" height="' + u + '" aria-hidden="true">' + f(warna || W.benang) + '</svg>' : ''; }

  /* Bentuk penanda peran kartu (untuk pembaca buta warna). */
  function bentukPeran(peran) {
    var c = '#FFFFFF', b = {
      inti: '<circle cx="8" cy="8" r="6" fill="' + c + '"/>', aksi: '<path d="M8 2L14 14H2Z" fill="' + c + '"/>', pelengkap: '<rect x="2.5" y="2.5" width="11" height="11" fill="' + c + '"/>',
      pembuka: '<path d="M8 1L15 8L8 15L1 8Z" fill="' + c + '"/>', penutup: '<path d="M8 1l2 5 5 .5-4 3.5 1.3 5L8 12.3 3.7 15 5 10 1 6.5 6 6z" fill="' + W.benang + '"/>'
    };
    return '<svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true">' + (b[peran] || '') + '</svg>';
  }

  /* ---------------------------------------------------------------- logo dan pita */
  function logo(x, y, o) {
    o = o || {};
    var huruf = 'KAUS KAKI'.split(''), warna = ['#2E9C91', W.kuning, '#E66A9A', W.jingga, null, '#8E5BB5', '#5BAA4A', '#4A7FD0', W.kuning], s = '';
    s += '<g transform="translate(' + x + ' ' + y + ')">';
    s += boneka({ x: 548, y: 118, s: .34, warna: '#2E9C91', ujung: '#F7C548', rambut: 'jambul', warnaRambut: '#F7C548', ekspresi: 'penasaran', lenganKanan: 'lambai' });
    s += kotakFlanel(6, -2, 262, 60, 16, W.plum, { warnaJahit: 'rgba(255,244,223,.55)' });
    s += '<text x="137" y="42" text-anchor="middle" font-family="DynaPuff, Grandstander, sans-serif" font-weight="700" font-size="40" fill="' + W.krem + '" letter-spacing="4">TEATER</text>';
    var tsp = '', tsp2 = '';
    huruf.forEach(function (h, i) { tsp += '<tspan fill="' + (warna[i] || W.krem) + '">' + h + '</tspan>'; tsp2 += '<tspan>' + h + '</tspan>'; });
    var atrib = ' x="0" y="160" font-family="DynaPuff, Grandstander, sans-serif" font-weight="700" font-size="' + (o.ukuran || 112) + '" letter-spacing="2"';
    s += '<text' + atrib + ' fill="' + W.benang + '" stroke="' + W.benang + '" stroke-width="20" stroke-linejoin="round" transform="translate(4 8)" opacity=".5">' + tsp2 + '</text>';
    s += '<text' + atrib + ' stroke="' + W.benang + '" stroke-width="14" stroke-linejoin="round" paint-order="stroke">' + tsp + '</text>';
    return s + '</g>';
  }
  function pita(x, y, w, h, teks, ukuran) {
    var d = 'M' + x + ' ' + y + 'H' + (x + w) + 'L' + (x + w - 18) + ' ' + (y + h / 2) + 'L' + (x + w) + ' ' + (y + h) + 'H' + x + 'L' + (x + 18) + ' ' + (y + h / 2) + 'Z';
    return '<path d="' + d + '" fill="rgba(20,10,6,.3)" transform="translate(3 6)"/>' + flanel(d, W.kuning) + jahit('M' + (x + 24) + ' ' + (y + 8) + 'H' + (x + w - 24) + 'M' + (x + 24) + ' ' + (y + h - 8) + 'H' + (x + w - 24), 'rgba(58,35,22,.45)') +
      '<text x="' + (x + w / 2) + '" y="' + n(y + h / 2 + ukuran * .36) + '" text-anchor="middle" font-family="DynaPuff, Grandstander, sans-serif" font-weight="600" font-size="' + ukuran + '" fill="' + W.benang + '" data-maxw="' + (w - 60) + '">' + teks + '</text>';
  }

  /* jalan jahitan layar muat: Soki mini melompat di atas garis yang terisi (#muat-soki, #muat-isi) */
  function jalanMuat() {
    return svg(560, 150, '<path d="M40 112H520" stroke="rgba(58,35,22,.25)" stroke-width="8" stroke-linecap="round" stroke-dasharray="14 10"/>' +
      '<rect id="muat-isi" x="40" y="106" width="0" height="12" rx="6" fill="' + W.plum + '"/>' +
      '<g id="muat-soki" transform="translate(40 108) scale(.28)">' + tokoh('soki', { ekspresi: 'senang', mulut: .3, lenganKanan: 'lambai' }) + '</g>');
  }
  /* gambar berkas terdaftar (js/data/aset.js); null bila tidak ada */
  function gambar(k) { var A = window.ASET && window.ASET.gambar; return (A && A[k]) || null; }

  return {
    W: W, KAOS: KAOS, TOKOH: TOKOH, GEO: GEO, IKON: IKON, LATAR: LATAR, KAYU: KAYU, KULIT: KULIT, latarKelas: latarKelas, n: n, acak: acak, svg: svg, defs: defs, pasangDefs: pasangDefs, rr: rr, terang: terang, gelap: gelap,
    kursi: kursi, jalanMuat: jalanMuat, gambar: gambar, sokiDari: sokiDari,
    flanel: flanel, jahit: jahit, kotakFlanel: kotakFlanel, boneka: boneka, tokoh: tokoh, comot: comot, kakAyu: kakAyu, kakAyuKepala: kakAyuKepala,
    aturMulut: aturMulut, aturKedip: aturKedip, aula: aula, panggung: panggung, penonton: penonton, gelembung: gelembung, jendela: jendela, pintu: pintu, meja: meja,
    lampuIzin: lampuIzin, tiraiTertutup: tiraiTertutup, tiraiTerbuka: tiraiTerbuka, bingkai: bingkai, papanDepan: papanDepan, latarKelas: latarKelas, latarLorong: latarLorong,
    ikon: ikon, ikonG: ikonG, bentukPeran: bentukPeran, logo: logo, pita: pita, miniKaos: miniKaos
  };
})();

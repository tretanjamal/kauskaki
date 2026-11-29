/* Bahan cetak (brief bagian 11 TAMBAHAN 3, 4, 6): Kartu Izin Kelas, Pola Boneka Kaus Kaki (A4 tegak), Sertifikat Dalang Muda
   (A4 mendatar). Pola sertifikat Ding Dong Delivery (231): satu SVG dipakai untuk pratinjau, Cetak (window.print, vektor A4;
   di HP bisa disimpan sebagai PDF), dan Simpan gambar (SVG -> kanvas -> PNG). Supaya huruf ikut di PNG, huruf disematkan
   (js/data/huruf.js), jadi tanpa fetch dan jalan di file://. Tanpa nama murid: sertifikat memakai garis kosong untuk ditulis tangan. */
(function (root) {
  var A4 = [1240, 1754], JUDUL = 'DynaPuff, sans-serif', ISI = 'Andika, sans-serif';
  function W() { return Seni.W; }
  function esc(s) { return UI.esc(s); }
  function teks(x, y, t, o) {
    o = o || {};
    return '<text x="' + x + '" y="' + y + '" text-anchor="' + (o.jangkar || 'middle') + '" font-family="' + (o.f || ISI) + '" font-weight="' + (o.b || 700) +
      '" font-size="' + (o.uk || 30) + '" fill="' + (o.warna || W().benang) + '">' + esc(t) + '</text>';
  }
  /* bungkus kata sesuai lebar (diukur dengan huruf halaman bila bisa, selain itu perkiraan) */
  var ukur = null, nomor = 0;
  function bungkus(t, maks, uk, judul) {
    var kata = String(t).split(' '), hasil = [], baris = '';
    kata.forEach(function (k) {
      var coba = baris ? baris + ' ' + k : k;
      if (baris && ukurTeks(coba, uk, judul) > maks) { hasil.push(baris); baris = k; } else baris = coba;
    });
    if (baris) hasil.push(baris);
    return hasil;
  }
  function ukurTeks(t, uk, judul) {
    try { ukur = ukur || document.createElement('canvas').getContext('2d'); ukur.font = '700 ' + uk + 'px ' + (judul ? JUDUL : ISI); return ukur.measureText(t).width; } catch (e) { return t.length * uk * 0.55; }
  }
  function blok(x, y, t, maks, uk, o) {
    o = o || {};
    return bungkus(t, maks, uk, o.f === JUDUL).map(function (b, i) { return teks(x, y + i * Math.round(uk * (o.jarak || 1.18)), b, { uk: uk, f: o.f, b: o.b, warna: o.warna, jangkar: o.jangkar }); }).join('');
  }
  function kotak(x, y, w, h, r, isi, garis, tebal) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + r + '" fill="' + isi + '" stroke="' + (garis || W().benang) + '" stroke-width="' + (tebal || 5) + '"/>'; }
  function potong(x, y, w, h) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="18" fill="none" stroke="#8A7A6A" stroke-width="3" stroke-dasharray="14 10"/>'; }
  function soki(x, y, s, o) { o = o || {}; o.x = x; o.y = y; o.s = s; o.ekspresi = o.ekspresi || 'senang'; return Seni.sokiDari(Save.data.boneka, o); }
  function kaki(w, y) { return teks(w / 2, y, STR.cetak.kaki, { uk: 22, b: 400, warna: '#6B4A33' }); }

  /* ---------- Kartu Izin Kelas: 8 kartu 540x330, garis gunting ---------- */
  function kartu() {
    var T = STR.cetak.kartu, C = W(), s = '<rect width="1240" height="1754" fill="#FFFFFF"/>';
    s += teks(620, 104, T.judul, { f: JUDUL, uk: 64, warna: C.plum }) + teks(620, 160, T.petunjuk, { uk: 30, b: 400 });
    T.isi.forEach(function (k, i) {
      var x = 60 + (i % 2) * 580, y = 214 + Math.floor(i / 2) * 376;
      s += potong(x - 14, y - 14, 568, 358);
      s += kotak(x, y, 540, 330, 26, C.krem) + '<rect x="' + (x + 12) + '" y="' + (y + 12) + '" width="516" height="306" rx="18" fill="none" stroke="rgba(58,35,22,.3)" stroke-width="3" stroke-dasharray="10 8"/>';
      /* Soki dengan gelembung kebutuhan */
      s += '<circle cx="' + (x + 100) + '" cy="' + (y + 82) + '" r="54" fill="#FFFFFF" stroke="' + C.benang + '" stroke-width="4"/><circle cx="' + (x + 126) + '" cy="' + (y + 148) + '" r="9" fill="#FFFFFF" stroke="' + C.benang + '" stroke-width="3"/>';
      s += Seni.ikonG(k[2], x + 100, y + 82, 66);
      s += '<svg x="' + x + '" y="' + y + '" width="540" height="330" viewBox="' + x + ' ' + y + ' 540 330">' + soki(x + 100, y + 330 + 40, 0.42, { lenganKanan: 'angkat', mulut: 0.4 }) + '</svg>';
      var b = bungkus(k[0], 310, 42, true), id = bungkus(k[1], 300, 27), ty = y + 160 - (b.length + id.length - 2) * 22;
      b.forEach(function (bar, j) { s += teks(x + 355, ty + j * 52, bar, { f: JUDUL, uk: 42, warna: C.benang }); });
      id.forEach(function (bar, j) { s += teks(x + 355, ty + b.length * 52 + 8 + j * 32, bar, { uk: 27, b: 400, warna: '#6B4A33' }); });
    });
    return s + kaki(1240, 1726);
  }

  /* ---------- Pola Boneka Kaus Kaki: bahan, 5 langkah bergambar, pola ukuran asli (A4 lebar 210 mm = 1240 satuan) ---------- */
  var MM = 1240 / 210;
  function kaos(cx, cy, n) {
    var C = W(), s = '', warna = '#2E9C91';
    if (n === 1) return '<path d="M' + (cx - 28) + ' ' + (cy - 62) + 'h56v70q0 30 -30 46l-44 22q-34 14 -42 -14q-6 -22 22 -36l38 -20z" fill="' + warna + '" stroke="' + C.benang + '" stroke-width="5" stroke-linejoin="round"/>' +
      '<path d="M' + (cx - 28) + ' ' + (cy - 50) + 'h56" stroke="#9FD9D2" stroke-width="10"/>';
    s += '<path d="M' + (cx - 40) + ' ' + (cy + 66) + 'V' + (cy - 30) + 'Q' + (cx - 40) + ' ' + (cy - 70) + ' ' + cx + ' ' + (cy - 70) + 'Q' + (cx + 40) + ' ' + (cy - 70) + ' ' + (cx + 40) + ' ' + (cy - 30) + 'V' + (cy + 66) + 'Z" fill="' + warna + '" stroke="' + C.benang + '" stroke-width="5"/>';
    if (n === 2) s += Seni.ikonG('tangan', cx + 2, cy + 40, 46, '#FFF4DF');
    if (n >= 3) s += '<ellipse cx="' + cx + '" cy="' + (cy - 26) + '" rx="34" ry="12" fill="#E87EA6" stroke="' + C.benang + '" stroke-width="3.5"/>';
    if (n >= 4) [-16, 16].forEach(function (d) { s += '<circle cx="' + (cx + d) + '" cy="' + (cy - 54) + '" r="12" fill="#FFFDF6" stroke="' + C.benang + '" stroke-width="3"/><circle cx="' + (cx + d) + '" cy="' + (cy - 52) + '" r="6" fill="' + C.benang + '"/>'; });
    return s;
  }
  function pola() {
    var T = STR.cetak.pola, C = W(), s = '<rect width="1240" height="1754" fill="#FFFFFF"/>';
    s += teks(620, 100, T.judul, { f: JUDUL, uk: 62, warna: C.plum });
    s += kotak(60, 136, 1120, 188, 22, C.krem) + teks(92, 184, T.bahanJudul, { f: JUDUL, uk: 34, jangkar: 'start', warna: C.plum });
    T.bahan.forEach(function (b, i) { s += '<circle cx="' + (104 + (i % 2) * 560) + '" cy="' + (222 + Math.floor(i / 2) * 40) + '" r="7" fill="' + C.jingga + '"/>' + teks(122 + (i % 2) * 560, 232 + Math.floor(i / 2) * 40, b, { uk: 28, b: 400, jangkar: 'start' }); });
    T.langkah.forEach(function (l, i) {
      var y = 360 + i * 162;
      s += '<circle cx="104" cy="' + (y + 72) + '" r="34" fill="' + C.plum + '"/>' + teks(104, y + 85, String(i + 1), { f: JUDUL, uk: 38, warna: '#FFF4DF' });
      s += kotak(160, y, 170, 146, 20, '#EAF6F3', C.benang, 4);
      /* gambar dipotong ke kotaknya */
      s += '<svg x="164" y="' + (y + 4) + '" width="162" height="138" viewBox="164 ' + (y + 4) + ' 162 138">' +
        (i < 4 ? kaos(i ? 245 : 268, y + (i ? 84 : 66), i + 1) : soki(245, y + 182, 0.5, { lenganKanan: 'lambai', mulut: 0.3 })) + '</svg>';
      s += blok(360, y + 64, l, 800, 34, { jangkar: 'start' });
    });
    /* pola ukuran asli: mulut 9 x 5 cm, mata diameter 3,5 cm */
    var ay = 1430;
    s += '<ellipse cx="330" cy="' + ay + '" rx="' + Math.round(45 * MM) + '" ry="' + Math.round(25 * MM) + '" fill="#FCE3EC" stroke="#8A7A6A" stroke-width="4" stroke-dasharray="14 10"/>' + teks(330, ay + 12, 'A', { f: JUDUL, uk: 60, warna: '#E87EA6' });
    [830, 1060].forEach(function (x) { s += '<circle cx="' + x + '" cy="' + ay + '" r="' + Math.round(17.5 * MM) + '" fill="#FFFFFF" stroke="#8A7A6A" stroke-width="4" stroke-dasharray="14 10"/>' + teks(x, ay + 12, 'B', { f: JUDUL, uk: 50, warna: '#9A8A7A' }); });
    s += teks(330, ay + 196, T.polaA, { uk: 26, b: 400 }) + teks(945, ay + 196, T.polaB, { uk: 26, b: 400 });
    s += teks(620, 1240, T.skala, { uk: 26, b: 400, warna: '#6B4A33' });
    s += kotak(60, 1662, 1120, 52, 16, '#FFF1C9', C.jingga, 3) + teks(620, 1698, T.aman, { uk: 26 });
    return s + kaki(1240, 1742);
  }

  /* ---------- Sertifikat Dalang Muda (A4 mendatar) ---------- */
  function sertifikat() {
    var T = STR.cetak.sertifikat, C = W(), w = 1754, h = 1240, s = '', bintang = 0;
    ['L1', 'L2', 'L3', 'L4', 'L5', 'L6'].forEach(function (id) { var l = Save.data.level[id]; if (l) bintang += l.bintang || 0; });
    s += '<rect width="' + w + '" height="' + h + '" fill="' + C.krem + '"/>';
    s += '<rect x="30" y="30" width="' + (w - 60) + '" height="' + (h - 60) + '" rx="40" fill="none" stroke="' + C.plum + '" stroke-width="22"/>';
    s += '<rect x="66" y="66" width="' + (w - 132) + '" height="' + (h - 132) + '" rx="28" fill="none" stroke="' + C.kuning + '" stroke-width="6" stroke-dasharray="18 12"/>';
    s += '<path d="M437 110H1317L1357 175L1317 240H437L397 175Z" fill="' + C.plum + '" stroke="' + C.benang + '" stroke-width="6" stroke-linejoin="round"/>';
    s += teks(877, 202, T.judul, { f: JUDUL, uk: 76, warna: '#FFF4DF' });
    /* potret Soki buatan murid, dengan bintang */
    s += '<circle cx="380" cy="600" r="250" fill="#CFEDE8" stroke="' + C.benang + '" stroke-width="8"/>';
    /* id unik: pratinjau dan lembar cetak ada bersamaan, sedangkan id ganda merujuk ke yang tersembunyi saat dicetak */
    var klip = 'ser-klip-' + (++nomor);
    s += '<clipPath id="' + klip + '"><circle cx="380" cy="600" r="246"/></clipPath><g clip-path="url(#' + klip + ')">' + soki(380, 860, 0.95, { ekspresi: 'bangga', lenganKanan: 'lambai', mulut: 0.3 }) + '</g>';
    for (var i = 0; i < 3; i++) s += Seni.ikonG('bintang', 300 + i * 80, 920, 70, bintang > i * 6 ? C.kuning : '#D8CCB8');
    s += teks(380, 1010, U.fmt(T.bintang, { n: bintang }), { f: JUDUL, uk: 38 });
    /* isi */
    s += teks(1180, 330, T.diberikan, { uk: 38, b: 400, warna: '#6B4A33' });
    s += '<path d="M760 450H1600" stroke="' + C.benang + '" stroke-width="4" stroke-dasharray="3 12" stroke-linecap="round"/>';
    s += teks(1180, 530, T.karena, { uk: 34 }) + teks(1180, 576, T.karena2, { uk: 34 });
    var kuasai = Laporan.TAG.filter(function (t) { return Save.status(t) === 'dikuasai'; });
    s += teks(1180, 660, T.dikuasai, { f: JUDUL, uk: 38, warna: C.plum });
    if (!kuasai.length) s += teks(1180, 720, T.belum, { uk: 30, b: 400 });
    kuasai.forEach(function (t, j) { s += Seni.ikonG('bintang', 770, 704 + j * 46, 34, C.kuning) + teks(800, 716 + j * 46, STR.hasil.tag[t], { uk: 28, b: 400, jangkar: 'start' }); });
    s += '<path d="M760 1050H1100M1260 1050H1600" stroke="' + C.benang + '" stroke-width="4" stroke-linecap="round"/>';
    s += teks(930, 1092, T.tanggal, { uk: 30, b: 400, warna: '#6B4A33' }) + teks(1430, 1092, T.guru, { uk: 30, b: 400, warna: '#6B4A33' });
    return s + kaki(w, 1146);
  }

  var LEMBAR = {
    kartu: { gambar: kartu, ukuran: A4, judul: function () { return STR.cetak.kartu.judul; }, berkas: function () { return STR.cetak.kartu.berkas; } },
    pola: { gambar: pola, ukuran: A4, judul: function () { return STR.cetak.pola.judul; }, berkas: function () { return STR.cetak.pola.berkas; } },
    sertifikat: { gambar: sertifikat, ukuran: [A4[1], A4[0]], judul: function () { return STR.cetak.sertifikat.judul; }, berkas: function () { return STR.cetak.sertifikat.berkas; } }
  };
  function svgUtuh(L, untukGambar) {
    var u = L.ukuran;
    return Seni.svg(u[0], u[1], (untukGambar && root.HURUF_CETAK ? '<style>' + root.HURUF_CETAK + '</style>' : '') + Seni.defs() + L.gambar());
  }
  /* Cetak: lembar ditaruh di luar #stage; CSS @media print hanya menampilkan lembar itu, ukuran halaman sesuai arah */
  function cetak(L) {
    var el = document.getElementById('lembar-cetak') || document.body.appendChild(U.h('div', ''));
    el.id = 'lembar-cetak';
    /* satu halaman pas: ukuran SVG 1 mm di bawah kertas supaya pembulatan tidak membuat halaman kedua yang kosong */
    var datar = L.ukuran[0] > L.ukuran[1];
    el.innerHTML = '<style>@page{size:A4 ' + (datar ? 'landscape' : 'portrait') + ';margin:0}@media print{#lembar-cetak svg{width:' + (datar ? '296mm' : '209mm') + ';height:' + (datar ? '209mm' : '296mm') + '}}</style>' + svgUtuh(L, false);
    try { root.print(); } catch (e) { UI.toast(STR.cetak.gagal); }
  }
  /* Simpan gambar PNG lewat Blob; Promise<boolean> */
  function simpan(L) {
    var u = L.ukuran;
    return new Promise(function (ok) {
      var img = new Image(), selesai = false;
      function akhir(b) { if (!selesai) { selesai = true; ok(b); } }
      img.onload = function () {
        try {
          var c = document.createElement('canvas'); c.width = u[0]; c.height = u[1];
          c.getContext('2d').drawImage(img, 0, 0, u[0], u[1]);
          c.toBlob(function (blob) {
            if (!blob) return akhir(false);
            var a = document.createElement('a'), url = URL.createObjectURL(blob);
            a.href = url; a.download = L.berkas(); a.style.display = 'none';
            document.body.appendChild(a); a.click(); document.body.removeChild(a);
            setTimeout(function () { URL.revokeObjectURL(url); }, 2000);
            akhir(true);
          }, 'image/png');
        } catch (e) { akhir(false); }
      };
      img.onerror = function () { akhir(false); };
      setTimeout(function () { akhir(false); }, 8000);
      img.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svgUtuh(L, true));
    });
  }
  /* pratinjau di panel, dengan Cetak, Simpan gambar, Tutup */
  function buka(jenis) {
    var L = LEMBAR[jenis], T = STR.cetak, o = UI.overlay(L.judul(), 'panel-cetak panel-cetak-' + jenis);
    var lihat = U.h('div', 'pratinjau-cetak', svgUtuh(L, false).replace('<svg ', '<svg role="img" aria-label="' + esc(L.judul()) + '" '));
    o.body.appendChild(lihat);
    var baris = U.h('div', 'baris-tombol');
    var bc = Input.button(UI.ikon('cetak', 34, '#FFFFFF') + '<span class="label-tombol">' + esc(T.tombol.cetak) + '</span>', 'utama alir', function () { cetak(L); }, { id: 'cetak' });
    var bs = Input.button(UI.ikon('unduh', 34, '#FFFFFF') + '<span class="label-tombol">' + esc(T.tombol.simpan) + '</span>', 'denim alir', function () {
      simpan(L).then(function (b) { UI.toast(b ? T.tersimpan : T.gagal); });
    }, { id: 'simpan-gambar' });
    var bt = Input.button('<span class="label-tombol">' + esc(STR.tombol.tutup) + '</span>', 'kedua alir', function () { o.close(); }, { id: 'tutup' });
    [bc, bs, bt].forEach(function (b) { baris.appendChild(b); });
    o.body.appendChild(baris);
    setTimeout(function () { UI.fokus(bc); }, 30);
    return o;
  }
  root.Cetak = { buka: buka, simpan: function (j) { return simpan(LEMBAR[j]); }, svg: function (j, g) { return svgUtuh(LEMBAR[j], g); }, LEMBAR: LEMBAR };
})(window);

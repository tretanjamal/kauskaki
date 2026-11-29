/* Tirai Tutup (brief 3c, standar studio bagian 4): tirai menutup, boneka membungkuk, bintang muncul satu per satu dengan nada
   bertingkat, Kancing menghitung naik, kursi penonton bertambah, Kartu Sopan baru. Lanjut ke Poster Pentas, atau Ulangi. */
(function () {
  var st = null;
  var G = { bx: 60, by: 110, bw: 640, bh: 450, ox: 100, oy: 168, ow: 560, oh: 340, papan: 500, papanH: 56, tirai: 80 };
  function gambar(bungkuk) {
    var S = Seni, s = S.aula();
    s += '<ellipse cx="380" cy="480" rx="340" ry="140" fill="url(#sorot)"/>';
    s += S.tiraiTertutup(G) + S.bingkai(G) + S.lampuIzin(G.ox + G.ow / 2, G.by + 30, 'hijau');
    var r = bungkuk ? 14 : 0, isi = '';
    /* Comot di antara Soki dan Bimo, tetap di dalam bukaan panggung (dulu terpotong panel hasil di kanan) */
    [['wulan', 170], ['soki', 315], ['bimo', 580]].forEach(function (t) {
      var o = { x: t[1], y: 548, s: 0.6, ekspresi: 'bangga', lenganKanan: t[0] === 'soki' ? 'lambai' : 'turun' };
      isi += '<g transform="rotate(' + (t[0] === 'soki' ? 0 : r) + ' ' + t[1] + ' 520)">' + (t[0] === 'soki' ? S.sokiDari(Save.data.boneka, o) : S.tokoh(t[0], o)) + '</g>';
    });
    isi += '<g transform="rotate(' + r + ' 442 520)">' + S.comot({ x: 432, y: 560, s: 0.46, ekspresi: 'bangga', lenganKiri: 'angkat' }) + '</g>';
    s += '<svg x="0" y="0" width="1280" height="' + (G.papan + 20) + '" viewBox="0 0 1280 ' + (G.papan + 20) + '">' + isi + '</svg>';
    s += S.papanDepan(G);
    return Seni.svg(1280, 720, s);
  }
  Scenes.add('tirai', {
    enter: function (root, p) {
      st = { p: p, t: 0 };
      var lapis = U.h('div', 'lapis', gambar(false)); lapis.id = 'tr-seni'; root.appendChild(lapis);
      var panel = U.h('div', 'panel-tirai'); panel.id = 'tr-panel';
      var catatan = p.bintang >= 3 ? STR.tirai.catatan3 : p.bintang === 2 ? STR.tirai.catatan2 : STR.tirai.catatan1;
      panel.innerHTML = '<h2 data-cek="judul tirai">' + UI.esc(STR.tirai.judul) + '</h2>' +
        '<div class="bintang-hasil" id="tr-bintang" role="img" aria-label="' + UI.esc(U.fmt(STR.tirai.bintangAria, { n: p.bintang })) + '"></div>' +
        '<p class="kecil-info" data-cek="catatan tirai" style="text-align:center">' + UI.esc(catatan) + '</p>' +
        '<div class="baris-ganda"><div class="baris-hasil">' + UI.ikon('kancing', 44, '#FFC53A') + '<span data-cek="kancing tirai">' + UI.esc(U.fmt(STR.tirai.kancing, { n: 0 })) + '</span></div>' +
        '<div class="baris-hasil">' + UI.ikon('kursi', 42) + '<span data-cek="penonton tirai">' + UI.esc(U.fmt(STR.tirai.penonton, { n: Save.data.penonton })) + '</span></div></div>';
      if (p.kartu && p.kartu.length) {
        var kb = '<div class="kartu-baru"><b>' + UI.esc(STR.tirai.kartuBaru) + '</b>';
        p.kartu.forEach(function (i) { kb += '<div class="kartu-sopan" data-cek="kartu baru">' + UI.miring(STR.kartuSopan[i]) + '</div>'; });
        panel.insertAdjacentHTML('beforeend', kb + '</div>');
      }
      var baris = U.h('div', 'baris-tombol');
      var lanjut = Input.button('<span class="label-tombol">' + UI.esc(STR.tombol.lanjut) + '</span>', 'utama alir', function () { Scenes.go(p.level === 'L6' ? 'hasil' : 'poster', { dariL6: p.level === 'L6' }); }, { id: 'lanjut' });
      var ulangi = Input.button('<span class="label-tombol">' + UI.esc(STR.tombol.ulangi) + '</span>', 'kedua alir', function () { Scenes.go('pentas', { level: p.level }); }, { id: 'ulangi' });
      lanjut.style.minWidth = ulangi.style.minWidth = '200px';
      baris.appendChild(ulangi); baris.appendChild(lanjut); panel.appendChild(baris);
      root.appendChild(panel);
      Aud.musik('pentas');
      Aud.sfx('tirai');
      var wadah = document.getElementById('tr-bintang');
      for (var i = 0; i < 3; i++) wadah.insertAdjacentHTML('beforeend', '<span id="tr-b' + i + '" style="opacity:.25">' + Seni.ikon('bintang', 84, '#D8CCB8') + '</span>');
      Tween.wait(500).then(function () { Aud.sfx('tepuk', 1.6); Aud.jingle('tirai', Math.max(0, p.bintang)); if (st) document.getElementById('tr-seni').innerHTML = gambar(true); return Tween.wait(400); })
        .then(function () {
          var rantai = Promise.resolve();
          for (var k = 0; k < p.bintang; k++) (function (k2) {
            rantai = rantai.then(function () {
              var b = document.getElementById('tr-b' + k2); if (!b) return;
              b.innerHTML = Seni.ikon('bintang', 84, Seni.W.kuning); b.style.opacity = 1; Aud.sfx('star', k2 * 2);
              return Tween.run(380, function (e) { b.style.transform = 'scale(' + (0.4 + 0.6 * e) + ') rotate(' + ((1 - e) * -40) + 'deg)'; }, Ease.easeOutBack);
            });
          })(k);
          return rantai;
        }).then(function () {
          var el = document.querySelector('[data-cek="kancing tirai"]');
          if (el) return UI.hitungNaik(el, 0, p.kancing || 0, function (v) { return U.fmt(STR.tirai.kancing, { n: v }); }, 700);
        }).then(function () {
          if (p.kartu && p.kartu.length) Aud.sfx('kartu');
          if (st) { st.siap = true; UI.ledak(380, 300, 18); UI.fokus(lanjut); }
        });
    },
    exit: function () { st = null; },
    uji: { keadaan: function () { return { siap: !!(st && st.siap) }; } }
  });
})();

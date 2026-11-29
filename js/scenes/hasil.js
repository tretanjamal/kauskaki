/* Hasil Belajarku (brief bagian 2 dan 3c): Soki, Comot, dan teman membungkuk di panggung kecil; tujuh keterampilan dalam
   bahasa anak muncul satu per satu dengan nada bertingkat; tombol Catatan untuk Guru (UI.info('catatan'), dengan ekspor).
   Dibuka sesudah Tirai Tutup L6 dan dari tombol di Poster Pentas. Jalan keluar: Lanjut (Poster), Ulangi (L6, bila dari L6). */
(function () {
  var st = null;
  var G = { bx: 36, by: 150, bw: 470, bh: 360, ox: 70, oy: 200, ow: 402, oh: 270, papan: 470, papanH: 50, tirai: 64 };
  var IKON_STATUS = { dikuasai: ['bintang', '#FFC53A'], berkembang: ['bintang', '#F28C28'], latihan: ['putar', '#9A5210'], belum: ['bintang', '#D8CCB8'] };
  function gambar(bungkuk) {
    var S = Seni, s = S.aula(), hp = Stage.hp;
    if (!hp) {
      s += '<ellipse cx="270" cy="440" rx="260" ry="110" fill="url(#sorot)"/>';
      s += S.tiraiTertutup(G) + S.bingkai(G) + S.lampuIzin(G.ox + G.ow / 2, G.by + 28, 'hijau');
      var r = bungkuk ? 14 : 0, isi = '';
      [['nia', 130], ['soki', 262], ['bimo', 410]].forEach(function (t) {
        var o = { x: t[1], y: 512, s: 0.46, ekspresi: 'bangga', lenganKanan: t[0] === 'soki' ? 'lambai' : 'turun' };
        isi += '<g transform="rotate(' + (t[0] === 'soki' ? 0 : r) + ' ' + t[1] + ' 490)">' + (t[0] === 'soki' ? S.sokiDari(Save.data.boneka, o) : S.tokoh(t[0], o)) + '</g>';
      });
      isi += '<g transform="rotate(' + r + ' 340 490)">' + S.comot({ x: 336, y: 524, s: 0.38, ekspresi: 'bangga', lenganKiri: 'angkat' }) + '</g>';
      s += '<svg x="0" y="0" width="1280" height="' + (G.papan + 16) + '" viewBox="0 0 1280 ' + (G.papan + 16) + '">' + isi + '</svg>';
      s += S.papanDepan(G);
    }
    return Seni.svg(1280, 720, s);
  }
  function baris(tag) {
    var s = Save.status(tag), ik = IKON_STATUS[s];
    var b = U.h('div', 'baris-belajar status-' + s);
    b.innerHTML = '<span class="ikon-belajar">' + Seni.ikon(ik[0], Stage.hp ? 46 : 40, ik[1]) + '</span>' +
      '<span class="kalimat-belajar" data-cek="hasil ' + tag + '">' + UI.esc(STR.hasil.tag[tag]) + '</span>' +
      '<i class="status-chip status-' + s + '">' + UI.esc(STR.hasil.status[s]) + '</i>';
    b.setAttribute('role', 'listitem');
    return b;
  }
  Scenes.add('hasil', {
    enter: function (root, p) {
      st = { p: p || {}, siap: false };
      var lapis = U.h('div', 'lapis', gambar(false)); lapis.id = 'hs-seni'; root.appendChild(lapis);
      var panel = U.h('div', 'panel-hasil'); panel.id = 'hs-panel';
      panel.innerHTML = '<div class="pita-kepala">' + UI.esc(STR.hasil.judul) + '</div>' +
        '<p class="sub-hasil" data-cek="sub hasil">' + UI.esc(Save.data.level.L1 ? STR.hasil.sub : STR.hasil.kosong) + '</p>';
      var daftar = U.h('div', 'daftar-belajar'); daftar.setAttribute('role', 'list');
      var rows = Laporan.TAG.map(function (t) { var b = baris(t); b.style.opacity = 0; daftar.appendChild(b); return b; });
      panel.appendChild(daftar);
      var bawah = U.h('div', 'baris-tombol');
      var guru = Input.button(UI.ikon('info', 34, '#FFFFFF') + '<span class="label-tombol">' + UI.esc(STR.hasil.guru) + '</span>', 'denim alir', function () { UI.info('catatan'); }, { id: 'catatan-guru' });
      var lanjut = Input.button('<span class="label-tombol">' + UI.esc(STR.tombol.lanjut) + '</span>', 'utama alir', function () { Scenes.go('poster'); }, { id: 'lanjut' });
      bawah.appendChild(guru);
      if (st.p.dariL6) bawah.appendChild(Input.button('<span class="label-tombol">' + UI.esc(STR.tombol.ulangi) + '</span>', 'kedua alir', function () { Scenes.go('pentas', { level: 'L6' }); }, { id: 'ulangi' }));
      /* Sertifikat Dalang Muda: di HP di baris tombol, di layar lebar di bawah panggung kecil */
      var ser = Input.button(UI.ikon('piala', 36) + '<span class="label-tombol">' + UI.esc(STR.cetak.tombol.sertifikat) + '</span>', 'kuning alir', function () { Cetak.buka('sertifikat'); }, { id: 'sertifikat' });
      if (Stage.hp) bawah.appendChild(ser); else { ser.id = 'hs-sertifikat'; root.appendChild(ser); }
      bawah.appendChild(lanjut);
      panel.appendChild(bawah);
      root.appendChild(panel);
      Aud.musik('pentas');
      if (st.p.dariL6) Aud.jingle('final', 3);
      var s0 = st;
      /* baris muncul satu per satu; keterampilan yang dikuasai berbunyi dengan nada makin tinggi */
      var rantai = Tween.wait(350), naik = 0;
      rows.forEach(function (b, i) {
        rantai = rantai.then(function () {
          if (st !== s0) return;
          if (b.classList.contains('status-dikuasai')) Aud.sfx('star', naik++);
          if (UI.kurangi) { b.style.opacity = 1; return; }
          return Tween.run(260, function (e) { b.style.opacity = Math.min(1, e * 1.6); b.style.transform = 'translateX(' + Math.round((1 - e) * 40) + 'px)'; }, Ease.easeOutBack);
        });
      });
      rantai.then(function () {
        if (st !== s0) return;
        document.getElementById('hs-seni').innerHTML = gambar(true);
        if (naik) { Aud.sfx('tepuk', 1.2); if (!Stage.hp) UI.ledak(270, 300, 16); }
        st.siap = true; UI.fokus(lanjut);
      });
    },
    exit: function () { st = null; },
    tata: function () { var l = document.getElementById('hs-seni'); if (l && st) l.innerHTML = gambar(st.siap); },
    uji: { keadaan: function () { return { siap: !!(st && st.siap) }; } }
  });
})();

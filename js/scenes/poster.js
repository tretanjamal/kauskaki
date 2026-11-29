/* Poster Pentas (brief 3c): poster buatan tangan di dinding aula berisi 6 karcis adegan dengan cap bintang.
   Tombol bawah: Hasil Belajarku, Buku Naskah, Menu Utama. Ajakan Mikrofon Boneka muncul sekali sesudah L1. */
(function () {
  var st = null;
  function bintang(n) {
    var s = '';
    for (var i = 0; i < 3; i++) s += Seni.ikon('bintang', 30, i < n ? Seni.W.kuning : '#D8CCB8');
    return s;
  }
  Scenes.add('poster', {
    enter: function (root) {
      st = {};
      var hp = Stage.hp, s = Seni.aula();
      s += Seni.kotakFlanel(hp ? 60 : 110, hp ? 96 : 104, hp ? 1160 : 1060, hp ? 520 : 498, 26, Seni.W.krem, { warnaJahit: 'rgba(58,35,22,.35)' });
      s += '<circle cx="' + (hp ? 90 : 140) + '" cy="' + (hp ? 126 : 134) + '" r="9" fill="' + Seni.W.jingga + '" stroke="' + Seni.W.benang + '" stroke-width="3"/><circle cx="' + (hp ? 1190 : 1140) + '" cy="' + (hp ? 126 : 134) + '" r="9" fill="' + Seni.W.jingga + '" stroke="' + Seni.W.benang + '" stroke-width="3"/>';
      /* Soki mengintip di kiri bawah, di bawah tiket dan di kiri tombol (tidak menutupi tiket 6) */
      s += '<g transform="translate(' + (hp ? 150 : 210) + ' ' + (hp ? 712 : 700) + ')">' + Seni.sokiDari(Save.data.boneka, { s: hp ? 0.4 : 0.45, ekspresi: 'senang', lenganKanan: 'lambai' }) + '</g>';
      root.appendChild(U.h('div', 'lapis', Seni.svg(1280, 720, s)));
      var judul = U.h('div', 'pita-kepala', UI.esc(STR.poster.judul)); judul.id = 'ps-judul'; root.appendChild(judul);
      var L = LEVEL, berikut = null;
      L.forEach(function (lv, i) {
        var segera = !!lv.segera, rek = Save.data.level[lv.id], buka = !segera && (i === 0 || Save.selesai(L[i - 1].id));
        if (buka && !berikut && !(rek && rek.selesai)) berikut = lv.id;
        var t = U.h('button', 'tiket' + (buka ? '' : ' terkunci') + (berikut === lv.id ? ' berikut' : ''));
        t.type = 'button'; t.dataset.id = 'tiket-' + lv.id;
        var kol = i % 3, bar = Math.floor(i / 3);
        t.style.left = ((hp ? 92 : 150) + kol * (hp ? 372 : 340)) + 'px'; t.style.top = ((hp ? 150 : 166) + bar * (hp ? 178 : 168)) + 'px';
        if (hp) { t.style.width = '356px'; t.style.height = '160px'; }
        /* L7 Panggung Bebas: karcis lebar di baris bawah */
        if (lv.bebas) { t.classList.add('bebas'); t.style.left = (hp ? 92 : 150) + 'px'; t.style.top = (hp ? 508 : 504) + 'px'; t.style.width = (hp ? 1100 : 1000) + 'px'; t.style.height = (hp ? 100 : 86) + 'px'; }
        var status = segera ? UI.ikon('gembok', 24, '#6B4A33') + UI.esc(STR.poster.segera) : !buka ? UI.ikon('gembok', 24, '#6B4A33') + UI.esc(STR.poster.terkunci) : rek && rek.selesai ? '' : UI.esc(STR.poster.belum);
        if (lv.bebas && buka) status = UI.esc(STR.poster.bebas);
        t.innerHTML = '<span class="badan-tiket"><span class="nomor">' + (i + 1) + '</span><span class="isi-tiket"><span class="nama-tiket" data-cek="tiket ' + (i + 1) + '">' + UI.esc(STR.poster.level[i]) + '</span>' +
          '<span class="bintang-tiket">' + bintang(rek ? rek.bintang : 0) + '</span><span class="status-tiket" data-cek="status tiket ' + (i + 1) + '">' + status + '</span></span></span>';
        t.setAttribute('aria-label', (i + 1) + '. ' + STR.poster.level[i] + (buka ? '' : ', ' + (segera ? STR.poster.segera : STR.poster.terkunci)));
        t.addEventListener('click', function () {
          if (!buka) { Aud.sfx('gembok'); UI.toast(segera ? STR.poster.segera : STR.poster.terkunci); UI.goyang(t); return; }
          Aud.sfx('click'); Scenes.go('pentas', { level: lv.id });
        });
        root.appendChild(t);
      });
      var chipP = U.h('div', 'chip', UI.ikon('kursi', 38, '#FFF4DF') + '<span>' + Save.data.penonton + '</span>'); chipP.id = 'ps-penonton'; chipP.setAttribute('aria-label', STR.ikon.penonton); root.appendChild(chipP);
      var chipK = U.h('div', 'chip', UI.ikon('kancing', 40, '#FFC53A') + '<span>' + Save.data.kancing + '</span>'); chipK.id = 'ps-kancing'; chipK.setAttribute('aria-label', STR.ikon.kancing); root.appendChild(chipK);
      var buku = Input.button(UI.ikon('buku', 40) + '<span class="label-tombol">' + UI.esc(STR.tombol.buku) + '</span>', 'kedua', function () { UI.buku(); }, { id: 'buku' });
      buku.id = 'ps-buku'; root.appendChild(buku);
      var hasil = Input.button(UI.ikon('piala', 38) + '<span class="label-tombol">' + UI.esc(STR.hasil.judul) + '</span>', 'kuning', function () { Scenes.go('hasil', {}); }, { id: 'hasil' });
      hasil.id = 'ps-hasil'; root.appendChild(hasil);
      var judulB = Input.button('<span class="label-tombol">' + UI.esc(STR.tombol.keJudul) + '</span>', 'kedua', function () { Scenes.go('judul'); }, { id: 'ke-judul' });
      judulB.id = 'ps-judul-b'; root.appendChild(judulB);
      Aud.musik('judul');
      setTimeout(function () { UI.fokus(document.querySelector('.tiket.berikut') || document.querySelector('.tiket')); }, 60);
      if (Save.selesai('L1') && !Save.data.ajakanMik && Mik.didukung() && !Save.data.settings.mik) /* Tween.wait ikut dibersihkan saat pindah layar, jadi ajakan tidak bocor ke layar pentas bila tiket cepat diketuk */
        Tween.wait(500).then(function () { if (st && Scenes.name === 'poster' && !Scenes.busy) UI.ajakanMik(); });
    },
    exit: function () { st = null; },
    uji: { keadaan: function () { return { siap: true }; } }
  });
})();

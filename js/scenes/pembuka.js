/* Video pembuka "Tirai Dibuka" (brief bagian 3 hook dan TAMBAHAN 1; docs/ASET-PROMPT.md bagian E): diputar sekali sesudah
   Buat Bonekamu, sebelum hook L1. Kak Ayu menarasikan gambar video (STR.pembuka) dengan takarir; kalimat terakhir diucapkan di
   atas bingkai akhir yang diam, lalu layar pindah ke hook. Tombol Lewati selalu ada. Video gagal dimuat: langsung ke hook. */
(function () {
  var st = null;
  function $(id) { return document.getElementById(id); }
  function hidup(s) { return st === s; }
  /* tunggu sampai detik video tertentu (atau video selesai) */
  function tungguDetik(s, t) {
    return new Promise(function (ok) {
      (function cek() { if (!hidup(s)) return; if (s.v.ended || s.v.currentTime >= t) ok(); else setTimeout(cek, 80); })();
    });
  }
  function tungguTampak(s) {
    return new Promise(function (ok) { (function cek() { if (!hidup(s)) return; if (!document.hidden && !Stage.portrait) ok(); else setTimeout(cek, 200); })(); });
  }
  /* satu kalimat narasi: takarir tampil, suara Kak Ayu (bila ada) dan suara video diturunkan selama kalimat diucapkan */
  function ucap(s, teks) {
    $('vp-takarir-teks').textContent = teks;
    $('vp-takarir').classList.add('tampil');
    s.v.volume = 0.35;
    var p = UI.bisaSuara(teks, null, 'id-ID') && !Aud.muted ? Voice.say(teks, { lang: 'id-ID' })
      : new Promise(function (ok) { setTimeout(ok, teks.split(/\s+/).length * (U.TEST ? 20 : 380) + 400); });
    return p.then(function () { if (hidup(s)) s.v.volume = 0.9; });
  }
  async function narasi(s) {
    var D = STR.pembuka;
    for (var i = 0; i < D.length; i++) {
      await tungguDetik(s, D[i].mulai);
      await tungguTampak(s);
      if (!hidup(s)) return;
      await ucap(s, D[i].teks);
    }
    await tungguDetik(s, 99);
    await tungguTampak(s);
    if (!hidup(s)) return;
    setTimeout(function () { if (hidup(s)) selesai(s, true); }, 500);
  }
  function selesai(s, utuh) {
    if (!hidup(s) || s.pergi) return;
    s.pergi = true;
    try { s.v.pause(); } catch (e) { }
    /* video utuh: Comot sudah menerobos pintu di video, jadi hook tidak mengulang lelucon itu */
    Scenes.go('pentas', { level: 'L1', sesudahVideo: !!utuh });
  }
  Scenes.add('pembuka', {
    enter: function (root) {
      var s = st = { pergi: false, main: false };
      Save.data.pembuka = true; Save.save();
      Aud.musik(null);
      var v = s.v = U.h('video', 'vp-video');
      v.id = 'vp-video'; v.preload = 'auto'; v.playsInline = true; v.setAttribute('playsinline', ''); v.setAttribute('aria-hidden', 'true');
      v.muted = Aud.muted || (!Aud.bus.musik && !Aud.bus.sfx);
      v.volume = 0.9;
      v.src = 'assets/video/pembuka.mp4';
      root.appendChild(v);
      var tk = U.h('div', 'vp-takarir', '<span class="avatar">' + Seni.kakAyuKepala(Stage.hp ? 64 : 54) + '</span><span class="teks" id="vp-takarir-teks" data-cek="takarir pembuka"></span>');
      tk.id = 'vp-takarir'; tk.setAttribute('aria-live', 'polite'); root.appendChild(tk);
      var lewati = Input.button('<span class="label-tombol">' + UI.esc(STR.tombol.lewati) + '</span>' + UI.ikon('kanan', 30), 'kedua', function () { Voice.stop(); selesai(s, false); }, { id: 'lewati' });
      lewati.id = 'vp-lewati'; root.appendChild(lewati);
      v.addEventListener('error', function () { selesai(s, false); });
      /* tab tersembunyi atau ajakan memutar perangkat (layar tegak): video berhenti, lalu lanjut */
      s.lihat = function () { if (!hidup(s) || !s.main) return; if (document.hidden || Stage.portrait) v.pause(); else if (!v.ended) v.play().catch(function () { }); };
      document.addEventListener('visibilitychange', s.lihat);
      Stage.onFit(s.lihat);
      /* gerakan diizinkan dari ketukan Siap Pentas; bila suara ditolak peramban, video diputar tanpa suara */
      function mulai() { s.main = true; narasi(s); }
      v.play().then(mulai).catch(function () {
        if (!hidup(s)) return;
        v.muted = true;
        v.play().then(mulai).catch(function () { selesai(s, false); });
      });
      /* video tidak pernah mulai (mis. perangkat tanpa dekoder): jangan menahan murid */
      setTimeout(function () { if (hidup(s) && !s.main) selesai(s, false); }, 5000);
      setTimeout(function () { UI.fokus(lewati); }, 60);
    },
    exit: function () {
      if (st) {
        document.removeEventListener('visibilitychange', st.lihat);
        var i = Stage.fits.indexOf(st.lihat); if (i >= 0) Stage.fits.splice(i, 1);
        try { st.v.pause(); st.v.removeAttribute('src'); st.v.load(); } catch (e) { }
      }
      st = null;
    },
    uji: { keadaan: function () { return { siap: !!st, main: !!(st && st.main) }; } }
  });
})();

/* Boot: simpanan, layar muat (huruf dan daftar suara perangkat), lalu layar judul. Pola Ding Dong Delivery (231).
   Kait uji window.__test hanya aktif dengan ?test=1 dan tidak terlihat oleh murid (standar studio bagian 2). */
(function () {
  Save.load();
  /* gradasi, pola serat flanel SVG, dan --serat untuk CSS dipasang sekali sebelum layar pertama */
  Seni.pasangDefs();
  /* ?foto=1 (hanya bersama ?test=1): gerak CSS dimatikan supaya tangkapan layar stabil */
  if (U.TEST && /[?&]foto=1/.test(location.search)) document.body.classList.add('foto');
  bootStage();
  UI.applySettings();
  document.title = STR.judul.lengkap;
  document.getElementById('rotate-text').textContent = STR.putar;
  /* tata letak hp berubah saat ukuran layar berubah: layar yang aktif menata ulang dirinya */
  Stage.onFit(function () { if (Scenes.cur && Scenes.cur.tata) Scenes.cur.tata(); });
  Muat.buka();

  function suaraSiap() {
    return new Promise(function (ok) {
      var ss = window.speechSynthesis;
      if (!ss || (ss.getVoices() || []).length) { ok(); return; }
      ss.addEventListener('voiceschanged', function () { ok(); });
      setTimeout(ok, 1200);
    });
  }
  /* gambar berkas terdaftar dimuat lebih dulu supaya latar tidak berkedip saat layar pertama muncul */
  function pramuat() {
    var G = (window.ASET && ASET.gambar) || {}, tugas = [];
    Object.keys(G).forEach(function (k) {
      var src = typeof G[k] === 'string' ? G[k] : G[k].src;
      tugas.push(new Promise(function (ok) { var i = new Image(); i.onload = i.onerror = function () { ok(); }; i.src = src; }));
    });
    return Promise.all(tugas);
  }
  var huruf = ["700 40px DynaPuff", "600 30px DynaPuff", '400 24px Andika', '700 24px Andika'].map(function (f) { return document.fonts.load(f).catch(function () { }); });
  Promise.all(huruf).then(function () {
    Muat.atur(0.4);
    return pramuat();
  }).then(function () {
    Muat.atur(0.8);
    return suaraSiap();
  }).then(function () {
    Muat.atur(1);
    return Muat.tunggu();
  }).then(function () {
    Muat.tutup();
    Scenes.go('judul');
  }).catch(function (e) {
    /* pemuatan gagal di tengah jalan: gim tetap dibuka dengan seni SVG */
    console.error(e);
    try { Muat.tutup(); } catch (x) { }
    Scenes.go('judul');
  });

  /* lama bermain (untuk Catatan untuk Guru), tidak dihitung saat tab tersembunyi atau di layar judul */
  setInterval(function () {
    if (Loop.paused || Stage.portrait || !Scenes.name || Scenes.name === 'judul') return;
    Save.data.detik++;
    if (Save.data.detik % 15 === 0) Save.save();
  }, 1000);

  if (U.TEST) {
    window.__test = {
      scene: function () { return Scenes.name; },
      keadaan: function () {
        var c = Scenes.cur, k = c && c.uji ? c.uji.keadaan() : {}, o = { scene: Scenes.name, busy: Scenes.busy, overlay: !!document.querySelector('.overlay') }, n;
        for (n in k) o[n] = k[n];
        o.siap = !!k.siap && !Scenes.busy;
        return o;
      },
      benar: function () { return Scenes.cur && Scenes.cur.uji && Scenes.cur.uji.benar ? Scenes.cur.uji.benar() : []; },
      salah: function () { return Scenes.cur && Scenes.cur.uji && Scenes.cur.uji.salah ? Scenes.cur.uji.salah() : []; },
      ke: function (nama, p) { Scenes.go(nama, p || {}); },
      lompatLevel: function (n) { Scenes.go('pentas', { level: 'L' + (n || 1) }); },
      /* bukaan mulut tiruan tanpa mikrofon (brief 12b: __test.mik(0.8)) */
      mik: function (v) { Mik.tiruan = +v || 0; },
      bonekaJadi: function () { Save.data.boneka.dibuat = true; Save.save(); },
      lewatiHook: function () { Save.data.hook = true; Save.save(); },
      tandaiSelesai: function (ids, bintang) { ids.forEach(function (id) { Save.catatLevel(id, { selesai: true, bintang: bintang || 3 }); }); Save.data.boneka.dibuat = true; Save.data.hook = true; Save.save(); },
      aturSantai: function (b) { Save.data.settings.santai = !!b; Save.save(); },
      aturTingkat: function (t) { for (var k in t) Save.data.tingkat[k] = t[k]; Save.save(); },
      hapus: function () { Save.newStudent(); },
      simpanan: function () { return JSON.parse(JSON.stringify(Save.data)); },
      ucapan: function () { return Voice.log.slice(); },
      luap: function () { return UI.cekLuap(); },
      huruf: function () { return UI.hurufKecil(); },
      sentuh: function () { return UI.targetKecil(); }
    };
  }
})();

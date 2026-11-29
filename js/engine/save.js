/* Save: progres di localStorage (try/catch); tetap jalan bila penyimpanan diblokir.
   Disalin dari Ding Dong Delivery (231; asal Kafe Cilik 483): data dibersihkan saat dimuat supaya simpanan lama atau rusak tidak membuat gim macet.
   Disesuaikan untuk Teater Kaus Kaki: boneka buatan murid, level, Kancing, Penonton, Kartu Sopan, tingkat adaptif per tag (brief 6c),
   dan tag keterampilan brief bagian 2. Nama boneka hanya tersimpan di perangkat, tidak tampil di Catatan untuk Guru. Tidak pernah ada audio. */
(function (root) {
  var KEY = 'teaterKausKaki.save.v1';
  var memory = null;
  var SETEL = { senyap: false, musik: true, efek: true, suara: true, bacakan: true, santai: false, kurangi: false, arti: true, mik: false };
  var WARNA = ['toska', 'kuning', 'jingga', 'merahJambu', 'ungu', 'biru', 'hijau', 'abu'], MOTIF = ['polos', 'garis', 'bintik'],
    MATA = ['beda', 'bulat', 'hati'], RAMBUT = ['jambul', 'kuncir', 'keriting', 'poni'];
  /* Lemari Kostum (brief 6b L): [id, harga Kancing, bagian]. Satu aksesori per bagian. Jumlah harga 480, sedikit di bawah
     Kancing sepanjang gim (sekitar 500 + Ekstra Sopan), jadi semua bisa dibuka tanpa harus mengulang. */
  var AKSESORI = [['topiPet', 15, 'kepala'], ['pita', 15, 'kepala'], ['bunga', 20, 'kepala'], ['kacamata', 25, 'mata'], ['dasiKupu', 30, 'leher'],
    ['ikatKepala', 35, 'kepala'], ['syal', 40, 'leher'], ['headset', 45, 'kepala'], ['topiPesta', 50, 'kepala'], ['topiKoki', 55, 'kepala'],
    ['topiLebar', 60, 'kepala'], ['mahkota', 90, 'kepala']];
  function adaAksesori(id) { return AKSESORI.some(function (x) { return x[0] === id; }); }
  var TAG = ['pola', 'aksi', 'situasi', 'sopan', 'paham-jawaban', 'menjawab'];
  /* ambang "Dikuasai" per tag (brief bagian 2): [rasio benar coba pertama, minimal kesempatan] */
  var AMBANG = { pola: [0.8, 12], aksi: [0.8, 12], situasi: [0.8, 10], sopan: [0.8, 10], 'paham-jawaban': [0.8, 12], menjawab: [0.8, 6] };
  function fresh() {
    var s = {}, k, t = {};
    for (k in SETEL) s[k] = SETEL[k];
    TAG.forEach(function (n) { t[n] = 1; });
    return {
      settings: s,
      boneka: { nama: '', warna: 'toska', motif: 'polos', mata: 'beda', rambut: 'jambul', aksesori: [], dibuat: false },
      lemari: [],           // aksesori Lemari Kostum yang sudah dibuka dengan Kancing
      hook: false,          // hook L1 (dipandu tangan penunjuk) sudah dimainkan
      ajakanMik: false,     // kartu ajakan Mikrofon Boneka sudah ditampilkan
      pembuka: false,       // video pembuka sudah diputar
      tipBuku: false,       // Kak Ayu sudah memperkenalkan tombol Buku Naskah
      kancing: 0, penonton: 6,
      level: {},            // id -> { selesai, bintang, petunjuk3, detik, main, santai }
      tingkat: t,           // tingkat penopang 1-4 per tag
      kartuSopan: [],       // indeks STR.kartuSopan yang terbuka
      keterampilan: {},     // tag -> { kesempatan, benarAwal, salah, ulang, ulangBenar }
      miskonsepsi: {},      // kode -> jumlah
      ucap: { tombol: 0, mik: 0 },   // kalimat yang diucapkan lewat Tombol Mulut atau mikrofon (tanpa audio)
      ekstraSopan: 0, detik: 0,
      album: []             // Album Pentas: foto L4 dan adegan Adeganku sebagai data teks (tanpa gambar dan audio), paling banyak 20
    };
  }
  function isObj(o) { return !!o && typeof o === 'object' && !Array.isArray(o); }
  function angka(v) { return typeof v === 'number' && isFinite(v) && v >= 0; }
  function bersihNama(v) { return String(v || '').replace(/[\u0000-\u001f<>]/g, '').replace(/\s+/g, ' ').trim().slice(0, 12); }
  function clean(d) {
    var f = fresh(), k;
    if (!isObj(d)) return f;
    if (!isObj(d.settings)) d.settings = f.settings;
    for (k in f.settings) if (typeof d.settings[k] !== 'boolean') d.settings[k] = f.settings[k];
    for (k in d.settings) if (!(k in f.settings)) delete d.settings[k];
    ['hook', 'ajakanMik', 'pembuka', 'tipBuku'].forEach(function (n) { if (typeof d[n] !== 'boolean') d[n] = false; });
    ['kancing', 'penonton', 'ekstraSopan', 'detik'].forEach(function (n) { if (!angka(d[n])) d[n] = f[n]; d[n] = Math.round(d[n]); });
    d.penonton = Math.max(6, Math.min(60, d.penonton));
    if (!isObj(d.boneka)) d.boneka = f.boneka;
    var b = d.boneka;
    b.nama = bersihNama(b.nama);
    if (WARNA.indexOf(b.warna) < 0) b.warna = f.boneka.warna;
    if (MOTIF.indexOf(b.motif) < 0) b.motif = f.boneka.motif;
    if (MATA.indexOf(b.mata) < 0) b.mata = f.boneka.mata;
    if (RAMBUT.indexOf(b.rambut) < 0) b.rambut = f.boneka.rambut;
    if (!Array.isArray(d.lemari)) d.lemari = [];
    d.lemari = d.lemari.filter(function (x, i, l) { return adaAksesori(x) && l.indexOf(x) === i; });
    b.aksesori = Array.isArray(b.aksesori) ? b.aksesori.filter(function (x, i, l) { return d.lemari.indexOf(x) >= 0 && l.indexOf(x) === i; }) : [];
    if (typeof b.dibuat !== 'boolean') b.dibuat = false;
    if (!isObj(d.tingkat)) d.tingkat = f.tingkat;
    TAG.forEach(function (n) { var v = d.tingkat[n]; d.tingkat[n] = angka(v) && v >= 1 && v <= 4 ? Math.round(v) : 1; });
    Object.keys(d.tingkat).forEach(function (n) { if (TAG.indexOf(n) < 0) delete d.tingkat[n]; });
    if (!Array.isArray(d.kartuSopan)) d.kartuSopan = [];
    d.kartuSopan = d.kartuSopan.filter(function (i, j, a) { return angka(i) && i < 12 && a.indexOf(i) === j; });
    if (!isObj(d.ucap)) d.ucap = { tombol: 0, mik: 0 };
    ['tombol', 'mik'].forEach(function (n) { if (!angka(d.ucap[n])) d.ucap[n] = 0; });
    ['level', 'keterampilan', 'miskonsepsi'].forEach(function (n) { if (!isObj(d[n])) d[n] = {}; });
    Object.keys(d.level).forEach(function (n) {
      var v = d.level[n];
      if (!isObj(v) || !angka(v.bintang) || typeof v.selesai !== 'boolean') { delete d.level[n]; return; }
      v.bintang = Math.min(3, Math.round(v.bintang));
      ['petunjuk3', 'detik', 'main'].forEach(function (k2) { v[k2] = angka(v[k2]) ? Math.round(v[k2]) : 0; });
      v.santai = v.santai === true;
    });
    Object.keys(d.keterampilan).forEach(function (t) {
      var v = d.keterampilan[t];
      if (!isObj(v) || !angka(v.kesempatan) || !angka(v.benarAwal) || !angka(v.salah)) { delete d.keterampilan[t]; return; }
      if (!angka(v.ulang)) v.ulang = 0;
      if (!angka(v.ulangBenar)) v.ulangBenar = 0;
    });
    Object.keys(d.miskonsepsi).forEach(function (t) { if (!angka(d.miskonsepsi[t])) delete d.miskonsepsi[t]; });
    if (!Array.isArray(d.album)) d.album = [];
    d.album = d.album.filter(isObj).slice(-20).map(function (x) {
      var o = {}; Object.keys(x).forEach(function (k) { if (typeof x[k] === 'string') o[k] = x[k].replace(/[<>]/g, '').slice(0, 40); }); return o;
    });
    return d;
  }
  function slot(tag) { return Save.data.keterampilan[tag] || (Save.data.keterampilan[tag] = { kesempatan: 0, benarAwal: 0, salah: 0, ulang: 0, ulangBenar: 0 }); }

  var Save = {
    data: fresh(),
    WARNA: WARNA, MOTIF: MOTIF, MATA: MATA, RAMBUT: RAMBUT, TAG: TAG, AMBANG: AMBANG, AKSESORI: AKSESORI,
    load: function () {
      try {
        var raw = root.localStorage.getItem(KEY);
        if (raw) Save.data = clean(JSON.parse(raw));
      } catch (e) { Save.data = memory || fresh(); }
    },
    save: function () {
      memory = Save.data;
      try { root.localStorage.setItem(KEY, JSON.stringify(Save.data)); } catch (e) { /* diblokir: abaikan */ }
    },
    clean: clean, bersihNama: bersihNama,
    /* satu kesempatan keterampilan selesai; langsung = benar pada coba pertama */
    catat: function (tag, langsung) { var s = slot(tag); s.kesempatan++; if (langsung) s.benarAwal++; },
    catatSalah: function (tag) { slot(tag).salah++; },
    catatUlang: function (tag, benar) { var s = slot(tag); s.ulang++; if (benar) s.ulangBenar++; },
    catatMis: function (kode) { if (kode) Save.data.miskonsepsi[kode] = (Save.data.miskonsepsi[kode] || 0) + 1; },
    /* status untuk Hasil Belajarku dan Catatan untuk Guru */
    status: function (tag) {
      if (tag === 'ucap') { var u = Save.data.ucap.tombol + Save.data.ucap.mik; return u >= 25 ? 'dikuasai' : u ? 'berkembang' : 'belum'; }
      var s = Save.data.keterampilan[tag], a = AMBANG[tag] || [0.8, 5];
      if (!s || !s.kesempatan) return 'belum';
      var r = s.benarAwal / s.kesempatan;
      if (r >= a[0] && s.kesempatan >= a[1]) return 'dikuasai';
      return r >= 0.5 || s.kesempatan < 2 ? 'berkembang' : 'latihan';
    },
    selesai: function (id) { var l = Save.data.level[id]; return !!(l && l.selesai); },
    catatLevel: function (id, isi) {
      var lama = Save.data.level[id] || { selesai: false, bintang: 0, petunjuk3: 0, detik: 0, main: 0 };
      Save.data.level[id] = {
        selesai: lama.selesai || !!isi.selesai, bintang: Math.max(lama.bintang, isi.bintang || 0),
        petunjuk3: isi.petunjuk3 || 0, detik: isi.detik || 0, main: (lama.main || 0) + 1, santai: !!isi.santai
      };
      Save.save();
    },
    /* tingkat penopang (brief 6c); Mode Santai paling tinggi 2 */
    tingkat: function (tag) { var t = Save.data.tingkat[tag] || 1; return Save.data.settings.santai ? Math.min(2, t) : t; },
    tambahAlbum: function (item) { Save.data.album.push(item); if (Save.data.album.length > 20) Save.data.album.shift(); Save.save(); },
    bukaKartu: function (i) { if (Save.data.kartuSopan.indexOf(i) < 0) { Save.data.kartuSopan.push(i); return true; } return false; },
    /* Murid baru di perangkat yang sama: progres dan boneka dihapus, pengaturan tetap */
    newStudent: function () { var s = Save.data.settings; Save.data = fresh(); Save.data.settings = s; Save.save(); }
  };
  root.Save = Save;
  if (typeof module !== 'undefined') module.exports = Save;
})(typeof window !== 'undefined' ? window : globalThis);

/* Izin: pemeriksa kalimat meminta izin dan penafsir jawaban (brief bagian 5a, 6b C, 7, 8).
   Tata bahasa yang diterima: [Excuse me,] (May|Can) I [please] AKSI [please]?  tepat satu "please" bila ada.
   Kalimat yang salah tata bahasanya tidak pernah diucapkan suara contoh (brief keputusan 7); kalimat benar tetapi aksinya
   tidak cocok diucapkan, lalu lawan bicara bereaksi wajar. Berkas ini dipakai gim dan uji Node (test/logic/izin.js). */
(function (root) {
  var MODAL = ['may', 'can'];
  function kata(teks) { return String(teks).toLowerCase().replace(/[^a-z' ]+/g, ' ').trim().split(/\s+/).filter(Boolean); }

  /* kartu: daftar teks kartu sesuai urutan di Papan Flanel.
     sasaran: { aksi: ['go to the toilet'], aksiLain: [...] (aksi lain yang sah tata bahasanya), dewasa: true/false }
     Hasil: { ok, kode, aksi, modal, please, excuse, pesan } dengan kode:
       'kosong', 'perintah', 'pleaseGanda', 'pleaseLetak', 'excuseTengah', 'urutan', 'tanpaI', 'tanpaModal', 'belumLengkap', 'bentuk', 'lend', 'aksi' */
  function periksa(kartu, sasaran) {
    sasaran = sasaran || {};
    var w = kata(kartu.join(' ')), h = { ok: false, kode: '', aksi: '', modal: '', please: false, excuse: false };
    if (!w.length) { h.kode = 'kosong'; return h; }
    var teks = w.join(' ');
    if (/^(give me|i want)\b/.test(teks)) { h.kode = 'perintah'; return h; }
    var jPlease = w.filter(function (x) { return x === 'please'; }).length;
    if (jPlease > 1) { h.kode = 'pleaseGanda'; return h; }
    var iEx = teks.indexOf('excuse me');
    if (iEx > 0) { h.kode = 'excuseTengah'; return h; }
    if (iEx === 0) { h.excuse = true; w = w.slice(2); }
    if (!w.length) { h.kode = 'belumLengkap'; return h; }
    /* "please" hanya sah tepat sesudah "I" atau di akhir kalimat */
    var iP = w.indexOf('please');
    if (iP >= 0) {
      h.please = true;
      var sah = iP === w.length - 1 || (iP === 2 && MODAL.indexOf(w[0]) >= 0 && w[1] === 'i');
      /* please salah letak tetapi sisanya berpola May/Can I ...: petunjuk khusus letak please */
      if (!sah) { var sisa = w.slice(0, iP).concat(w.slice(iP + 1)); h.kode = MODAL.indexOf(sisa[0]) >= 0 && sisa[1] === 'i' ? 'pleaseLetak' : 'urutan'; return h; }
      w = w.slice(0, iP).concat(w.slice(iP + 1));
    }
    if (MODAL.indexOf(w[0]) < 0) {
      if (w[0] === 'i' && MODAL.indexOf(w[1]) >= 0) { h.kode = 'urutan'; return h; }
      h.kode = w.indexOf('may') >= 0 || w.indexOf('can') >= 0 ? 'urutan' : 'tanpaModal';
      return h;
    }
    h.modal = w[0];
    if (w[1] !== 'i') { h.kode = w.indexOf('i') > 0 ? 'urutan' : 'tanpaI'; return h; }
    var vp = w.slice(2);
    if (!vp.length) { h.kode = 'belumLengkap'; return h; }
    var aksi = vp.join(' ');
    h.aksi = aksi;
    var benar0 = (sasaran.aksi || []).map(function (a) { return kata(a).join(' '); });
    /* potongan aksi yang benar (mis. "go" atau "to the toilet" saja): kalimat belum lengkap */
    if (benar0.some(function (b) { return b !== aksi && (b.indexOf(aksi + ' ') === 0 || b.slice(-aksi.length - 1) === ' ' + aksi); })) { h.kode = 'belumLengkap'; return h; }
    var v0 = vp[0], bentukS = /s$/.test(v0) && (AKSI_DASAR.indexOf(v0.slice(0, -1)) >= 0 || AKSI_DASAR.indexOf(v0.slice(0, -2)) >= 0);
    if (v0 === 'to' || /ing$/.test(v0) || bentukS) { h.kode = 'bentuk'; return h; }
    if (vp[0] === 'lend') { h.kode = 'lend'; return h; }
    var benar = (sasaran.aksi || []).map(function (a) { return kata(a).join(' '); });
    if (benar.indexOf(aksi) >= 0) { h.ok = true; return h; }
    var lain = (sasaran.aksiLain || []).concat(Izin.AKSI).map(function (a) { return kata(a).join(' '); });
    h.kode = lain.indexOf(aksi) >= 0 ? 'aksi' : 'urutan';
    return h;
  }
  /* kata kerja dasar yang dipakai gim (untuk mengenali bentuk -s seperti "borrows") */
  var AKSI_DASAR = ['come', 'go', 'sit', 'ask', 'borrow', 'use', 'open', 'close', 'turn', 'drink', 'have', 'wash', 'join', 'play', 'fly', 'take', 'pet', 'watch', 'lend'];

  /* Ekstra Sopan (brief keputusan 6): kepada orang dewasa memakai May I dan please. Tidak memengaruhi benar-salah. */
  function ekstraSopan(h, dewasa) { return !!(h.ok && dewasa && h.modal === 'may' && h.please); }

  /* kelompok jawaban: 'boleh' | 'tunggu' | 'tidak' | 'arahan' */
  function tafsir(teks) {
    var t = kata(teks).join(' ');
    if (/^(it's not|it s not|ask )/.test(t) || /\bask (ms|mrs|mr|pak|bimo|nia)\b/.test(t)) return 'arahan';
    if (/^(sorry|no)\b/.test(t) && !/maybe next|next game/.test(t)) return 'tidak';
    if (/^(not now|wait|maybe|just wait)/.test(t) || /next game|wait for your turn|wait a minute/.test(t)) return 'tunggu';
    if (/^(yes|sure|of course|go ahead|good idea|ok|okay|now you)/.test(t)) return 'boleh';
    return 'arahan';
  }
  /* tindakan yang benar untuk tiap kelompok jawaban */
  var TINDAKAN = { boleh: 'lakukan', tunggu: 'tunggu', tidak: 'cari' };

  /* ---------- pemecah situasi (brief 7 (2)): keadaan panggung -> kelompok permintaan yang tepat ----------
     keadaan: {cuaca: 'cerah'|'hujan'|'mendung', panas, jendela: 'buka'|'tutup', kipas, lampu, gelap, haus, tanganKotor, pulang}
     Hasil: daftar kelompok; setiap kelompok berisi aksi yang sama maknanya (mis. drink/have some water). */
  function situasi(k) {
    k = k || {};
    var g = [], hujan = k.cuaca === 'hujan', mendung = k.cuaca === 'mendung', buka = k.jendela === 'buka';
    if (k.pulang) {
      if (k.lampu) g.push(['turn off the light']);
      if (k.kipas) g.push(['turn off the fan']);
      if (buka) g.push(['close the window']);
      return g;
    }
    if (hujan && buka) g.push(['close the window']);
    if (k.panas && !hujan && !mendung && !buka) g.push(['open the window']);
    if (k.panas && !k.kipas) g.push(['turn on the fan']);
    if ((k.gelap || mendung) && !k.lampu) g.push(['turn on the light']);
    if (k.haus) g.push(['drink some water', 'have some water']);
    if (k.tanganKotor) g.push(['wash my hands']);
    return g;
  }
  /* aksi tertentu tepat untuk keadaan ini? */
  function tepat(aksi, k) { var a = kata(aksi).join(' '); return situasi(k).some(function (gr) { return gr.indexOf(a) >= 0; }); }
  /* keadaan acak yang selalu punya masalah (untuk varian dan uji); rng() menghasilkan 0..1 */
  function acakKeadaan(rng) {
    for (;;) {
      var k = { cuaca: ['cerah', 'hujan', 'mendung'][Math.floor(rng() * 3)], panas: rng() < .5, jendela: rng() < .5 ? 'buka' : 'tutup', kipas: rng() < .5, lampu: rng() < .5,
        haus: rng() < .2, tanganKotor: rng() < .2, pulang: rng() < .15 };
      k.gelap = k.cuaca !== 'cerah' && !k.lampu;
      if (situasi(k).length) return k;
    }
  }

  /* ---------- pemeriksa jawaban izin L6a (brief 6b H) ----------
     kartu: teks kartu di papan; minta: {harus, alasan, alasanBoleh[], bolehKartu[]}
     kode: 'kosong' | 'kataGanti' | 'urutan' | 'kelompok' | 'kurangPas' | 'tanpaAlasan' | 'alasan' | 'alasanLebih' */
  var KATA_GANTI_SALAH = /^(yes|sorry),? i (may|can|can't|cannot)\b/;
  function adalahAlasan(t) { return /^(it's|i'm|the|i have|he's) /i.test(t); }
  function periksaJawab(kartu, minta) {
    var h = { ok: false, kode: '', kelompok: '' };
    if (!kartu.length) { h.kode = 'kosong'; return h; }
    if (kartu.some(function (t) { return KATA_GANTI_SALAH.test(kata(t).join(' ')); })) { h.kode = 'kataGanti'; return h; }
    var jawab = kartu.filter(function (t) { return !adalahAlasan(t); }), alasan = kartu.filter(adalahAlasan);
    if (!jawab.length) { h.kode = 'kelompok'; return h; }
    if (adalahAlasan(kartu[0])) { h.kode = 'urutan'; return h; }
    if (jawab.length > 1) { h.kode = 'kelompok'; return h; }
    h.kelompok = tafsir(jawab[0]);
    if (h.kelompok !== minta.harus) { h.kode = 'kelompok'; return h; }
    if (minta.harus === 'boleh') {
      if (alasan.length) { h.kode = 'alasanLebih'; return h; }
      if (minta.bolehKartu && minta.bolehKartu.indexOf(jawab[0]) < 0) { h.kode = 'kurangPas'; return h; }
    } else if (minta.harus === 'tidak') {
      if (!alasan.length) { h.kode = 'tanpaAlasan'; return h; }
      if (alasan.length > 1) { h.kode = 'alasanLebih'; return h; }
      if (alasan[0] !== minta.alasan) { h.kode = 'alasan'; return h; }
    } else if (alasan.length) {
      if (alasan.length > 1) { h.kode = 'alasanLebih'; return h; }
      if ((minta.alasanBoleh || []).indexOf(alasan[0]) < 0) { h.kode = 'alasan'; return h; }
    }
    h.ok = true; return h;
  }
  /* kalimat jawaban di naskah Comot (L6b): kata ganti untuk orang yang diberi izin selalu "you" */
  function periksaKalimatJawab(teks) {
    var t = kata(teks).join(' ');
    if (KATA_GANTI_SALAH.test(t)) return { ok: false, kode: 'kataGanti' };
    var ok = /^(yes )?you (may|can)$/.test(t) || /^sorry you can't$/.test(t) || /^no you may not$/.test(t);
    return { ok: ok, kode: ok ? '' : 'kataGanti' };
  }

  /* ---------- pemeriksa Adeganku (brief 6b J) ----------
     p: {tempat, kebutuhan, lawan, kelompok, alasan}; data: window.ADEGANKU. kode: 'tempat' | 'kebutuhan' | 'lawan' | 'jawaban' | 'alasan' */
  function periksaAdeganku(p, data) {
    data = data || root.ADEGANKU;
    var t = data.tempat.filter(function (x) { return x.id === p.tempat; })[0];
    if (!t) return { ok: false, kode: 'tempat' };
    var kb = (data.kebutuhan[t.id] || []).filter(function (x) { return x.id === p.kebutuhan; })[0];
    if (!kb) return { ok: false, kode: 'kebutuhan' };
    if (kb.orang.indexOf(p.lawan) < 0) return { ok: false, kode: 'lawan' };
    var sah = kb.jawab[p.kelompok];
    if (!sah) return { ok: false, kode: 'jawaban' };
    if (p.kelompok === 'tidak' && !p.alasan) return { ok: false, kode: 'alasan' };
    if (p.alasan && sah.indexOf(p.alasan) < 0) return { ok: false, kode: 'alasan' };
    if (p.alasan === "It's raining." && !t.jendela) return { ok: false, kode: 'alasan' };
    return { ok: true, kode: '' };
  }

  var Izin = {
    AKSI: ['come in', 'go out', 'sit here', 'go to the toilet', 'ask a question', 'borrow your crayon', 'borrow your scissors', 'borrow your ruler', 'borrow your eraser',
      'borrow a pencil', 'use the glue', 'borrow the glue', 'open the window', 'close the window', 'turn on the light', 'turn off the light', 'turn on the fan', 'turn off the fan',
      'drink some water', 'have some water', 'wash my hands', 'join you', 'play with you', 'have a turn', 'fly your kite', 'use your shovel', 'take a photo of you',
      'pet your cat', 'play with your blocks', 'watch tv', 'go home now', 'join the bow'],
    kata: kata, periksa: periksa, ekstraSopan: ekstraSopan, tafsir: tafsir, TINDAKAN: TINDAKAN,
    situasi: situasi, tepat: tepat, acakKeadaan: acakKeadaan, periksaJawab: periksaJawab, periksaKalimatJawab: periksaKalimatJawab, periksaAdeganku: periksaAdeganku
  };
  /* bank aksi lengkap dari config/aksi.js bila sudah dimuat, ditambah aksi naskah Comot (L6b) dan Adeganku */
  if (root.AKSI) root.AKSI.forEach(function (x) { var a = x.aksi.toLowerCase(); if (Izin.AKSI.indexOf(a) < 0) Izin.AKSI.push(a); });
  ['borrow your ball', 'borrow your pencil'].forEach(function (a) { if (Izin.AKSI.indexOf(a) < 0) Izin.AKSI.push(a); });
  root.Izin = Izin;
  if (typeof module !== 'undefined') module.exports = Izin;
})(typeof window !== 'undefined' ? window : globalThis);

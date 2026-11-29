/* L6 Pentas Besar (brief bagian 6 dan 6b H, I, J): Soki Jadi Guru, Betulkan Naskah Comot, Adeganku, dan finale.
   Memakai alat layar Pentas (window.Pentas dari pentas.js): panggung, balon, arahan, kartu flanel, Tombol Mulut, tepuk, tirai.
   Kartu L6 tidak dirakit di Papan Flanel: murid memilih kartu di dua baris (jawaban dan alasan, atau naskah dan pengganti). */
(function () {
  var P = window.Pentas;
  var VARIAN_MINTA = { toilet: 'minum', keluar: 'keluar', jendelaHujan: 'kipasRusak', pensil: 'masuk', kursi: 'minum', krayonPatah: 'bolaDipakai' };
  var VARIAN_NASKAH = { borrowing: 'going', lend: 'lendRuler', iMay: 'tanpaI', yesIMay: 'yesICan' };
  var DEWASA = ['wulan', 'dewi', 'udin'];
  function $(id) { return document.getElementById(id); }
  function st() { return P.st(); }

  /* ---------- panggung L6 ---------- */
  async function siapkan(a, no) {
    var s = st();
    s.a = a; s.no = no; s.salahAdegan = false; s.lampu = null; s.pintuBuka = false; s.pintuGetar = false; s.tas = false;
    s.tokoh = {}; s.pose = {}; s.gerak = {}; s.sembunyi = {}; s.diBalikPintu = null; s.butuh = null; s.butuhDi = null; s.fase = 'tampil';
    s.keadaan = a.keadaan || null; s.pegang = a.pegang || {}; s.diambil = {}; s.kenyang = false; s.pasir = 0; s.balok = 0;
    Object.keys(a.tokoh).forEach(function (k) { s.tokoh[k] = a.tokoh[k]; s.pose[k] = { ekspresi: 'senang', cermin: k !== 'soki' && a.tokoh[k] > 760 }; });
    if (a.kacamata) s.pose.soki.aksesori = ['kacamata'];
    (a.sembunyi || []).forEach(function (k) { s.sembunyi[k] = true; });
    ['pt-papan', 'pt-baki', 'pt-area'].forEach(function (id) { $(id).innerHTML = ''; });
    P.hapusBalon(); P.tampilTindakan(false); $('pt-siap').disabled = true;
    P.renderPanggung();
    await P.tirai(false);
  }
  async function akhiri(a) {
    var s = st();
    tutupBaris();
    await P.tepuk();
    if (s.salahAdegan && !s.ulangMode && a.varian) s.ulang.push(a);
    await P.tirai(true);
  }

  /* dua baris kartu pilihan di tempat Papan Flanel dan baki */
  function bukaBaris() {
    tutupBaris();
    $('pt-papan').style.display = 'none'; $('pt-baki').style.display = 'none';
    var r = P.root();
    ['pb-atas', 'pb-bawah'].forEach(function (id) { var w = document.createElement('div'); w.className = id === 'pb-atas' ? 'papan-flanel pb-baris' : 'baki pb-baris'; w.id = id; w.setAttribute('role', 'group'); r.appendChild(w); });
  }
  function tutupBaris() {
    ['pb-atas', 'pb-bawah', 'pb-pilihan'].forEach(function (id) { var e = $(id); if (e) e.remove(); });
    $('pt-papan').style.display = ''; $('pt-baki').style.display = '';
  }
  function kartuDi(wadah, daftar, peran, mulai, saatKetuk) {
    daftar.forEach(function (t, i) {
      var b = P.buatKartu(t, peran, mulai + i);
      b.setAttribute('aria-label', U.fmt(STR.ikon.pilihan, { t: t }));
      b.addEventListener('click', function () { saatKetuk(b); });
      wadah.appendChild(b);
    });
    P.pasKartu(wadah);
  }
  function cariKartu(teks) { return Array.prototype.filter.call(document.querySelectorAll('.pb-baris .kartu'), function (k) { return k.dataset.teks === teks; })[0]; }
  function sorot(daftar) { daftar.forEach(function (t) { var k = cariKartu(t); if (k) k.classList.add('sorot-kartu'); }); }

  /* ================================================================ Soki Jadi Guru */
  function adeganGuru(a, M) {
    var f = M.fakta || {}, b = { id: a.id, judul: a.judul, latar: 'kelas', kancing: a.kancing, kacamata: true, tokoh: { soki: 480 }, properti: [], pegang: {} };
    b.tokoh[M.penanya] = 880;
    if (f.hujan) b.keadaan = { cuaca: 'hujan', panas: false, jendela: 'tutup', kipas: false, lampu: true };
    if (f.kipasRusak) { b.keadaan = { cuaca: 'cerah', panas: true, jendela: 'tutup', kipas: false, lampu: false }; b.properti.push({ jenis: 'kilau', x: 1060, y: 230 }); }
    if (f.kursiKosong) { b.kursi = { x: 680, tas: false }; b.properti.push({ jenis: 'kilau', x: 690, y: 290 }); }
    if (f.pensil) b.properti.push({ jenis: 'meja', x: 600, w: 200, isi: [{ nama: 'pensil', dx: 100 }] });
    if (f.krayonPatah) { b.pegang.soki = 'krayonPatah'; b.properti.push({ jenis: 'kilau', x: 590, y: 300 }); }
    if (f.sokiBola) b.pegang.soki = 'bola';
    return b;
  }
  function kartuGuru(M, t) {
    var benar = M.harus === 'boleh' ? M.bolehKartu[0] : M.harus === 'tunggu' ? 'Not now, please.' : 'Sorry, you can\'t.';
    var lain = KARTU_JAWAB.filter(function (j) { return j[1] !== M.harus && j[1] !== 'kataGanti'; }).map(function (j) { return j[0]; });
    var jawab = [benar, lain[0]];
    if (t >= 2) jawab.push(M.harus === 'tidak' ? 'Sorry, I can\'t.' : 'Yes, I may.');
    var perlu = M.alasan || '', lainA = KARTU_ALASAN.filter(function (x) { return x !== perlu; });
    var alasan = perlu ? [perlu, lainA[0]] : t >= 2 ? [lainA[0]] : [];
    if (t >= 2) alasan.push(lainA[1]);
    var r = U.rng(t * 13 + benar.length);
    return { jawab: U.shuffle(r, jawab), alasan: U.shuffle(r, alasan), benar: perlu ? [benar, perlu] : [benar] };
  }
  P.jenis.guru = async function (a, no) {
    var M = MINTA[a.minta], s = st(), b = adeganGuru(a, M);
    await siapkan(b, no);
    P.arahan(a.id === 'l6g1' && !s.ulangMode ? STR.arahan.guruMulai : STR.arahan.guru, 'senang');
    P.rePose(M.penanya, { kanan: 'angkat' }); Aud.sfx('pilih');
    await P.jeda(400);
    await P.bicara(M.penanya, M.kalimat);
    P.rePose(M.penanya, { kanan: 'turun' });
    var t = Save.tingkat('menjawab'), K = kartuGuru(M, t), pilih = { jawab: null, alasan: null };
    s.guruBenar = K.benar;
    bukaBaris();
    function toggle(jenis) {
      return function (k) {
        if (s.fase !== 'guru') return;
        Aud.sfx('krek');
        var lama = pilih[jenis];
        if (lama) lama.classList.remove('dipilih');
        pilih[jenis] = lama === k ? null : k;
        if (pilih[jenis]) { k.classList.add('dipilih'); UI.lompat(k); }
        $('pt-siap').disabled = !pilih.jawab;
        UI.sembunyiTangan(true);
      };
    }
    kartuDi($('pb-atas'), K.jawab, 'inti', 0, toggle('jawab'));
    kartuDi($('pb-bawah'), K.alasan, 'pelengkap', 10, toggle('alasan'));
    UI.idle.atur(function () { return pilih.jawab ? $('pt-siap') : cariKartu(K.benar[0]); });
    var coba = 0, terpilih;
    for (;;) {
      await P.tunggu('guru');
      terpilih = [pilih.jawab, pilih.alasan].filter(Boolean).map(function (k) { return k.dataset.teks; });
      var h = Izin.periksaJawab(terpilih, M);
      if (h.ok) break;
      coba++; s.fase = 'periksa'; Aud.sfx('bad'); Save.catatMis('menjawab-' + h.kode);
      P.rePose(M.penanya, { ekspresi: 'kaget' });
      await P.tg(UI.goyang($('pb-atas')));
      var p = STR.petunjuk[h.kode] || STR.petunjuk.kelompok;
      P.arahan(h.kode === 'kelompok' && coba === 1 ? M.petunjuk : p[Math.min(coba, 2) - 1], 'berpikir');
      P.rePose(M.penanya, { ekspresi: 'senang' });
      if (coba >= 2) sorot(K.benar);
      if (coba >= 3) {
        /* salah ke-3: Kak Ayu memilihkan kartu yang benar */
        s.skor.petunjuk3++;
        P.arahan(STR.arahan.contoh, 'senang');
        ['jawab', 'alasan'].forEach(function (j) { if (pilih[j]) pilih[j].classList.remove('dipilih'); pilih[j] = null; });
        pilih.jawab = cariKartu(K.benar[0]); pilih.jawab.classList.add('dipilih');
        if (K.benar[1]) { pilih.alasan = cariKartu(K.benar[1]); pilih.alasan.classList.add('dipilih'); }
        terpilih = K.benar.slice();
        await P.jeda(900);
        break;
      }
      $('pt-siap').disabled = !pilih.jawab;
    }
    $('pt-siap').disabled = true; UI.sembunyiTangan(true);
    P.catat('menjawab', coba === 0);
    if (coba) s.salahAdegan = true;
    var kelompok = Izin.tafsir(terpilih[0]);
    tutupBaris();
    P.nyalakanLampu(kelompok);
    await P.langkahUcap(terpilih.join(' '));
    P.rePose(M.penanya, { ekspresi: kelompok === 'boleh' ? 'bangga' : 'senang' });
    await P.bicara(M.penanya, kelompok === 'boleh' ? 'Thank you!' : kelompok === 'tunggu' ? 'Okay. I can wait.' : 'Okay. Thank you.');
    a.varian = { minta: VARIAN_MINTA[a.minta] };
    await akhiri(a);
  };
  P.siap.guru = true;
  P.uji.guru = function (benar) {
    var s = st(), daftar = benar ? s.guruBenar : [s.guruBenar[0] === 'Sorry, you can\'t.' ? 'Sorry, I can\'t.' : 'Yes, I may.'];
    if (!benar && !cariKartu(daftar[0])) daftar = [KARTU_JAWAB.map(function (j) { return j[0]; }).filter(function (t) { return t !== s.guruBenar[0] && cariKartu(t); })[0]];
    var aksi = [];
    Array.prototype.forEach.call(document.querySelectorAll('.pb-baris .kartu.dipilih'), function (k) { aksi.push({ klik: '[data-id="' + k.dataset.id + '"]' }); });
    daftar.forEach(function (t) { var k = cariKartu(t); if (k) aksi.push({ klik: '[data-id="' + k.dataset.id + '"]' }); });
    aksi.push({ klik: '[data-id="siap"]' });
    return aksi;
  };

  /* ================================================================ Betulkan Naskah Comot */
  function kalimatNaskah(N, kartu) {
    if (N.jenis === 'jawab') return kartu.join(' ').replace(/\s+([.,])/g, '$1');
    var t = kartu.join(' ');
    return t.charAt(0).toUpperCase() + t.slice(1) + '?';
  }
  P.jenis.betulkan = async function (a, no) {
    var N = NASKAH[a.naskah], s = st(), b = { id: a.id, judul: a.judul, latar: 'kelas', kancing: a.kancing, tokoh: { soki: 460, comot: 820 } };
    await siapkan(b, no);
    P.rePose('comot', { kanan: 'angkat', ekspresi: 'bangga' });
    await P.bicara('comot', 'Look! This is my script.');
    P.rePose('comot', { kanan: 'turun', ekspresi: 'senang' });
    P.arahan(STR.arahan.betulkan, 'berpikir');
    bukaBaris();
    var t = Save.tingkat('pola'), kartu = N.kartu.slice(), coba = 0, coba2 = 0;
    s.naskahN = N;
    kartuDi($('pb-atas'), kartu, 'aksi', 0, function (k) { if (s.fase === 'betulkan' && s.tunggu) s.tunggu(+k.dataset.id.split('-')[1]); });
    var salahEl = $('pb-atas').querySelectorAll('.kartu')[N.salah];
    if (t <= 1) salahEl.classList.add('sorot-kartu');
    UI.idle.atur(function () { return salahEl; });
    for (;;) {
      var i = await P.tunggu('betulkan');
      if (i === N.salah) break;
      coba++; s.fase = 'periksa'; Aud.sfx('bad'); Save.catatMis('naskahCari');
      await P.tg(UI.goyang($('pb-atas')));
      P.arahan(STR.petunjuk.naskah[Math.min(coba, 2) - 1], 'berpikir');
      if (coba >= 2) salahEl.classList.add('sorot-kartu');
    }
    Aud.sfx('pilih'); salahEl.classList.add('dipilih');
    P.arahan(STR.arahan.betulkanGanti, 'senang');
    kartuDi($('pb-bawah'), N.pilihan, 'aksi', 10, function (k) { if (s.fase === 'ganti' && s.tunggu) s.tunggu(k.dataset.teks); });
    UI.idle.atur(function () { return cariKartu(N.benar); });
    for (;;) {
      var g = await P.tunggu('ganti');
      if (g === N.benar) break;
      coba2++; s.fase = 'periksa'; Aud.sfx('bad'); Save.catatMis('naskahGanti');
      await P.tg(UI.goyang($('pb-bawah')));
      P.arahan(STR.petunjuk.ganti[Math.min(coba2, 2) - 1], 'berpikir');
      if (coba2 >= 2) sorot([N.benar]);
    }
    UI.sembunyiTangan(true); Aud.sfx('good');
    kartu[N.salah] = N.benar;
    salahEl.querySelector('span:not(.tab):not(.arti)').textContent = N.benar; salahEl.dataset.teks = N.benar;
    salahEl.classList.remove('sorot-kartu', 'dipilih'); UI.lompat(salahEl);
    $('pb-bawah').innerHTML = '';
    P.catat('pola', coba === 0 && coba2 === 0);
    if (coba || coba2) s.salahAdegan = true;
    P.rePose('comot', { ekspresi: 'bangga' });
    await P.bicara('comot', kalimatNaskah(N, kartu));
    a.varian = VARIAN_NASKAH[a.naskah] ? { naskah: VARIAN_NASKAH[a.naskah] } : null;
    await akhiri(a);
  };
  P.uji.betulkan = function (benar) {
    var N = st().naskahN, kk = $('pb-atas') ? $('pb-atas').querySelectorAll('.kartu') : [];
    var i = benar ? N.salah : (N.salah + 1) % kk.length;
    return kk[i] ? [{ klik: '[data-id="' + kk[i].dataset.id + '"]' }] : [];
  };
  P.uji.ganti = function (benar) {
    var N = st().naskahN, k = cariKartu(benar ? N.benar : N.pilihan.filter(function (x) { return x !== N.benar; })[0]);
    return k ? [{ klik: '[data-id="' + k.dataset.id + '"]' }] : [];
  };

  /* ================================================================ Adeganku */
  function tombolPilihan(daftar, fase) {
    var s = st(), w = $('pb-pilihan');
    if (w) w.remove();
    w = document.createElement('div'); w.id = 'pb-pilihan'; w.className = 'pilihan-adegan'; w.setAttribute('role', 'group');
    daftar.forEach(function (d) {
      var b = Input.button((d.ikon ? UI.ikon(d.ikon, Stage.hp ? 52 : 40, '#3A2316') : '') + '<span class="label-tombol">' + UI.esc(d.label) + '</span>', 'kedua alir', function () {
        if (s.fase === fase && s.tunggu) s.tunggu(d.id);
      }, { id: 'pil-' + d.id, aria: d.label });
      w.appendChild(b);
    });
    P.root().appendChild(w);
    return w;
  }
  function namaOrang(k) { return k === 'udin' ? 'Pak Udin' : k === 'dewi' ? 'Mrs. Dewi' : k === 'wulan' ? 'Ms. Wulan' : SUARA.nama[k] || k; }
  P.jenis.adeganku = async function (a, no) {
    var D = ADEGANKU, s = st(), b = { id: a.id, judul: a.judul, latar: 'kelas', kancing: a.kancing, tokoh: { soki: 640 } };
    await siapkan(b, no);
    $('pt-papan').style.display = 'none'; $('pt-baki').style.display = 'none';
    /* 1. tempat */
    P.arahan(STR.arahan.adeganTempat, 'senang');
    s.adegBenar = D.tempat.map(function (t) { return t.id; });
    tombolPilihan(D.tempat.map(function (t) { return { id: t.id, label: t.label, ikon: t.ikon }; }), 'pilihTempat');
    var tid = await P.tunggu('pilihTempat'), T = D.tempat.filter(function (t) { return t.id === tid; })[0];
    Aud.sfx('pilih'); s.a.latar = T.latar; P.renderPanggung();
    /* 2. kebutuhan */
    P.arahan(STR.arahan.adeganKebutuhan, 'senang');
    var daftarK = D.kebutuhan[tid];
    s.adegBenar = daftarK.map(function (k) { return k.id; });
    tombolPilihan(daftarK.map(function (k) { return { id: k.id, label: k.label, ikon: k.ikon }; }), 'pilihKebutuhan');
    var kid = await P.tunggu('pilihKebutuhan'), KB = daftarK.filter(function (k) { return k.id === kid; })[0];
    Aud.sfx('pilih'); s.butuh = KB.ikon; P.renderGelembung();
    /* 3. lawan bicara: tokoh tempat ini naik ke panggung */
    s.tokoh = { soki: 420 };
    T.orang.forEach(function (k, i) { s.tokoh[k] = 640 + i * 190; s.pose[k] = { ekspresi: 'senang', cermin: true }; });
    P.renderPanggung();
    P.arahan(STR.arahan.adeganLawan, 'berpikir');
    s.adegBenar = KB.orang.slice(); s.adegSalah = T.orang.filter(function (k) { return KB.orang.indexOf(k) < 0; });
    tombolPilihan(T.orang.map(function (k) { return { id: k, label: namaOrang(k), ikon: k === 'oyen' ? 'kucing' : 'orang' }; }), 'pilihLawan');
    var coba = 0, lawan;
    for (;;) {
      lawan = await P.tunggu('pilihLawan');
      var c = Izin.periksaAdeganku({ tempat: tid, kebutuhan: kid, lawan: lawan, kelompok: 'boleh', alasan: '' });
      if (c.kode !== 'lawan') break;
      coba++; s.fase = 'periksa'; Aud.sfx('bad'); Save.catatMis(lawan === 'oyen' ? 'tanyaHewan' : 'orangSalah');
      await P.bicara(lawan, lawan === 'oyen' ? 'Meow?' : 'Ask ' + namaOrang(KB.orang[0]) + ', please.');
      P.hapusBalon(lawan);
      P.arahan(STR.petunjuk.adeganLawan[Math.min(coba, 2) - 1], 'berpikir');
    }
    Aud.sfx('pilih');
    P.catat('situasi', coba === 0);
    /* 4. jawaban yang masuk akal */
    P.arahan(STR.arahan.adeganJawab, 'berpikir');
    var sahAll = [], opsi = D.jawaban.filter(function (j) {
      var ok = Izin.periksaAdeganku({ tempat: tid, kebutuhan: kid, lawan: lawan, kelompok: j.kelompok, alasan: j.alasan }).ok;
      if (ok) sahAll.push(j);
      return ok;
    });
    var salah = D.jawaban.filter(function (j) { return opsi.indexOf(j) < 0 && j.kelompok === 'tidak'; }).slice(0, Math.max(1, 4 - opsi.length));
    var tampil = opsi.concat(salah).slice(0, 6).map(function (j) { return { id: D.jawaban.indexOf(j) + '', label: j.label, ikon: j.kelompok === 'boleh' ? 'centang' : j.kelompok === 'tunggu' ? 'jamPasir' : 'putar', j: j }; });
    s.adegBenar = sahAll.map(function (j) { return D.jawaban.indexOf(j) + ''; }); s.adegSalah = salah.map(function (j) { return D.jawaban.indexOf(j) + ''; });
    tombolPilihan(tampil, 'pilihJawab');
    var coba2 = 0, J;
    for (;;) {
      var jid = await P.tunggu('pilihJawab');
      J = D.jawaban[+jid];
      if (Izin.periksaAdeganku({ tempat: tid, kebutuhan: kid, lawan: lawan, kelompok: J.kelompok, alasan: J.alasan }).ok) break;
      coba2++; s.fase = 'periksa'; Aud.sfx('bad'); Save.catatMis('adeganJawab');
      P.arahan(STR.petunjuk.adeganJawab[Math.min(coba2, 2) - 1], 'berpikir');
      await P.jeda(400);
    }
    Aud.sfx('good');
    P.catat('menjawab', coba2 === 0);
    if (coba || coba2) s.salahAdegan = true;
    var el = $('pb-pilihan'); if (el) el.remove();
    $('pt-papan').style.display = ''; $('pt-baki').style.display = '';
    /* pentaskan: adegan utuh dengan langkah rakit, ucapkan, dengar, bertindak */
    var bank = (window.AKSI || []).filter(function (x) { return x.aksi === KB.aksi; })[0], kata = KB.aksi.split(' ');
    var lainK = daftarK.filter(function (k) { return k.id !== kid; })[0], dewasa = DEWASA.indexOf(lawan) >= 0;
    var adeg = {
      id: 'l6c', judul: a.judul, latar: T.latar, kancing: a.kancing, tokoh: { soki: 540 }, lawan: lawan, dewasa: dewasa, panggil: 'Yes, Soki?', modal: dewasa ? 'May' : 'Can',
      aksi: KB.aksi, pecah: bank ? bank.pecah : [kata[0], kata.slice(1).join(' ')], aksiSalah: [lainK.aksi], kebutuhan: KB.ikon,
      jawaban: { teks: J.teks, dorong: 'Go ahead, Soki.' }, tindakan: 'pilih',
      penutup: J.kelompok === 'boleh' ? 'Thank you!' : J.kelompok === 'tidak' ? 'Okay. Thank you.' : null, balasan: 'You\'re welcome!'
    };
    adeg.tokoh[lawan] = 860;
    if (J.alasan === 'It\'s raining.' && T.latar === 'kelas') adeg.keadaan = { cuaca: 'hujan', panas: false, jendela: 'tutup', kipas: false, lampu: true };
    s.a = adeg; s.tokoh = {}; s.pose = {}; s.gerak = {}; s.sembunyi = {}; s.keadaan = adeg.keadaan || null; s.butuh = KB.ikon;
    Object.keys(adeg.tokoh).forEach(function (k) { s.tokoh[k] = adeg.tokoh[k]; s.pose[k] = { ekspresi: 'senang', cermin: k !== 'soki' }; });
    P.renderPanggung();
    P.arahan(STR.arahan.adeganPentas, 'bangga');
    await P.jeda(700);
    P.rePose(lawan, { ekspresi: 'penasaran' });
    await P.bicara(lawan, adeg.panggil);
    var kal = await P.langkahRakit();
    await P.langkahUcap(kal);
    await P.langkahJawab();
    P.hapusBalon();
    if (adeg.penutup) await P.langkahPenutup();
    Save.tambahAlbum({ jenis: 'adegan', tempat: tid, kebutuhan: kid, lawan: lawan, kelompok: J.kelompok, alasan: J.alasan });
    s.a = a;
    await akhiri(a);
  };
  ['pilihTempat', 'pilihKebutuhan', 'pilihLawan', 'pilihJawab'].forEach(function (f) {
    P.uji[f] = function (benar) {
      var s = st(), id = benar || !(s.adegSalah || []).length || f === 'pilihTempat' || f === 'pilihKebutuhan' ? s.adegBenar[0] : s.adegSalah[0];
      return [{ klik: '[data-id="pil-' + id + '"]' }];
    };
  });

  /* ================================================================ finale: Comot ikut membungkuk */
  P.jenis.finale = async function (a, no) {
    var s = st(), b = { id: a.id, judul: a.judul, latar: 'aula', kancing: a.kancing, tokoh: { nia: 300, bimo: 470, soki: 640, rara: 810, comot: 990, ayu: 120 }, sembunyi: ['ayu'] };
    await siapkan(b, no);
    P.arahan(STR.arahan.finale, 'bangga');
    await P.jeda(500);
    P.rePose('comot', { kanan: 'angkat', ekspresi: 'malu' }); Aud.sfx('pilih');
    await P.bicara('comot', 'Excuse me. May I join the bow?');
    P.rePose('comot', { kanan: 'turun', ekspresi: 'bangga' });
    P.nyalakanLampu('boleh');
    await P.bicara('ayu', 'Yes, you may!');
    P.hapusBalon();
    /* semua boneka membungkuk, aula bertepuk */
    ['nia', 'bimo', 'soki', 'rara', 'comot'].forEach(function (k) { P.rePose(k, { ekspresi: 'bangga' }); });
    for (var r = 0; r < 2; r++) {
      await Promise.all(['nia', 'bimo', 'soki', 'rara', 'comot'].map(function (k) { return P.tg(P.gerakkan(k, { dy: 40 }, 380, Ease.easeInOutCubic)); }));
      await Promise.all(['nia', 'bimo', 'soki', 'rara', 'comot'].map(function (k) { return P.tg(P.gerakkan(k, { dy: 0 }, 380, Ease.easeOutBack)); }));
    }
    Aud.sfx('sorak'); Aud.sfx('tepuk', 2);
    [320, 640, 960].forEach(function (x, i) { setTimeout(function () { UI.ledak(x, 240, 14); }, i * 220); });
    await akhiri(a);
  };
})();

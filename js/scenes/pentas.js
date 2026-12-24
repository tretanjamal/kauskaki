/* Layar Pentas: satu level dimainkan adegan demi adegan (brief bagian 6 dan 6b).
   Alur adegan: [lelucon Comot] -> [ketuk | angkat tangan | pilih orang] -> rakit -> ucapkan -> dengar jawaban -> bertindak
   -> [akibat] -> [penutup] -> tepuk tangan. Isi dari config/adegan.js, pemeriksa kalimat dari js/engine/izin.js.
   Setiap langkah: arahan Kak Ayu 1 kalimat, isyarat tangan penunjuk sesudah 8 detik diam, petunjuk bertingkat bila salah. */
(function () {
  var BATAL = { batal: true };
  var st = null, root = null, TOKEN = 0;
  var NAMA_INGGRIS = function (k) { return SUARA.nama[k] || k; };
  var LAMPU = { boleh: 'hijau', tunggu: 'jingga', tidak: 'plum' };
  var SFX_LAMPU = { hijau: 'izinHijau', jingga: 'izinJingga', plum: 'izinPlum' };

  function geo() { return Stage.hp ? Seni.GEO.hp : Seni.GEO.biasa; }
  function sk() { return Stage.hp ? 0.7 : 0.82; }
  function hidup(tok) { return st && st.token === tok; }
  /* menunggu janji lalu memastikan layar ini masih aktif (pindah layar = alur berhenti) */
  function tg(p) { var tok = st ? st.token : -2; return Promise.resolve(p).then(function (r) { if (!hidup(tok)) throw BATAL; return r; }); }
  function jeda(ms) { return tg(Tween.wait(ms)); }
  function $(id) { return document.getElementById(id); }

  /* ---------- penilaian ---------- */
  function catat(tag, benar) {
    st.skor.langkah++; if (benar) st.skor.benar++; else st.adaSalah = true;
    if (st.ulangMode) Save.catatUlang(tag, benar); else Save.catat(tag, benar);
    if (!benar) Save.catatSalah(tag);
    var t = Save.data.tingkat[tag];
    if (t != null) {
      var a = st.adaptif[tag] || (st.adaptif[tag] = new Adaptif(1, 4, t));
      Save.data.tingkat[tag] = a.catat(benar);
    }
  }

  /* ---------- panggung ---------- */
  function posX(k) { return st.tokoh[k] + (st.gerak[k] ? st.gerak[k].dx : 0); }
  function markupBoneka(k) {
    var p = st.pose[k] || {}, o = { x: st.tokoh[k], y: geo().dasar, s: sk(), id: 'b-' + k, ekspresi: p.ekspresi || 'senang', lenganKiri: p.kiri, lenganKanan: p.kanan, cermin: p.cermin, benda: p.benda };
    if (p.aksesori) o.aksesori = p.aksesori;
    var b = k === 'soki' ? Seni.sokiDari(Save.data.boneka, o) : k === 'comot' ? Seni.comot(o) : Seni.tokoh(k, o);
    return b + bendaPegang(k, o) + (k === 'soki' && st.keadaan && st.keadaan.panas ? Seni.keringat(o.x + 70 * o.s, o.y - 300 * o.s) : '');
  }
  /* benda di tangan boneka (L2-L5), ikut bergerak bersama bonekanya */
  var PEGANG = { pensilPatah: ['pensil', { patah: true }], krayonPatah: ['pensil', { patah: true, warna: '#2E5C9E' }], layangSobek: ['layang', { sobek: true }] };
  function bendaPegang(k, o) {
    var j = st.pegang && st.pegang[k]; if (!j) return '';
    var d = PEGANG[j] || [j, {}], arah = o.cermin ? -1 : 1, opsi = { s: o.s * (d[0] === 'layang' ? 0.9 : 1.1) }, n;
    for (n in d[1]) opsi[n] = d[1][n];
    return Seni.benda(d[0], o.x + arah * 96 * o.s, o.y - 150 * o.s, opsi);
  }
  function markupProperti() {
    var g = geo(), a = st.a, s = '', k = st.keadaan, lantai = g.oy + g.oh * 0.64, geser = lantai - 333.7;
    if (k) {
      s += Seni.jendelaKeadaan(g.ox + 92, g.oy + 46, 150, 108, { terbuka: k.jendela === 'buka', hujan: k.cuaca === 'hujan', mendung: k.cuaca === 'mendung' });
      s += Seni.kipasDinding(g.ox + g.ow - 84, g.oy + 66, k.kipas) + Seni.lampuGantung(g.ox + g.ow * 0.3, g.oy + 6, k.lampu);
      if (k.cuaca === 'hujan' && k.jendela === 'buka') s += Seni.genangan(g.ox + 250, g.oy + g.oh - 24);
    } else if (a.latar === 'kelas') s += Seni.jendela(g.ox + 92, g.oy + 46, 150, 108);
    if (a.latar === 'lorong' || a.pintu) { var p = pintuRect(); s += Seni.pintu(p.x, p.y, p.w, p.h, { terbuka: st.pintuBuka, getar: st.pintuGetar }); }
    if (a.kursi) s += Seni.kursi(a.kursi.x, g.dasar + 6, { tas: st.tas });
    (a.properti || []).forEach(function (q) {
      if (q.jenis === 'meja') s += Seni.mejaKerja(q.x, lantai + 26, q.w, (q.isi || []).filter(function (b) { return !st.diambil[b.nama]; }));
      else if (q.jenis === 'ayunan') s += Seni.ayunan(q.x, g.papan);
      else if (q.jenis === 'pasir') s += Seni.bakPasir(q.x, g.papan, q.w, st.pasir || 0);
      else if (q.jenis === 'sofa') s += Seni.sofa(q.x, g.papan);
      else if (q.jenis === 'tv') s += Seni.televisi(q.x, lantai + 50, false);
      else if (q.jenis === 'mangkuk') s += Seni.mangkukKucing(q.x, lantai + 70, q.isi && !st.kenyang);
      else if (q.jenis === 'kilau') s += Seni.kilau(q.x, q.y + geser);
      else if (q.jenis === 'benda' && !st.diambil[q.nama]) s += Seni.benda(q.nama, q.x, q.y + geser, { warna: q.warna, jumlah: st.balok || 2 });
    });
    if (k && k.gelap && !k.lampu) s += Seni.redup(g, 0.55);
    return s;
  }
  function pintuRect() { var g = geo(); return Stage.hp ? { x: g.ox + 600, y: g.oy + 30, w: 150, h: 240 } : { x: g.ox + 520, y: g.oy + 60, w: 150, h: 270 }; }
  function renderPanggung() {
    var g = geo(), isi = '';
    Object.keys(st.tokoh).forEach(function (k) {
      if (st.sembunyi[k]) return;
      var gr = st.gerak[k] || { dx: 0, dy: 0, op: 1 };
      isi += '<g id="w-' + k + '" transform="translate(' + gr.dx + ' ' + gr.dy + ')"' + (gr.op < 1 ? ' opacity="' + gr.op + '"' : '') + '><g id="p-' + k + '">' + markupBoneka(k) + '</g></g>';
    });
    var sayap = Stage.hp ? '' : Seni.kakAyu({ x: 64, y: 492, s: 0.8, ekspresi: st.ayu });
    var s = Seni.panggung({ hp: Stage.hp, latar: st.a.latar, properti: markupProperti(), isi: isi, lampu: st.lampu, sayap: sayap, plakat: !Stage.hp });
    $('pt-seni').innerHTML = Seni.svg(1280, 720, s);
    st.el = {};
    Object.keys(st.tokoh).forEach(function (k) { st.el[k] = { w: $('w-' + k), b: $('b-' + k), kedip: 2 + Math.random() * 3 }; });
    renderGelembung();
    var lbl = $('pt-label');
    lbl.textContent = U.fmt(st.ulangMode ? STR.ulangAdegan : STR.adegan, { n: st.no, j: st.a.judul });
    /* judul adegan panjang: huruf dikecilkan bertahap sampai muat, paling kecil 20 px (label) */
    lbl.style.fontSize = '';
    for (var f = 24; f > 20 && lbl.scrollWidth > lbl.clientWidth; f--) lbl.style.fontSize = (f - 1) + 'px';
  }
  function rePose(k, pose) {
    var p = st.pose[k] || (st.pose[k] = {}), n;
    for (n in pose) p[n] = pose[n];
    var w = $('p-' + k);
    if (w) { w.innerHTML = markupBoneka(k); st.el[k].b = $('b-' + k); }
  }
  function aturProperti() { var w = $('wadah-properti'); if (w) w.innerHTML = markupProperti(); }
  function aturAyu(e) { st.ayu = e; var w = $('wadah-sayap'); if (w && !Stage.hp) w.innerHTML = Seni.kakAyu({ x: 64, y: 492, s: 0.8, ekspresi: e }); }
  function aturLampuMati() { var w = $('wadah-lampu'), g = geo(); if (w) w.innerHTML = Seni.lampuIzin(g.ox + g.ow / 2, g.by + (g.oy - g.by) / 2 + 2, null); }
  function nyalakanLampu(jenis) {
    var l = LAMPU[jenis] || null, g = geo();
    if (st.lampu === l) return;
    st.lampu = l;
    var w = $('wadah-lampu');
    if (w) w.innerHTML = Seni.lampuIzin(g.ox + g.ow / 2, g.by + (g.oy - g.by) / 2 + 2, l);
    if (l) Aud.sfx(SFX_LAMPU[l]);
  }
  function renderGelembung() {
    var g = geo(), siapa = st.butuhDi || 'soki', x = posX(siapa);
    $('pt-atas').innerHTML = st.butuh && st.tokoh[siapa] != null && !st.sembunyi[siapa] ? Seni.svg(1280, 720, Seni.gelembung(x + 112, Stage.hp ? 176 : 184, st.butuh, x + 44, Stage.hp ? 232 : 242)) : '';
  }

  /* ---------- balon bicara ---------- */
  function balon(k, teks, o) {
    o = o || {};
    var lama = $('balon-' + k); if (lama) lama.remove();
    var el = U.h('div', 'balon' + (k === 'soki' ? ' balon-soki' : ''));
    el.id = 'balon-' + k; el.lang = 'en';
    /* data-cek di isi, bukan di balon: ekor balon (pseudo-elemen di bawah) ikut terhitung di scrollHeight balon */
    el.innerHTML = '<span class="isi-balon" data-cek="balon ' + k + '">' + String(teks).split(/\s+/).map(function (w, i) { return '<span class="kata" data-i="' + i + '">' + UI.esc(w) + '</span>'; }).join(' ') + '</span>';
    $('pt-balon').appendChild(el);
    var g = geo(), x, puncak;
    if (st.diBalikPintu === k) { var p = pintuRect(); x = p.x + p.w / 2; puncak = p.y + 30; }
    else { x = posX(k); puncak = g.dasar + (st.gerak[k] ? st.gerak[k].dy : 0) - 300 * sk(); }
    var w = el.offsetWidth, h = el.offsetHeight, kiri = Math.max(12, Math.min(1268 - w, x - 60));
    el.style.left = kiri + 'px';
    el.style.top = Math.max(Stage.hp ? 104 : 86, puncak - h - 22) + 'px';
    el.style.setProperty('--ekor', Math.max(16, Math.min(w - 44, x - kiri - 10)) + 'px');
    if (!UI.kurangi) Tween.run(220, function (e) { el.style.transform = 'scale(' + (0.7 + 0.3 * e) + ')'; el.style.opacity = Math.min(1, e * 2); }, Ease.easeOutBack);
    return el;
  }
  function sorotKata(k, i) {
    var el = $('balon-' + k); if (!el) return;
    Array.prototype.forEach.call(el.querySelectorAll('.kata'), function (s, j) { s.classList.toggle('aktif', j === i); s.classList.toggle('terucap', j < i); });
  }
  function hapusBalon(k) { if (k) { var e = $('balon-' + k); if (e) e.remove(); } else $('pt-balon').innerHTML = ''; }
  /* tokoh berbicara bahasa Inggris: balon, sorot kata, mulut bergerak */
  function bicara(k, teks, o) {
    o = o || {};
    /* balon tokoh lain dihapus supaya balon tidak saling tumpang dan tidak menutupi gelembung pikiran */
    Array.prototype.forEach.call($('pt-balon').children, function (e) { if (e.id !== 'balon-' + k) e.remove(); });
    balon(k, teks);
    st.bicara = k;
    return tg(Voice.say(teks, { tokoh: k, lang: 'en-US', rate: o.pelan ? 0.7 : undefined, onWord: function (i) { sorotKata(k, i); } })).then(function () {
      if (st.bicara === k) st.bicara = null;
    });
  }

  /* ---------- arahan Kak Ayu ---------- */
  function arahan(teks, eks) {
    st.arahan = teks;
    $('pt-arahan-teks').innerHTML = UI.miring(teks);
    if (eks) aturAyu(eks);
    UI.bacakan(teks);
  }

  /* ---------- kartu flanel ---------- */
  function teksKalimat(daftar) {
    var t = daftar.join(' ').replace(/\s+please$/, ', please').replace(/^Excuse me,?\s*/, 'Excuse me, ');
    return t.charAt(0).toUpperCase() + t.slice(1) + '?';
  }
  function buatKartu(teks, peran, i) {
    var arti = Save.data.settings.arti && st.tingkatPola <= 2 && ARTI[teks];
    var b = U.h('button', 'kartu');
    b.type = 'button'; b.dataset.peran = peran; b.dataset.teks = teks; b.dataset.id = 'kartu-' + i;
    b.lang = 'en';
    b.innerHTML = '<span class="tab">' + Seni.bentukPeran(peran) + '</span><span>' + UI.esc(teks) + '</span>' + (arti ? '<span class="arti" lang="id">' + UI.esc(arti) + '</span>' : '');
    b.setAttribute('aria-label', U.fmt(STR.ikon.kartuBaki, { t: teks }));
    pasangSeret(b);
    return b;
  }
  function kartuPapan() { return Array.prototype.filter.call($('pt-papan').children, function (k) { return k.classList.contains('kartu'); }); }
  function teksPapan() { return kartuPapan().map(function (k) { return k.dataset.teks; }); }
  /* kartu yang tidak muat dirapatkan (padding dan huruf lebih kecil), lalu arti disembunyikan; huruf tetap di atas 24 px */
  function pasKartu(w) {
    w.classList.remove('rapat', 'rapat2', 'rapat3', 'rapat4');
    ['rapat', 'rapat2', 'rapat3', 'rapat4'].some(function (c) { if (w.scrollWidth <= w.clientWidth) return true; w.classList.add(c); });
  }
  function segarPapan() {
    var papan = $('pt-papan'), ada = kartuPapan();
    Array.prototype.forEach.call(papan.querySelectorAll('.slot, .tanda-baca'), function (x) { x.remove(); });
    if (st.fase === 'rakit' || st.fase === 'angkat') {
      if (!ada.length) papan.appendChild(U.h('div', 'slot')).style.width = (Stage.hp ? 330 : 280) + 'px';
      else papan.appendChild(U.h('div', 'tanda-baca', '?'));
    }
    ada.forEach(function (k) { k.setAttribute('aria-label', U.fmt(STR.ikon.kartuPapan, { t: k.dataset.teks })); });
    Array.prototype.forEach.call($('pt-baki').querySelectorAll('.kartu'), function (k) { k.setAttribute('aria-label', U.fmt(STR.ikon.kartuBaki, { t: k.dataset.teks })); });
    pasKartu(papan); pasKartu($('pt-baki'));
    var siap = $('pt-siap');
    if (siap) siap.disabled = !(st.fase === 'rakit' && ada.length);
    if (st.fase === 'rakit') arahan(ada.length ? STR.arahan.rakitPenuh : (st.dipandu ? STR.arahan.rakitPertama : STR.arahan.rakit));
  }
  /* ketuk kartu: dari baki ke ujung papan, atau dari papan kembali ke baki */
  /* fase menempel kartu tanpa tombol centang: selesai saat baki kosong */
  var FASE_TEMPEL = { penutup: 1, panggil: 1, kembalikan: 1 };
  function cekTempel() { if (FASE_TEMPEL[st.fase] && st.tunggu && !$('pt-baki').querySelector('.kartu')) st.tunggu('tempel'); }
  function ketukKartu(b) {
    if (st.fase === 'angkat') { belumDipanggil(); return; }
    if (st.fase !== 'rakit' && !FASE_TEMPEL[st.fase]) return;
    UI.sembunyiTangan(true);
    if (b.parentNode === $('pt-papan')) { if (st.fase !== 'rakit' && st.fase !== 'kembalikan') return; $('pt-baki').appendChild(b); Aud.sfx('pluk'); }
    else { $('pt-papan').appendChild(b); Aud.sfx('krek'); UI.lompat(b); }
    segarPapan();
    if (FASE_TEMPEL[st.fase]) cekTempel();
    else if (st.dipandu && st.fase === 'rakit') tunjukBerikut();
  }
  /* seret kartu dengan Pointer Events; ketukan tanpa geser menjadi ketukKartu */
  function pasangSeret(b) {
    var awal = null, klon = null;
    b.addEventListener('pointerdown', function (e) {
      if (st.fase !== 'rakit' && !FASE_TEMPEL[st.fase] && st.fase !== 'angkat') return;
      awal = { x: e.clientX, y: e.clientY };
      try { b.setPointerCapture(e.pointerId); } catch (x) { }
    });
    b.addEventListener('pointermove', function (e) {
      if (!awal || st.fase === 'angkat') return;
      if (!klon && Math.hypot(e.clientX - awal.x, e.clientY - awal.y) > 10 * Stage.scale) {
        klon = b.cloneNode(true); klon.classList.add('dipegang'); klon.removeAttribute('data-id');
        Stage.el.appendChild(klon); b.classList.add('hantu');
      }
      if (klon) { var p = Stage.toLocal(e.clientX, e.clientY); klon.style.left = (p.x - klon.offsetWidth / 2) + 'px'; klon.style.top = (p.y - klon.offsetHeight / 2) + 'px'; }
    });
    function akhir(e) {
      if (!awal) return;
      awal = null;
      if (!klon) return;
      var p = Stage.toLocal(e.clientX, e.clientY), papan = $('pt-papan');
      klon.remove(); klon = null; b.classList.remove('hantu'); b._abaikan = performance.now();
      var r = kotak(papan);
      if (p.x > r.x && p.x < r.x + r.w && p.y > r.y - 30 && p.y < r.y + r.h + 30) {
        var sisip = null;
        kartuPapan().forEach(function (k) { if (sisip || k === b) return; var q = kotak(k); if (p.x < q.x + q.w / 2) sisip = k; });
        papan.insertBefore(b, sisip || papan.querySelector('.slot, .tanda-baca'));
        Aud.sfx('krek');
        segarPapan();
        if (FASE_TEMPEL[st.fase]) cekTempel();
        else if (st.dipandu) tunjukBerikut();
      } else if (b.parentNode === papan && st.fase === 'rakit') { $('pt-baki').appendChild(b); Aud.sfx('pluk'); segarPapan(); }
    }
    b.addEventListener('pointerup', akhir);
    b.addEventListener('pointercancel', function () { awal = null; if (klon) { klon.remove(); klon = null; b.classList.remove('hantu'); } });
    /* click sesudah seret diabaikan hanya bila langsung menyusul (sebagian perangkat tidak mengirim click sesudah seret) */
    b.addEventListener('click', function () { var t = b._abaikan; b._abaikan = 0; if (t && performance.now() - t < 400) return; ketukKartu(b); });
  }
  /* kotak elemen dalam koordinat panggung */
  function kotak(el) { var r = el.getBoundingClientRect(), a = Stage.toLocal(r.left, r.top), b2 = Stage.toLocal(r.right, r.bottom); return { x: Math.min(a.x, b2.x), y: Math.min(a.y, b2.y), w: Math.abs(b2.x - a.x), h: Math.abs(b2.y - a.y) }; }

  /* kartu yang membentuk kalimat benar dari isi baki dan papan, berurutan (dipakai tangan penunjuk, contoh, dan uji) */
  function kartuBenar() {
    var semua = Array.prototype.slice.call(document.querySelectorAll('#pt-papan .kartu, #pt-baki .kartu')), urut = [], m = st.modal || 'May';
    function cari(t) { var k = semua.filter(function (x) { return x.dataset.teks === t && urut.indexOf(x) < 0; })[0]; if (k) urut.push(k); return k; }
    if (!cari(m + ' I')) { cari(m); cari('I'); }
    var vp = st.kartuPecah ? st.a.pecah : [st.a.aksi];
    vp.forEach(cari);
    return urut;
  }
  function tunjukBerikut() {
    var urut = kartuBenar(), ada = kartuPapan();
    for (var i = 0; i < urut.length; i++) {
      if (ada[i] !== urut[i]) { if (urut[i].parentNode === $('pt-baki')) UI.tunjuk(urut[i], { fy: 0.5 }); return; }
    }
    UI.tunjuk($('pt-siap'), { fy: 0.5 });
  }
  /* kartu pengecoh salah makna sesuai potongan tingkat ini: potongan yang sama dengan kartu benar tidak diulang */
  function kartuSalahMakna(a, pecah) {
    var x = a.aksiSalah[0], bank = (window.AKSI || []).filter(function (b) { return b.aksi === x; })[0];
    if (!pecah || !bank || bank.pecah.length < 2 || a.pecah.length < 2) return [[x, 'aksi']];
    if (bank.pecah[0] === a.pecah[0]) return [[bank.pecah[1], 'pelengkap']];
    if (bank.pecah[1] === a.pecah[1]) return [[bank.pecah[0], 'aksi']];
    return [[x, 'aksi']];
  }
  /* tingkat penopang (brief 6c): potongan kartu dan jumlah pengecoh (1, 2, 3, 3); paling banyak 8 kartu di baki */
  function siapkanKartu() {
    var a = st.a, t = st.tingkatPola = a.hook || st.dipandu ? 1 : Save.tingkat('pola'), k = [], m = st.modal = a.modal || 'May';
    if (t <= 2) k.push([m + ' I', 'inti']); else k.push([m, 'inti'], ['I', 'inti']);
    if (t >= 4) k.push([m === 'May' ? 'Can' : 'May', 'inti']);
    st.kartuPecah = t >= 2 && a.pecah.length > 1;
    (st.kartuPecah ? a.pecah : [a.aksi]).forEach(function (v, i) { k.push([v, i === 0 ? 'aksi' : 'pelengkap']); });
    if (a.excuse || (a.dewasa && t >= 3)) k.push(['Excuse me,', 'pembuka']);
    if (t >= 3) k.push(['please', 'penutup']);
    var pengecoh = [];
    if (t === 1) pengecoh.push(a.pengecoh1 ? [a.pengecoh1, 'aksi'] : [a.aksiSalah[0], 'aksi']);
    else {
      if (a.pengecoh1 && a.lend) pengecoh.push(['lend', 'aksi']);
      pengecoh = pengecoh.concat(kartuSalahMakna(a, st.kartuPecah));
      if (a.bentukSalah) pengecoh.push([a.bentukSalah, 'aksi']);
      if (a.lend && !a.pengecoh1) pengecoh.push(['lend', 'aksi']);
      if (t >= 4 && /^your /.test(a.pecah[1] || '')) pengecoh.push(['Give me', 'aksi']);
    }
    pengecoh = pengecoh.filter(function (x, i) { return !k.some(function (y) { return y[0] === x[0]; }) && pengecoh.findIndex(function (y) { return y[0] === x[0]; }) === i; });
    var maks = k.some(function (x) { return x[0] === 'Excuse me,'; }) ? 7 : 8;
    k = k.concat(pengecoh.slice(0, Math.max(1, Math.min([0, 1, 2, 3, 3][t], maks - k.length))));
    var acak = U.shuffle(U.rng(st.no * 7 + t), k);
    $('pt-papan').innerHTML = ''; $('pt-baki').innerHTML = '';
    $('pt-papan').classList.toggle('polos', t >= 3);
    $('pt-baki').classList.toggle('polos', t >= 3);
    var baki = $('pt-baki'), buang = [], modal2 = null, pc = [];
    acak.forEach(function (x, i) {
      var b = buatKartu(x[0], x[1], i);
      if (pengecoh.indexOf(x) >= 0) pc.push(b); else if (t >= 4 && x[1] === 'inti' && x[0] !== m && x[0] !== 'I') modal2 = b;
      baki.appendChild(b);
    });
    /* kalimat panjang (mis. "borrow your scissors") di tingkat 3-4: walau dirapatkan baki tetap tidak muat. Kartu dikurangi satu
       per satu sampai muat: pengecoh berlebih, lalu kartu modal kedua (May dan Can sama-sama benar), lalu pengecoh terakhir. */
    /* urutan pengecoh = prioritas (salah makna dari miskonsepsi nyata lebih dulu), jadi yang terakhir dibuang paling dulu */
    pc.sort(function (x, y) { return pengecoh.findIndex(function (q) { return q[0] === x.dataset.teks; }) - pengecoh.findIndex(function (q) { return q[0] === y.dataset.teks; }); });
    buang = pc.slice(1).reverse().concat(modal2 ? [modal2] : [], pc.slice(0, 1));
    pasKartu(baki);
    while (buang.length && baki.scrollWidth > baki.clientWidth) { baki.removeChild(buang.shift()); pasKartu(baki); }
  }

  /* ---------- tunggu masukan ---------- */
  function tunggu(fase) {
    st.fase = fase;
    return tg(new Promise(function (ok) { st.tunggu = function (v) { st.tunggu = null; ok(v); }; }));
  }
  function belumDipanggil() {
    if (st.sudahDitegur) return;
    st.sudahDitegur = true; st.sopanSalah = true;
    Voice.stop(); Aud.sfx('bad');
    bicara(st.a.lawan, 'Wait a moment, please.').catch(function () { });
    arahan(STR.arahan.angkatDulu, 'berpikir');
    Save.catatMis('bicaraSaatGuru');
    setTimeout(function () { if (st) st.sudahDitegur = false; }, 2500);
  }

  /* ---------- tampilan bawah: papan, baki, tindakan ---------- */
  function tampilTindakan(on) {
    $('pt-baki').style.display = on ? 'none' : '';
    $('pt-tindakan').style.display = on ? '' : 'none';
  }
  /* data mengisi {v}, {s}, {a} di STR.petunjuk (kata kerja yang benar, bentuk yang salah, jawaban yang didengar) */
  function petunjuk(kode, coba, data) {
    var p = STR.petunjuk[kode] || STR.petunjuk.urutan;
    arahan(U.fmt(p[Math.min(coba, 2) - 1], data || {}), 'berpikir');
  }

  /* ---------- langkah: lelucon Comot ---------- */
  function gerakkan(k, ke, ms, ease) {
    var g = st.gerak[k] || (st.gerak[k] = { dx: 0, dy: 0, op: 1 }), dari = { dx: g.dx, dy: g.dy, op: g.op };
    return Tween.run(ms, function (e) { g.dx = dari.dx + ((ke.dx != null ? ke.dx : dari.dx) - dari.dx) * e; g.dy = dari.dy + ((ke.dy != null ? ke.dy : dari.dy) - dari.dy) * e; g.op = dari.op + ((ke.op != null ? ke.op : dari.op) - dari.op) * e; }, ease || Ease.easeInOutCubic);
  }
  function muncul(k) { st.sembunyi[k] = false; st.gerak[k] = { dx: 0, dy: 320, op: 1 }; renderPanggung(); Aud.sfx('boing'); return tg(gerakkan(k, { dy: 0 }, 420, Ease.easeOutBack)); }
  async function gagTerobos() {
    st.tokoh.comot = 200; st.pose.comot = { ekspresi: 'rakus' };
    await muncul('comot');
    var p = pintuRect();
    await tg(gerakkan('comot', { dx: p.x - 230 }, 520, Ease.easeInOutCubic));
    Aud.sfx('brak'); st.pintuGetar = true; st.pintuBuka = true; aturProperti();
    Aud.sfx('ooh'); st.ooh = 1.2;
    st.diBalikPintu = 'wulan';
    await bicara('wulan', 'Oh! Comot!');
    st.pintuBuka = false; st.pintuGetar = false; aturProperti();
    rePose('comot', { ekspresi: 'malu' });
    await jeda(500);
    await tg(gerakkan('comot', { dy: 360 }, 700, Ease.easeOutCubic));
    hapusBalon('wulan');
    st.sembunyi.comot = true; renderPanggung();
  }
  async function gagKabur() {
    st.tokoh.comot = 1060; st.pose.comot = { ekspresi: 'rakus', cermin: true };
    await muncul('comot');
    await tg(gerakkan('comot', { dx: -820 }, 1500, Ease.easeInOutCubic));
    Aud.sfx('ooh'); st.ooh = 1.2;
    await bicara('wulan', 'Comot! Come back, please.');
    rePose('comot', { ekspresi: 'malu', cermin: false });
    await tg(gerakkan('comot', { dx: 0 }, 900, Ease.easeInOutCubic));
    await tg(gerakkan('comot', { dy: 360 }, 600, Ease.easeOutCubic));
    hapusBalon();
    st.sembunyi.comot = true; renderPanggung();
  }

  /* ---------- langkah: ketuk pintu ---------- */
  async function langkahKetuk() {
    var p = pintuRect(), area = U.h('button', 'area-ketuk');
    area.type = 'button'; area.dataset.id = 'pintu'; area.setAttribute('aria-label', STR.ikon.pintu);
    area.style.left = p.x + 'px'; area.style.top = p.y + 'px'; area.style.width = p.w + 'px'; area.style.height = (geo().papan - p.y) + 'px';
    $('pt-area').appendChild(area);
    arahan(st.a.gag ? STR.arahan.ketuk : STR.arahan.ketukLagi, 'senang');
    if (st.dipandu) UI.tunjuk(area, { fy: 0.35 });
    UI.idle.atur(function () { return area; });
    var ketukan = [], sekaliT = 0;
    area.addEventListener('click', function () {
      if (st.fase !== 'ketuk') return;
      var kini = performance.now();
      Aud.sfx('tok'); st.pintuGetar = true; aturProperti();
      setTimeout(function () { if (st && st.fase === 'ketuk') { st.pintuGetar = false; aturProperti(); } }, 160);
      ketukan = ketukan.filter(function (t) { return kini - t < 1200; }); ketukan.push(kini);
      clearTimeout(sekaliT);
      if (ketukan.length >= 2) { if (st.tunggu) st.tunggu(true); return; }
      var tok = st.token;
      sekaliT = setTimeout(function () { if (st && st.token === tok && st.fase === 'ketuk') arahan(STR.arahan.ketukSekali, 'berpikir'); }, 1400);
    });
    await tunggu('ketuk');
    clearTimeout(sekaliT);
    area.remove(); UI.sembunyiTangan(true);
    st.pintuGetar = false; aturProperti();
    Aud.sfx('good');
    catat('sopan', true);
    st.diBalikPintu = st.a.lawan;
    await bicara(st.a.lawan, st.a.panggil);
  }

  /* ---------- langkah: angkat tangan ---------- */
  async function langkahAngkat() {
    var a = st.a, x = posX('soki'), b = Input.button(UI.ikon('tangan', 48, '#FFF4DF'), 'plum ikon berdenyut', function () { if (st.tunggu && st.fase === 'angkat') st.tunggu(true); },
      { id: 'angkat', aria: STR.ikon.angkat, x: x + 70, y: Stage.hp ? 250 : 270, w: Stage.hp ? 104 : 92, h: Stage.hp ? 108 : 98 });
    $('pt-area').appendChild(b);
    st.sopanSalah = false;
    siapkanKartu(); segarPapan();
    arahan(U.fmt(STR.arahan.angkat, { n: NAMA_INGGRIS(a.lawan) }), 'senang');
    bicara(a.lawan, a.cerita).catch(function () { });
    if (st.dipandu) UI.tunjuk(b, { fy: 0.5 });
    UI.idle.atur(function () { return b; });
    await tunggu('angkat');
    b.remove(); UI.sembunyiTangan(true);
    Voice.stop();
    rePose('soki', { kanan: 'angkat' }); Aud.sfx('pilih');
    catat('sopan', !st.sopanSalah);
    await jeda(250);
    await bicara(a.lawan, a.panggil);
    rePose('soki', { kanan: 'turun' });
  }

  /* ---------- langkah: pilih orang ---------- */
  async function langkahPilih() {
    var a = st.a, P = a.pilih, g = geo(), salah = false;
    arahan(STR.arahan.pilih, 'berpikir');
    P.calon.forEach(function (k) {
      var x = posX(k), area = U.h('button', 'area-ketuk sorot-area');
      area.type = 'button'; area.dataset.id = 'orang-' + k; area.setAttribute('aria-label', U.fmt(STR.ikon.boneka, { n: NAMA_INGGRIS(k) }));
      area.style.left = (x - 95) + 'px'; area.style.top = (g.dasar - 300 * sk()) + 'px'; area.style.width = '190px'; area.style.height = (300 * sk() - 30) + 'px';
      area.addEventListener('click', function () { if (st.tunggu && st.fase === 'pilih') st.tunggu(k); });
      $('pt-area').appendChild(area);
    });
    UI.idle.atur(function () { return document.querySelector('[data-id="orang-' + P.benar + '"]'); });
    var coba = 0, sudahNetral = false;
    for (;;) {
      var k = await tunggu('pilih');
      if (k === P.benar) break;
      /* orang yang wajar ditanya lebih dulu (mis. Bimo untuk lem): menjawab dengan arahan, tidak dihitung salah */
      if ((P.netral || []).indexOf(k) >= 0 && !sudahNetral) { sudahNetral = true; Aud.sfx('pilih'); await bicara(k, P.arahan[k]); arahan(STR.petunjuk.orang[0], 'berpikir'); continue; }
      coba++; salah = true; Aud.sfx('bad'); Save.catatMis(k === 'oyen' ? 'tanyaHewan' : 'orangSalah');
      await bicara(k, P.arahan[k] || 'Ask ' + NAMA_INGGRIS(P.benar) + ', please.');
      petunjuk('orang', coba);
      if (coba >= 2) UI.tunjuk(document.querySelector('[data-id="orang-' + P.benar + '"]'), { fy: 0.3 });
    }
    $('pt-area').innerHTML = ''; UI.sembunyiTangan(true);
    Aud.sfx('pilih');
    catat('situasi', !salah);
    if (a.panggilSibuk) return;
    rePose(P.benar, { ekspresi: 'penasaran' });
    await bicara(P.benar, a.panggil);
  }

  /* ---------- langkah: sapa (lawan bicara siap mendengar) ---------- */
  async function langkahSapa() {
    var a = st.a;
    arahan(U.fmt(STR.arahan.sapa, { n: NAMA_INGGRIS(a.lawan) }), 'senang');
    rePose(a.lawan, { ekspresi: 'penasaran' });
    await bicara(a.lawan, a.panggil);
  }

  /* ---------- langkah: panggil orang dewasa yang sibuk (brief 6b F) ---------- */
  async function langkahPanggil() {
    var a = st.a, teks = 'Excuse me, ' + NAMA_INGGRIS(a.lawan) + '.';
    $('pt-papan').innerHTML = ''; $('pt-baki').innerHTML = '';
    var k = buatKartu(teks, 'pembuka', 0);
    $('pt-baki').appendChild(k);
    st.fase = 'panggil'; segarPapan();
    arahan(U.fmt(STR.arahan.panggil, { n: NAMA_INGGRIS(a.lawan) }), 'senang');
    UI.idle.atur(function () { return k; });
    await tunggu('panggil');
    UI.sembunyiTangan(true); Aud.sfx('good');
    catat('sopan', true);
    await langkahUcap(teks);
    $('pt-papan').innerHTML = '';
    rePose(a.lawan, { cermin: a.tokoh[a.lawan] > 760, ekspresi: 'penasaran' }); Aud.sfx('pilih');
    await bicara(a.lawan, a.panggil);
  }

  /* ---------- langkah: mengembalikan barang (L2 adegan 5) ---------- */
  async function langkahKembalikan() {
    var a = st.a, K = a.kembalikan, coba = 0;
    arahan(U.fmt(STR.arahan.kembalikan, { n: NAMA_INGGRIS(K.kepada) }), 'senang');
    for (;;) {
      $('pt-papan').innerHTML = ''; $('pt-baki').innerHTML = '';
      U.shuffle(U.rng(st.no + coba), K.kartu.slice()).forEach(function (t, i) { $('pt-baki').appendChild(buatKartu(t, 'penutup', i)); });
      st.fase = 'kembalikan'; segarPapan();
      UI.idle.atur(function () { var b = Array.prototype.filter.call($('pt-baki').querySelectorAll('.kartu'), function (x) { return x.dataset.teks === K.kartu[kartuPapan().length]; })[0]; return b || $('pt-baki').querySelector('.kartu'); });
      await tunggu('kembalikan');
      if (teksPapan().join('|') === K.kartu.join('|')) break;
      coba++; st.fase = 'periksa'; Aud.sfx('bad'); Save.catatMis('kembaliUrut');
      await tg(UI.goyang($('pt-papan')));
      arahan(STR.arahan.kembaliUrut, 'berpikir');
      await jeda(900);
    }
    UI.sembunyiTangan(true); Aud.sfx('good');
    catat('sopan', coba === 0);
    if (coba) st.salahAdegan = true;
    await langkahUcap(K.kartu.join(' '));
    st.pegang.soki = null; st.pegang[K.kepada] = K.benda; rePose('soki', {}); rePose(K.kepada, { ekspresi: 'senang' }); Aud.sfx('pop');
    $('pt-papan').innerHTML = '';
    await bicara(K.kepada, a.balasan || 'You\'re welcome!');
  }

  /* ---------- langkah: rakit kalimat ---------- */
  function sasaran() { return { aksi: [st.a.aksi].concat(st.a.aksiJuga || []), aksiLain: st.a.aksiSalah }; }
  function reaksiUntuk(aksi) {
    var r = st.a.reaksi || {}, k = Object.keys(r).filter(function (x) { return Izin.kata(x).join(' ') === aksi; })[0];
    return k ? r[k] : 'Hmm? I don\'t understand.';
  }
  async function langkahRakit() {
    var a = st.a, coba = 0, awalPola = null, awalAksi = null;
    if (st.fase !== 'angkat') siapkanKartu();
    st.fase = 'rakit'; segarPapan();
    if (st.dipandu) tunjukBerikut();
    UI.idle.atur(function () { var u = kartuBenar(); var p = kartuPapan(); for (var i = 0; i < u.length; i++) if (p[i] !== u[i]) return u[i].parentNode === $('pt-baki') ? u[i] : $('pt-papan'); return $('pt-siap'); });
    for (;;) {
      await tunggu('rakit');
      var h = Izin.periksa(teksPapan(), sasaran());
      var tataBahasa = h.ok || h.kode === 'aksi';
      if (awalPola === null) { awalPola = tataBahasa; awalAksi = h.ok; }
      if (h.ok) break;
      coba++;
      st.fase = 'periksa';
      Save.catatMis(h.kode);
      Aud.sfx('bad');
      await tg(UI.goyang($('pt-papan')));
      if (h.kode === 'aksi') {
        /* kalimat benar tata bahasanya tetapi salah makna: diucapkan, lalu lawan bicara bereaksi wajar (brief keputusan 7) */
        var kal = teksKalimat(teksPapan());
        await bicara('soki', kal);
        await bicara(a.lawan, reaksiUntuk(h.aksi));
        hapusBalon('soki');
        kartuPapan().forEach(function (k) { if (k.dataset.peran !== 'inti') $('pt-baki').appendChild(k); });
      } else if (h.kode === 'perintah') {
        /* kalimat perintah benar tata bahasanya: diucapkan, lawan bicara meminta dengan sopan (brief 6b C) */
        var pr = teksPapan().join(' ');
        await bicara('soki', pr.charAt(0).toUpperCase() + pr.slice(1) + '!');
        rePose(a.lawan, { ekspresi: 'cemas' });
        await bicara(a.lawan, window.REAKSI_PERINTAH || 'Hmm... Ask nicely, please.');
        rePose(a.lawan, { ekspresi: 'senang' });
        hapusBalon('soki');
        kartuPapan().forEach(function (k) { $('pt-baki').appendChild(k); });
      } else if (h.kode === 'bentuk' || h.kode === 'lend' || h.kode === 'pleaseGanda' || h.kode === 'pleaseLetak' || h.kode === 'excuseTengah') {
        var buang = kartuPapan().filter(function (k) { var t = k.dataset.teks.toLowerCase(); return /ing\b/.test(t) || /^to /.test(t) || t === 'lend' || t === 'please' || /^excuse/.test(t); }).pop();
        if (buang) { Aud.sfx('pluk'); $('pt-baki').appendChild(buang); }
      } else if (h.kode !== 'belumLengkap' && h.kode !== 'kosong') {
        kartuPapan().forEach(function (k) { $('pt-baki').appendChild(k); });
        Aud.sfx('pluk');
      }
      st.fase = 'rakit'; segarPapan();
      if (h.kode === 'aksi') hapusBalon();
      var vb = (a.pecah && a.pecah[0]) || a.aksi.split(' ')[0];
      petunjuk(h.kode, coba, { v: vb, s: a.bentukSalah || vb.replace(/^(\w+)/, '$1ing') });
      if (coba >= 2) kartuBenar().forEach(function (k) { k.classList.add('sorot-kartu'); });
      if (coba >= 3) {
        /* salah ke-3: Kak Ayu mencontohkan, lalu lanjut (dihitung belum tepat) */
        st.skor.petunjuk3++;
        arahan(STR.arahan.contoh, 'senang');
        kartuPapan().forEach(function (k) { $('pt-baki').appendChild(k); });
        var urut = kartuBenar();
        for (var i = 0; i < urut.length; i++) { await jeda(350); $('pt-papan').appendChild(urut[i]); Aud.sfx('krek'); segarPapan(); }
        await jeda(400);
        break;
      }
    }
    st.fase = 'periksa'; $('pt-siap').disabled = true;
    Array.prototype.forEach.call(document.querySelectorAll('.sorot-kartu'), function (k) { k.classList.remove('sorot-kartu'); });
    UI.sembunyiTangan(true);
    catat('pola', !!awalPola); catat('aksi', !!awalAksi);
    if (!awalPola || !awalAksi) st.salahAdegan = true;
    var hasil = Izin.periksa(teksPapan(), sasaran());
    Aud.sfx('good'); UI.lompat($('pt-papan'));
    if (Izin.ekstraSopan(hasil, a.dewasa)) {
      Save.data.ekstraSopan++; tambahKancing(3);
      var e = U.h('div', 'ekstra', UI.esc(U.fmt(STR.ekstraSopan, { n: 3 })));
      e.style.left = '440px'; e.style.top = '450px'; root.appendChild(e);
      setTimeout(function () { e.remove(); }, 1600);
    }
    return teksKalimat(teksPapan());
  }

  /* ---------- langkah: ucapkan lewat Soki ---------- */
  async function langkahUcap(kalimat) {
    /* masalahnya sudah dijawab kalimat: gelembung pikiran diganti balon bicara Soki */
    st.butuh = null; renderGelembung();
    arahan(STR.arahan.dengarSoki, 'senang');
    var t0 = performance.now();
    await bicara('soki', kalimat);
    var durasi = (performance.now() - t0) / 1000;
    var perlu = U.TEST ? 0.3 : Math.max(0.7, Math.min(4, durasi * 0.6));
    if (Save.data.settings.mik && !Mik.aktif() && !document.hidden) Mik.nyalakan();
    balon('soki', kalimat);
    arahan(Mik.aktif() ? STR.arahan.giliranMik : STR.arahan.giliran, 'senang');
    var m = $('pt-mulut');
    m.disabled = false; m.classList.add('berdenyut');
    if (st.dipandu) UI.tunjuk(m, { fy: 0.5 });
    if (document.body.classList.contains('kibor') || Stage.el.classList.contains('kibor')) UI.fokus(m);
    UI.idle.atur(function () { return m; });
    st.ucap = { progres: 0, perlu: perlu, gagal: 0, kata: kalimat.split(/\s+/).length, lewatMik: false };
    await tunggu('ucap');
    m.disabled = true; m.classList.remove('berdenyut'); m.classList.remove('ditekan');
    var lewati = st.ucap.lewati, tombolLewati = $('pt-lewati');
    if (tombolLewati) tombolLewati.remove();
    if (lewati) st.skor.ucapSemua = false; else Save.data.ucap[st.ucap.lewatMik ? 'mik' : 'tombol']++;
    st.ucap = null; st.tahan = false;
    UI.sembunyiTangan(true);
    if (lewati) { aturCincin(0); hapusTanda(); }
    else await pujiUcap(m);
    hapusBalon('soki');
  }
  /* umpan balik sesudah murid menirukan kalimat (masukan kurator): cincin penuh hijau, semua kata bergaris bawah,
     tanda "Kalimat lengkap!", partikel, penonton bertepuk, dan pujian Kak Ayu. Lafal tidak dinilai. */
  async function pujiUcap(m) {
    var c = $('pt-cincin');
    aturCincin(1); c.classList.add('selesai');
    sorotKata('soki', 999);
    Aud.sfx('good'); Aud.sfx('tepuk', 0.7);
    st.ooh = 0.6; st.tepuk = 0.9;
    UI.ledak(m.offsetLeft + m.offsetWidth / 2, m.offsetTop + m.offsetHeight / 2, 16);
    UI.lompat(m); UI.lompat($('balon-soki'));
    tanda(STR.tanda.ucapSelesai, 'kanan benar', 'centang');
    st.pujiKe = (st.pujiKe || 0) % 3 + 1;
    arahan(STR.arahan['pujiUcap' + st.pujiKe], 'senang');
    await jeda(1200);
    c.classList.remove('selesai'); aturCincin(0); hapusTanda();
  }
  /* tanda kecil di dekat tombol: 'kiri' (Dengar lagi, Pelan) atau 'kanan' (Tombol Mulut). ms = hilang sendiri */
  function tanda(teks, cls, ikon, ms) {
    hapusTanda();
    var el = U.h('div', 'tanda-tombol ' + cls, UI.ikon(ikon, 32, /benar/.test(cls) ? '#FFFFFF' : '#3A2316') + '<span data-cek="tanda tombol">' + UI.esc(teks) + '</span>');
    el.id = 'pt-tanda'; el.setAttribute('role', 'status');
    root.appendChild(el);
    if (!UI.kurangi) Tween.run(220, function (e) { el.style.scale = (0.7 + 0.3 * e).toFixed(3); }, Ease.easeOutBack);
    if (ms) Tween.wait(ms).then(function () { el.remove(); });
    return el;
  }
  function hapusTanda() { var e = $('pt-tanda'); if (e) e.remove(); }
  function aturCincin(k) {
    var c = $('pt-cincin-isi'); if (!c) return;
    c.setAttribute('stroke-dasharray', (2 * Math.PI * 66 * Math.max(0, Math.min(1, k))).toFixed(1) + ' 999');
  }
  function lepasMulut() {
    st.tahan = false; $('pt-mulut').classList.remove('ditekan');
    var u = st.ucap;
    if (!u || st.fase !== 'ucap' || u.progres >= 1 || u.progres === 0) return;
    u.gagal++; u.progres = 0; aturCincin(0);
    sorotKata('soki', -1);
    Aud.sfx('pluk'); UI.goyang($('pt-mulut'));
    tanda(STR.tanda.ucapKurang, 'kanan', 'mulut', 1800);
    arahan(STR.arahan.belumHabis, 'berpikir');
    if (Save.data.settings.santai && !$('pt-lewati')) {
      var l = Input.button('<span class="label-tombol">' + UI.esc(STR.tombol.lewati) + '</span>', 'kedua', function () { if (st.ucap) { st.ucap.lewati = true; l.remove(); if (st.tunggu) st.tunggu(true); } },
        { id: 'lewati', x: Stage.hp ? 1010 : 1010, y: Stage.hp ? 268 : 350, w: 170, h: 76 });
      l.id = 'pt-lewati';
      root.appendChild(l);
    }
  }

  /* ---------- langkah: dengar jawaban dan bertindak ---------- */
  async function langkahJawab() {
    var a = st.a, teks = a.jawaban.teks, jenis = Izin.tafsir(teks), benar = Izin.TINDAKAN[jenis];
    var lampuDulu = a.tindakan === 'otomatis' || Save.tingkat('paham-jawaban') <= 1 || st.dipandu;
    arahan(U.fmt(a.tindakan === 'otomatis' ? STR.arahan.jawabOtomatis : STR.arahan.jawab, { n: NAMA_INGGRIS(a.lawan) }), 'senang');
    await bicara(a.lawan, teks);
    if (lampuDulu) nyalakanLampu(jenis);
    if (a.tindakan === 'otomatis') { await jeda(500); return jenis; }
    tampilTindakan(true);
    var tb = document.querySelector('[data-id="tindakan-' + benar + '"]');
    if (st.dipandu) UI.tunjuk(tb, { fy: 0.5 });
    UI.idle.atur(function () { return tb; });
    var coba = 0;
    for (;;) {
      var pil = await tunggu('jawab');
      if (pil === benar) break;
      coba++; Aud.sfx('bad'); Save.catatMis('jawab-' + jenis);
      st.fase = 'periksa';
      /* balasan lawan bicara sesuai jawabannya sendiri: boleh = dorongan, tunggu = minta menunggu, tidak = mengulang penolakan */
      if (pil === 'lakukan') {
        rePose('soki', { kanan: 'pegang', ekspresi: 'cemas' });
        await bicara(a.lawan, jenis === 'tunggu' ? 'Please wait.' : /^sorry/i.test(teks) ? 'Hey, I said sorry.' : 'Hey, I said no.');
        rePose('soki', { kanan: 'turun' });
      } else if (jenis === 'boleh') {
        await bicara(a.lawan, a.jawaban.dorong || 'Go ahead!');
      } else if (jenis === 'tidak') {
        await bicara(a.lawan, 'Sorry, you can\'t.');
      } else {
        await bicara(a.lawan, 'Just wait a minute.');
      }
      if (coba >= 3) {
        /* salah ke-3: Kak Ayu mencontohkan tindakan yang tepat, lalu lanjut; adegan diulang di akhir level (soal serupa) */
        st.skor.petunjuk3++;
        arahan(U.fmt(STR.arahan.contohTindakan, { j: STR.buku.kelompok[jenis], t: STR.tombol[benar] }), 'senang');
        nyalakanLampu(jenis); tb.classList.add('berdenyut'); UI.tunjuk(tb, { fy: 0.5 });
        await jeda(1800);
        tb.classList.add('ditekan'); Aud.sfx('click'); await jeda(200); tb.classList.remove('ditekan');
        break;
      }
      petunjuk(jenis, coba, { a: (teks.match(/^[^.!?]*[.!?]/) || [teks])[0] });
      if (coba >= 2) { tb.classList.add('berdenyut'); nyalakanLampu(jenis); }
    }
    tb.classList.remove('berdenyut');
    tampilTindakan(false); UI.sembunyiTangan(true);
    nyalakanLampu(jenis);
    Aud.sfx('good');
    catat('paham-jawaban', coba === 0);
    if (coba) st.salahAdegan = true;
    rePose('soki', { ekspresi: 'senang' });
    if (jenis === 'tunggu' && a.lanjut) {
      var sekolah = a.latar === 'kelas';
      arahan(sekolah ? STR.arahan.tungguBel : STR.arahan.tungguSabar, 'senang');
      await jeda(1100);
      if (sekolah) Aud.sfx('bel');
      if (a.sesudahTunggu === 'kenyang') { st.kenyang = true; aturProperti(); Aud.sfx('pop'); }
      await jeda(500);
      await bicara(a.lawan, a.lanjut);
      nyalakanLampu('boleh');
    }
    return jenis;
  }

  /* ---------- akibat, penutup, tepuk ---------- */
  async function akibat() {
    var a = st.a;
    hapusBalon(); st.butuh = null; renderGelembung();
    if (a.akibat === 'masuk') {
      st.pintuBuka = true; aturProperti(); Aud.sfx('pintu');
      var p = pintuRect();
      await tg(gerakkan('soki', { dx: p.x + p.w / 2 - st.tokoh.soki }, 650, Ease.easeInOutCubic));
      await tg(gerakkan('soki', { op: 0 }, 300, Ease.easeOutQuad));
    } else if (a.akibat === 'duduk') {
      st.tas = false; aturProperti(); Aud.sfx('pop');
      await tg(gerakkan('soki', { dx: a.kursi.x - st.tokoh.soki, dy: 34 }, 700, Ease.easeInOutCubic));
    } else if (a.akibat === 'keluar') {
      rePose('soki', { kiri: 'lambai' });
      await tg(gerakkan('soki', { dx: -st.tokoh.soki - 140 }, 900, Ease.easeInOutCubic));
    } else if (a.akibat === 'tanya') {
      await bicara('soki', a.tanya[0]);
      await bicara(a.lawan, a.tanya[1]);
    } else if (a.akibat === 'terima') {
      if (st.pegang[a.lawan] === a.benda) st.pegang[a.lawan] = null;
      st.diambil[a.benda] = true; st.pegang.soki = a.benda;
      rePose(a.lawan, {}); rePose('soki', { ekspresi: 'senang' }); aturProperti(); Aud.sfx('pop');
      await jeda(500);
    } else if (a.akibat === 'keadaan' || a.akibat === 'minum') {
      terapkanKeadaan(a.sesudah);
      if (a.akibat === 'minum') { st.pegang.soki = 'botol'; rePose('soki', { ekspresi: 'senang' }); }
      await jeda(700);
    } else if (a.akibat === 'cuci') {
      await tg(gerakkan('soki', { dx: -st.tokoh.soki - 140 }, 800, Ease.easeInOutCubic));
      terapkanKeadaan(a.sesudah);
      await jeda(500);
      await tg(gerakkan('soki', { dx: 0 }, 800, Ease.easeInOutCubic));
      UI.ledak(posX('soki'), 300, 10);
    } else if (a.akibat === 'gabung') {
      var dekat = st.tokoh[a.lawan] + (st.tokoh[a.lawan] < st.tokoh.soki ? 170 : -170);
      await tg(gerakkan('soki', { dx: dekat - st.tokoh.soki }, 700, Ease.easeInOutCubic));
    } else if (a.akibat === 'antre') {
      await langkahAntre();
    } else if (a.akibat === 'foto') {
      await kilatFoto();
    } else if (a.akibat === 'elus') {
      rePose('oyen', { ekspresi: 'senang' }); rePose('soki', { kanan: 'pegang', ekspresi: 'bangga' }); Aud.sfx('ooh'); st.ooh = 1;
      UI.ledak(posX('oyen'), 330, 8);
      await jeda(900);
      rePose('soki', { kanan: 'turun' });
    } else if (a.akibat === 'pr') {
      arahan(STR.arahan.pr, 'senang');
      await jeda(1000);
    }
    if (a.mini) await langkahMini(a.mini);
  }
  function terapkanKeadaan(ubah) {
    if (!st.keadaan || !ubah) return;
    for (var n in ubah) st.keadaan[n] = ubah[n];
    aturProperti(); rePose('soki', { ekspresi: 'senang' });
    Aud.sfx(ubah.jendela ? 'pintu' : 'pop');
  }

  /* ---------- aksi kecil sesudah dikabulkan: lempar bola, tumpuk pasir, susun balok ---------- */
  async function langkahMini(m) {
    var a = st.a, g = geo(), area = U.h('button', 'area-ketuk sorot-area'), x, y = g.oy + g.oh * 0.42, w = 200;
    if (m.jenis === 'lempar') x = (posX('soki') + posX(a.lawan)) / 2;
    else { var q = (a.properti || []).filter(function (p) { return p.jenis === (m.jenis === 'pasir' ? 'pasir' : 'benda'); })[0]; x = q ? q.x + (q.w || 0) / 2 : 640; }
    area.type = 'button'; area.dataset.id = 'mini'; area.setAttribute('aria-label', STR.ikon.mini);
    area.style.left = (x - w / 2) + 'px'; area.style.top = y + 'px'; area.style.width = w + 'px'; area.style.height = (g.papan - y) + 'px';
    $('pt-area').appendChild(area);
    arahan(STR.arahan[m.jenis], 'senang');
    UI.idle.atur(function () { return area; });
    var sisa = m.n;
    area.addEventListener('click', function () {
      if (st.fase !== 'mini' || sisa <= 0) return;
      sisa--; Aud.sfx('pop'); UI.lompat(area);
      if (m.jenis === 'pasir') { st.pasir = m.n - sisa; aturProperti(); }
      else if (m.jenis === 'balok') { st.balok = m.n - sisa; aturProperti(); }
      else { UI.ledak(x, y + 40, 6); rePose('soki', { kanan: sisa % 2 ? 'angkat' : 'turun' }); }
      if (sisa <= 0 && st.tunggu) st.tunggu(true);
    });
    await tunggu('mini');
    area.remove(); UI.sembunyiTangan(true);
    rePose('soki', { kanan: 'turun', ekspresi: 'bangga' });
    Aud.sfx('sorak');
    await jeda(400);
  }

  /* ---------- antrean ayunan (brief 6b G) ---------- */
  async function langkahAntre() {
    var a = st.a, A = a.antre, depan = A.depan[0], ayun = (a.properti || []).filter(function (p) { return p.jenis === 'ayunan'; })[0], g = geo();
    var lama = U.TEST ? 500 : Save.data.settings.santai ? 3000 : 4500;
    arahan(STR.arahan.antre, 'senang');
    await tg(gerakkan('soki', { dx: st.tokoh[depan] - 150 - st.tokoh.soki }, 900, Ease.easeInOutCubic));
    var area = U.h('button', 'area-ketuk');
    area.type = 'button'; area.dataset.id = 'ayunan'; area.setAttribute('aria-label', STR.ikon.ayunan);
    area.style.left = (ayun.x - 90) + 'px'; area.style.top = (g.papan - 250) + 'px'; area.style.width = '180px'; area.style.height = '250px';
    var ditegur = false;
    area.addEventListener('click', function () {
      if (st.fase !== 'antre' || ditegur) return;
      ditegur = true; Aud.sfx('bad'); Save.catatMis('serobot'); st.salahAdegan = true;
      bicara(A.pemakai, 'Hey! Wait for your turn.').catch(function () { });
      arahan(STR.arahan.serobot, 'berpikir');
      setTimeout(function () { ditegur = false; }, 2000);
    });
    $('pt-area').appendChild(area);
    st.fase = 'antre';
    await jeda(lama);
    /* pemakai turun, yang di depan naik ke ayunan */
    await tg(gerakkan(A.pemakai, { dx: 260, op: 0 }, 700, Ease.easeInOutCubic));
    st.sembunyi[A.pemakai] = true;
    await tg(gerakkan(depan, { dx: ayun.x - st.tokoh[depan] }, 700, Ease.easeInOutCubic));
    await tg(gerakkan('soki', { dx: st.tokoh[depan] - st.tokoh.soki }, 700, Ease.easeInOutCubic));
    await jeda(lama);
    await tg(gerakkan(depan, { dx: ayun.x - st.tokoh[depan] + 260, op: 0 }, 700, Ease.easeInOutCubic));
    area.remove();
    await bicara(depan, 'Your turn, Soki!');
    arahan(STR.arahan.giliranSoki, 'bangga');
    await tg(gerakkan('soki', { dx: ayun.x - st.tokoh.soki }, 700, Ease.easeInOutCubic));
    Aud.sfx('sorak'); st.ooh = 1;
    await jeda(900);
  }

  /* ---------- kamera flanel: kilat, foto masuk Album Pentas (data, bukan gambar) ---------- */
  async function kilatFoto() {
    var k = U.h('div', 'kilat-foto'); root.appendChild(k);
    Aud.sfx('pop');
    await tg(Tween.run(UI.kurangi ? 120 : 420, function (e) { k.style.opacity = String(1 - e); }, Ease.easeOutQuad));
    k.remove();
    Save.tambahAlbum({ jenis: 'foto', tokoh: st.a.lawan, adegan: st.a.id });
    arahan(STR.arahan.foto, 'bangga');
    await jeda(700);
  }

  /* ---------- lelucon Comot L2 dan L4: mencaplok krayon, merebut bola ---------- */
  async function gagCaplok() {
    var a = st.a, korban = a.lawan, benda = st.pegang[korban];
    st.tokoh.comot = 1060; st.pose.comot = { ekspresi: 'rakus', cermin: true };
    await muncul('comot');
    await tg(gerakkan('comot', { dx: posX(korban) + 170 - 1060 }, 800, Ease.easeInOutCubic));
    Aud.sfx('hap'); st.pegang[korban] = null; st.pegang.comot = benda; rePose('comot', {}); rePose(korban, { ekspresi: 'kaget' });
    Aud.sfx('ooh'); st.ooh = 1.2;
    await bicara(korban, a.gag === 'caplok' ? 'Hey! That\'s my crayon!' : 'Hey, Comot! Ask first, please.');
    rePose('comot', { ekspresi: 'malu' });
    await bicara('comot', 'Oops. Sorry!');
    st.pegang.comot = null; st.pegang[korban] = benda; rePose('comot', {}); rePose(korban, { ekspresi: 'senang' }); Aud.sfx('pop');
    await tg(gerakkan('comot', { dy: 360 }, 600, Ease.easeOutCubic));
    hapusBalon(); st.sembunyi.comot = true; renderPanggung();
  }
  async function outroAntreComot() {
    st.tokoh.comot = 260; st.pose.comot = { ekspresi: 'senang' };
    await muncul('comot');
    arahan(STR.arahan.antreComot, 'bangga');
    await bicara('comot', 'I can wait for my turn!');
    await jeda(400);
  }
  async function langkahPenutup() {
    var a = st.a;
    $('pt-papan').innerHTML = ''; $('pt-baki').innerHTML = '';
    $('pt-baki').appendChild(buatKartu(a.penutup, 'penutup', 0));
    st.fase = 'penutup'; segarPapan();
    arahan(STR.arahan.penutup, 'senang');
    var k = $('pt-baki').querySelector('.kartu');
    if (st.dipandu) UI.tunjuk(k, { fy: 0.5 });
    UI.idle.atur(function () { return k; });
    await tunggu('penutup');
    UI.sembunyiTangan(true); Aud.sfx('good');
    catat('sopan', true);
    await bicara('soki', a.penutup);
    await bicara(a.lawan, a.balasan || 'You\'re welcome!');
  }
  function tambahKancing(n) {
    var dari = Save.data.kancing;
    Save.data.kancing += n; st.kancingDapat += n;
    var el = $('pt-kancing-nilai');
    if (el) { UI.lompat($('pt-kancing')); UI.hitungNaik(el, dari, Save.data.kancing, String, 520); }
    Aud.sfx('kancing');
  }
  async function tepuk() {
    var a = st.a, x = st.tokoh.soki != null ? posX('soki') : 640;
    UI.idle.atur(null);
    arahan(STR.arahan.tepuk, 'bangga');
    Aud.sfx('tepuk', 1.4); st.tepuk = 1.6;
    UI.ledak(Math.max(200, Math.min(1080, x)), 260, 16);
    if (Save.data.penonton < 60) { Save.data.penonton++; st.penontonDapat++; $('pt-penonton-nilai').textContent = Save.data.penonton; UI.lompat($('pt-penonton')); }
    tambahKancing(a.kancing || 10);
    Save.save();
    await jeda(1300);
  }

  /* ---------- tirai antaradegan ---------- */
  function tirai(tutup) {
    var g = geo(), kiri = $('pt-tirai-kiri'), kanan = $('pt-tirai-kanan');
    [kiri, kanan].forEach(function (t) { t.style.top = g.oy + 'px'; t.style.height = g.oh + 'px'; });
    kiri.style.left = g.ox + 'px';
    Aud.sfx('tirai');
    return tg(Tween.run(UI.kurangi ? 120 : 320, function (e) {
      var k = tutup ? e : 1 - e, w = Math.round(g.ow / 2 * k);
      kiri.style.width = w + 'px'; kanan.style.width = w + 'px'; kanan.style.left = (g.ox + g.ow - w) + 'px';
      kiri.style.display = kanan.style.display = w > 0 ? '' : 'none';
    }, Ease.easeInOutCubic));
  }

  /* ---------- satu adegan utuh ---------- */
  /* ronde berikutnya dalam satu adegan: kunci satu kali (lelucon, ketuk, pilih, akibat, penutup) tidak ikut terbawa */
  var SEKALI = ['gag', 'ketuk', 'angkat', 'pilih', 'panggilSibuk', 'hook', 'penutup', 'balasan', 'akibat', 'benda', 'mini', 'lanjut', 'sesudah', 'sesudahTunggu', 'kembalikan', 'antre', 'outro', 'varian', 'ronde', 'arahanRonde'];
  function daftarRonde(a) {
    var hasil = [a], lalu = a;
    (a.ronde || []).forEach(function (r) {
      var b = {}, n;
      for (n in lalu) if (SEKALI.indexOf(n) < 0) b[n] = lalu[n];
      for (n in r) b[n] = r[n];
      hasil.push(b); lalu = b;
    });
    return hasil;
  }
  function gabung(a, v) { var b = {}, n; for (n in a) b[n] = a[n]; for (n in v) b[n] = v[n]; return b; }

  async function mainkan(a, no) {
    if (a.jenis && Pentas.jenis[a.jenis]) { await Pentas.jenis[a.jenis](a, no); return; }
    st.a = a; st.no = no; st.salahAdegan = false; st.lampu = null; st.pintuBuka = false; st.pintuGetar = false; st.tas = !!(a.kursi && a.kursi.tas);
    st.tokoh = {}; st.pose = {}; st.gerak = {}; st.sembunyi = {}; st.diBalikPintu = null; st.butuh = a.kebutuhan || null; st.butuhDi = a.butuhDi || null; st.fase = 'tampil';
    st.keadaan = a.keadaan ? gabung(a.keadaan, {}) : null; st.pegang = gabung(a.pegang || {}, {}); st.diambil = {}; st.kenyang = false; st.pasir = 0; st.balok = 0;
    Object.keys(a.tokoh).forEach(function (k) { st.tokoh[k] = a.tokoh[k]; st.pose[k] = { ekspresi: 'senang', cermin: k !== 'soki' && a.tokoh[k] > 760 }; });
    /* orang dewasa yang sibuk membelakangi Soki sampai dipanggil */
    if (a.panggilSibuk) st.pose[a.lawan].cermin = !(a.tokoh[a.lawan] > 760);
    if (a.hook) st.sembunyi.soki = true;
    if (st.tokoh.soki != null && a.kebutuhan) st.pose.soki.ekspresi = a.kebutuhan === 'toilet' ? 'cemas' : 'penasaran';
    st.dipandu = !!a.hook && !Save.data.hook;
    $('pt-papan').innerHTML = ''; $('pt-baki').innerHTML = ''; $('pt-area').innerHTML = ''; hapusBalon(); tampilTindakan(false);
    $('pt-siap').disabled = true;
    renderPanggung();
    await tirai(false);
    if (!a.hook && !Save.data.tipBuku) await tipBuku();
    if (a.hook) { arahan(STR.arahan.hookBuka, 'senang'); await jeda(300); }
    /* sesudah video pembuka yang utuh, Comot sudah menerobos pintu di video */
    if (a.gag === 'terobos' && !st.sesudahVideo) await gagTerobos();
    st.sesudahVideo = false;
    if (a.hook) await muncul('soki');
    if (a.gag === 'kabur') await gagKabur();
    if (a.gag === 'caplok' || a.gag === 'rebut') await gagCaplok();
    if (a.kembalikan) await langkahKembalikan();
    else {
      var ronde = daftarRonde(a);
      for (var r = 0; r < ronde.length; r++) {
        st.a = ronde[r];
        if (r > 0) {
          hapusBalon(); nyalakanLampu(null); st.lampu = null; aturLampuMati();
          st.butuh = st.a.kebutuhan || null; renderGelembung();
          arahan(STR.arahan[st.a.arahanRonde] || STR.arahan.ulang, 'berpikir');
          await jeda(900);
        }
        if (st.a.ketuk) await langkahKetuk();
        if (st.a.angkat) await langkahAngkat();
        if (st.a.pilih) await langkahPilih();
        if (st.a.panggilSibuk) await langkahPanggil();
        else if (!st.a.ketuk && !st.a.angkat && !st.a.pilih && st.a.panggil) await langkahSapa();
        var kalimat = await langkahRakit();
        await langkahUcap(kalimat);
        await langkahJawab();
        hapusBalon();
        await akibat();
        if (st.a.penutup) await langkahPenutup();
      }
      st.a = a;
    }
    if (a.outro === 'antreComot' && !st.ulangMode) await outroAntreComot();
    await tepuk();
    if (a.hook) { Save.data.hook = true; Save.save(); st.dipandu = false; }
    if (st.salahAdegan && !st.ulangMode && !a.hook) st.ulang.push(a);
    await tirai(true);
  }

  async function main() {
    var L = st.L, akhir = L.adegan.filter(function (x) { return x.jenis === 'finale'; }), isi = L.adegan.filter(function (x) { return x.jenis !== 'finale'; });
    for (var i = 0; i < isi.length; i++) await mainkan(isi[i], i + 1);
    /* Ulang Adegan: paling banyak 2 adegan yang salah di percobaan pertama, diulang di akhir level dengan varian (brief bagian 6) */
    st.ulangMode = true;
    var ulang = st.ulang.slice(0, 2);
    for (var j = 0; j < ulang.length; j++) await mainkan(ulang[j].varian ? gabung(ulang[j], ulang[j].varian) : ulang[j], L.adegan.indexOf(ulang[j]) + 1);
    st.ulangMode = false;
    /* finale Pentas Besar sesudah Ulang Adegan */
    for (var f = 0; f < akhir.length; f++) await mainkan(akhir[f], L.adegan.length);
    await tungguSuara(15000);
    selesai();
  }
  /* sekali, di awal adegan pertama sesudah hook: Kak Ayu memperkenalkan tombol Buku Naskah sambil tangan penunjuk menunjuknya */
  async function tipBuku() {
    Save.data.tipBuku = true; Save.save();
    var b = root.querySelector('[data-id="buku"]'), r = b.getBoundingClientRect(), p = Stage.toLocal(r.left + r.width * 0.35, r.top + r.height * 0.75);
    b.classList.add('berdenyut');
    arahan(STR.arahan.tipBuku, 'senang');
    UI.tunjuk(p, { bawah: false, sumber: 'tip' });
    await jeda(2800);
    await tungguSuara(8000);
    b.classList.remove('berdenyut');
    UI.sembunyiTangan(true);
  }
  /* pindah layar memotong suara (Voice.stop): kalimat terakhir (penutup, sorak, arahan) diucapkan sampai habis dulu.
     Ditunggu lewat Tween.wait, jadi waktu tidak berjalan saat Jeda; maks menjaga agar suara yang macet tidak mengunci layar. */
  async function tungguSuara(maks) {
    for (var t = 0; t < maks && (Voice.sibuk() || Voice.tertahan.length); t += 100) await jeda(100);
    if (t > 0) await jeda(300);
  }
  function selesai() {
    var r = st.skor.langkah ? st.skor.benar / st.skor.langkah : 1, santai = Save.data.settings.santai;
    var bintang = r >= 0.9 && (st.skor.ucapSemua || santai) ? 3 : r >= 0.7 ? 2 : 1;
    var kartuBaru = (st.L.kartuSopan || []).filter(function (i) { return Save.bukaKartu(i); });
    /* kursi penonton terisi 15, 24, 33, 42, 51, 60 sesudah L1-L6 (brief bagian 6) */
    var target = { L1: 15, L2: 24, L3: 33, L4: 42, L5: 51, L6: 60 }[st.L.id] || 6;
    if (Save.data.penonton < target) { st.penontonDapat += target - Save.data.penonton; Save.data.penonton = target; }
    Save.catatLevel(st.L.id, { selesai: true, bintang: bintang, petunjuk3: st.skor.petunjuk3, detik: Math.round((performance.now() - st.mulai) / 1000), santai: santai });
    Save.save();
    Scenes.go('tirai', { level: st.L.id, bintang: bintang, kancing: st.kancingDapat, penonton: st.penontonDapat, kartu: kartuBaru });
  }

  /* ---------- kerangka layar ---------- */
  function bangunHud() {
    var h = U.h('div', '');
    h.innerHTML = '<div class="label-adegan" id="pt-label" data-cek="label adegan"></div>' +
      '<div class="arahan" id="pt-arahan"><span class="avatar">' + Seni.kakAyuKepala(Stage.hp ? 64 : 54) + '</span><span class="teks" id="pt-arahan-teks" aria-live="polite" data-cek="arahan"></span></div>' +
      '<div class="chip" id="pt-penonton" aria-label="' + UI.esc(STR.ikon.penonton) + '">' + UI.ikon('kursi', 38, '#FFF4DF') + '<span id="pt-penonton-nilai">' + Save.data.penonton + '</span></div>' +
      '<div class="chip" id="pt-kancing" aria-label="' + UI.esc(STR.ikon.kancing) + '">' + UI.ikon('kancing', 40, '#FFC53A') + '<span id="pt-kancing-nilai">' + Save.data.kancing + '</span></div>' +
      '<div class="papan-flanel" id="pt-papan" role="group" aria-label="' + UI.esc(STR.ikon.papan) + '"></div>' +
      '<div class="baki" id="pt-baki" role="group" aria-label="' + UI.esc(STR.ikon.baki) + '"></div>' +
      '<div class="baki tindakan" id="pt-tindakan" style="display:none"></div>' +
      '<svg class="cincin-mulut" id="pt-cincin" width="148" height="148" viewBox="0 0 148 148" aria-hidden="true"><circle cx="74" cy="74" r="66" fill="none" stroke="rgba(20,10,6,.45)" stroke-width="10"/>' +
      '<circle id="pt-cincin-isi" cx="74" cy="74" r="66" fill="none" stroke="#FFC53A" stroke-width="10" stroke-linecap="round" stroke-dasharray="0 999" transform="rotate(-90 74 74)"/></svg>' +
      '<div class="chip-mik" id="pt-mik" aria-label="' + UI.esc(STR.ikon.mik) + '">' + UI.ikon('mik', 30, '#FFFFFF') + '</div>' +
      '<div id="pt-area"></div><div id="pt-balon"></div>' +
      '<div class="tirai-transisi" id="pt-tirai-kiri" style="display:none"></div><div class="tirai-transisi" id="pt-tirai-kanan" style="display:none"></div>';
    root.appendChild(h);
    var arahanEl = $('pt-arahan');
    arahanEl.appendChild(UI.tombolIkon('dengar', STR.ikon.dengarInstruksi, function () { if (UI.cekSenyap('id-ID')) return; UI.bacakan(st.arahan, true); }, { id: 'dengar-arahan', ukuran: 34 }));
    root.appendChild(UI.tombolIkon('jeda', STR.ikon.jeda, function () {
      UI.jeda({ ulangi: function () { Scenes.go('pentas', { level: st.L.id }); }, poster: function () { Scenes.go('poster'); }, lanjut: function () { if (Save.data.settings.mik && st && st.fase === 'ucap') Mik.nyalakan(); } });
    }, { id: 'jeda', cls: 'pt-jeda' }));
    root.appendChild(UI.tombolIkon('buku', STR.ikon.buku, function () { UI.buku(); }, { id: 'buku', cls: 'pt-buku' }));
    var siap = Input.button(UI.ikon('centang', 52, '#FFFFFF'), 'utama', function () { if (((st.fase === 'rakit' && kartuPapan().length) || Pentas.siap[st.fase]) && st.tunggu) st.tunggu(true); }, { id: 'siap', aria: STR.ikon.siap });
    siap.id = 'pt-siap'; siap.disabled = true; root.appendChild(siap);
    var dengar = Input.button(UI.ikon('dengar', 46, '#FFFFFF'), 'denim', function () { ulangDengar(false); }, { id: 'dengar-lagi', aria: STR.ikon.dengarLagi });
    dengar.id = 'pt-dengar'; root.appendChild(dengar);
    var pelan = Input.button(UI.ikon('pelan', 46, '#FFFFFF'), 'denim', function () { ulangDengar(true); }, { id: 'dengar-pelan', aria: STR.ikon.pelan });
    pelan.id = 'pt-pelan'; root.appendChild(pelan);
    var m = Input.button(UI.ikon('mulut', 64, '#FFF4DF'), 'mulut', null, { id: 'mulut', aria: STR.ikon.mulut });
    m.id = 'pt-mulut'; m.disabled = true; root.appendChild(m);
    m.addEventListener('pointerdown', function (e) { if (m.disabled || st.fase !== 'ucap') return; st.tahan = true; m.classList.add('ditekan'); UI.sembunyiTangan(true); try { m.setPointerCapture(e.pointerId); } catch (x) { } });
    ['pointerup', 'pointercancel', 'lostpointercapture', 'blur'].forEach(function (t) { m.addEventListener(t, function () { if (st && st.tahan) lepasMulut(); }); });
    /* papan ketik: tahan Spasi atau Enter sama dengan menahan Tombol Mulut */
    m.addEventListener('keydown', function (e) {
      if (e.key !== ' ' && e.key !== 'Enter') return;
      e.preventDefault(); e.stopPropagation();
      if (e.repeat || m.disabled || !st || st.fase !== 'ucap') return;
      st.tahan = true; m.classList.add('ditekan'); UI.sembunyiTangan(true);
    });
    m.addEventListener('keyup', function (e) { if ((e.key === ' ' || e.key === 'Enter') && st && st.tahan) { e.preventDefault(); lepasMulut(); } });
    var tind = $('pt-tindakan');
    [['lakukan', 'utama', 'centang', '#FFFFFF'], ['tunggu', 'tunggu', 'jamPasir', '#3A2316'], ['cari', 'kedua', 'putar', '#3A2316']].forEach(function (t) {
      var b = Input.button(UI.ikon(t[2], Stage.hp ? 52 : 40, t[3]) + '<span class="label-tombol">' + UI.esc(STR.tombol[t[0]]) + '</span>', t[1] + ' alir', function () { if (st.fase === 'jawab' && st.tunggu) st.tunggu(t[0]); }, { id: 'tindakan-' + t[0] });
      tind.appendChild(b);
    });
  }
  /* Dengar lagi / Pelan: kalimat terakhir yang relevan (kalimat Soki saat giliran mengucapkan, jawaban lawan, atau sapaan) */
  function ulangDengar(pelan) {
    if (st.fase === 'ucap' && !st.ucap) return;   // pujian sedang tampil
    if (UI.cekSenyap('en-US')) return;
    var k = null, teks = null, a = st.a;
    if (st.fase === 'ucap' && st.ucap) { k = 'soki'; teks = $('balon-soki') ? $('balon-soki').textContent : null; }
    else if (st.fase === 'jawab') { k = a.lawan; teks = a.jawaban.teks; }
    else if (a) { k = a.lawan; teks = a.panggil; }
    if (!teks) { tanda(STR.tanda.kosong, 'kiri', 'dengar', 1600); return; }
    Voice.stop();
    /* umpan balik tombol (masukan kurator): tombol menyala dan bertanda selama kalimat diputar, lalu ajakan sesudahnya */
    var b = $(pelan ? 'pt-pelan' : 'pt-dengar'), fase = st.fase, ke = st.putarKe = (st.putarKe || 0) + 1;
    $('pt-dengar').classList.remove('memutar'); $('pt-pelan').classList.remove('memutar');
    b.classList.add('memutar');
    var el = tanda(pelan ? STR.tanda.putarPelan : STR.tanda.putar, 'kiri', pelan ? 'pelan' : 'dengar');
    bicara(k, teks, { pelan: pelan }).then(function () {
      if (st.putarKe !== ke) return;
      b.classList.remove('memutar');
      if (!el.parentNode) return;
      if (st.fase !== fase) { el.remove(); return; }
      Aud.sfx('pilih');
      if (fase === 'ucap' && st.ucap) { tanda(STR.tanda.tirukan, 'kiri', 'mulut', 2000); if (!st.tahan) UI.lompat($('pt-mulut')); }
      else tanda(STR.tanda.selesaiPutar, 'kiri', 'centang', 1400);
    }).catch(function () { });
  }

  /* ---------- loop: napas, kedip, mulut, penonton ---------- */
  var kepala = [];
  function update(dt) {
    if (!st || !st.el) return;
    st.waktu += dt;
    var t = st.waktu, g = geo();
    /* mikrofon dibaca tiap bingkai (kalibrasi dan penghalusan), tetapi hanya dipakai saat giliran mengucapkan */
    var mv = Mik.aktif() ? Mik.baca(dt) : (Mik.tiruan || 0);
    if (st.ucap && st.fase === 'ucap') {
      var aktif = st.tahan || mv > 0.15;
      if (aktif) {
        if (!st.tahan) st.ucap.lewatMik = true;
        st.ucap.progres = Math.min(1, st.ucap.progres + dt / st.ucap.perlu);
        aturCincin(st.ucap.progres);
        sorotKata('soki', Math.min(st.ucap.kata - 1, Math.floor(st.ucap.progres * st.ucap.kata)));
        if (st.ucap.progres >= 1 && st.tunggu) { st.tahan = false; st.tunggu(true); }
      }
      st.mulutSoki = st.tahan ? 0.35 + 0.35 * Math.abs(Math.sin(t * 12.5)) : mv;
    } else st.mulutSoki = 0;
    $('pt-mik').classList.toggle('nyala', Mik.aktif());
    Object.keys(st.el).forEach(function (k, n) {
      var e = st.el[k]; if (!e.w || !e.b) return;
      var gr = st.gerak[k] || { dx: 0, dy: 0, op: 1 }, napas = UI.kurangi ? 0 : Math.sin(t * 2.4 + n) * 3;
      e.w.setAttribute('transform', 'translate(' + gr.dx.toFixed(1) + ' ' + (gr.dy + napas).toFixed(1) + ')');
      if (gr.op < 1) e.w.setAttribute('opacity', gr.op.toFixed(2));
      e.kedip -= dt;
      if (e.kedip < 0) { Seni.aturKedip(e.b, true); if (e.kedip < -0.13) { Seni.aturKedip(e.b, false); e.kedip = 2.5 + Math.random() * 3; } }
      var m = 0;
      if (k === 'soki' && st.fase === 'ucap') m = st.mulutSoki;
      else if (st.bicara === k) m = 0.25 + 0.3 * Math.abs(Math.sin(t * 11 + n));
      if (Math.abs((e.m || 0) - m) > 0.01) { Seni.aturMulut(e.b, m); e.m = m; }
    });
    if (st.tepuk > 0) st.tepuk -= dt;
    if (st.ooh > 0) st.ooh -= dt;
    gambarPenonton(t);
  }
  function gambarPenonton(t) {
    var kv = $('pt-kanvas'); if (!kv) return;
    var c = kv.getContext('2d'), condong = st.bicara === 'soki' || (st.fase === 'ucap' && st.tahan) || st.ooh > 0;
    c.clearRect(0, 0, 1280, 90);
    kepala.forEach(function (k) {
      var lompat = st.tepuk > 0 ? Math.abs(Math.sin(t * 9 + k.f)) * 10 : 0, dx = condong ? (640 - k.x) * 0.02 : 0;
      var y = k.y - lompat + (UI.kurangi ? 0 : Math.sin(t * 1.6 + k.f) * 2);
      c.fillStyle = '#2A1422';
      c.beginPath(); c.ellipse(k.x + dx, y + 44, k.r * 1.6, 34, 0, 0, Math.PI * 2); c.fill();
      c.beginPath(); c.arc(k.x + dx, y, k.r, 0, Math.PI * 2); c.fill();
      if (k.g === 1) { c.beginPath(); c.ellipse(k.x + dx + k.r * 0.8, y + 6, 9, 18, 0, 0, Math.PI * 2); c.fill(); }
      if (k.g === 2) { c.beginPath(); c.arc(k.x + dx - k.r * 0.55, y - k.r * 0.7, k.r * 0.45, 0, Math.PI * 2); c.arc(k.x + dx + k.r * 0.55, y - k.r * 0.7, k.r * 0.45, 0, Math.PI * 2); c.fill(); }
      c.strokeStyle = 'rgba(255,197,58,.45)'; c.lineWidth = 3;
      c.beginPath(); c.arc(k.x + dx, y, k.r - 2, Math.PI * 1.15, Math.PI * 1.85); c.stroke();
      if (st.tepuk > 0 && k.g === 0) { c.fillStyle = '#7A4A3A'; c.beginPath(); c.arc(k.x + dx + Math.sin(t * 18 + k.f) * 6, y - k.r - 6, 9, 0, Math.PI * 2); c.fill(); }
    });
  }

  function tata() {
    if (!st || !st.a) return;
    if (st.hpLalu !== Stage.hp) { st.hpLalu = Stage.hp; renderPanggung(); pasKartu($('pt-papan')); pasKartu($('pt-baki')); }
  }

  /* L6 Pentas Besar memakai alat yang sama (js/scenes/pentas-besar.js) */
  window.Pentas = {
    jenis: {}, uji: {}, siap: {},
    st: function () { return st; }, root: function () { return root; },
    renderPanggung: renderPanggung, rePose: rePose, aturProperti: aturProperti, nyalakanLampu: nyalakanLampu, aturLampuMati: aturLampuMati, renderGelembung: renderGelembung,
    bicara: bicara, balon: balon, hapusBalon: hapusBalon, arahan: arahan, tunggu: tunggu, tg: tg, jeda: jeda, catat: catat, petunjuk: petunjuk,
    buatKartu: buatKartu, kartuPapan: kartuPapan, teksPapan: teksPapan, segarPapan: segarPapan, pasKartu: pasKartu, tampilTindakan: tampilTindakan,
    langkahRakit: langkahRakit, langkahUcap: langkahUcap, langkahJawab: langkahJawab, akibat: akibat, langkahPenutup: langkahPenutup,
    tirai: tirai, tepuk: tepuk, muncul: muncul, gerakkan: gerakkan, posX: posX, geo: geo, sk: sk, gabung: gabung, tambahKancing: tambahKancing, $: $,
    NAMA: NAMA_INGGRIS
  };

  Scenes.add('pentas', {
    pakaiMik: true,
    enter: function (r, p) {
      root = r;
      var L = LEVEL.filter(function (x) { return x.id === (p.level || 'L1'); })[0] || LEVEL[0];
      st = {
        diambil: {}, pegang: {}, keadaan: null,
        token: ++TOKEN, L: L, a: null, no: 0, waktu: 0, fase: 'tampil', tunggu: null, tokoh: {}, pose: {}, gerak: {}, sembunyi: {}, el: null,
        skor: { langkah: 0, benar: 0, petunjuk3: 0, ucapSemua: true }, adaptif: {}, ulang: [], ulangMode: false, kancingDapat: 0, penontonDapat: 0,
        tepuk: 0, ooh: 0, tahan: false, ayu: 'senang', mulai: performance.now(), hpLalu: Stage.hp, sesudahVideo: !!p.sesudahVideo
      };
      root.appendChild(U.h('div', 'lapis', '<div id="pt-seni"></div>'));
      var kv = U.h('canvas', 'lapis lapis-tembus');
      kv.id = 'pt-kanvas'; kv.width = 1280; kv.height = 90; kv.style.top = '630px'; kv.style.height = '90px';
      root.appendChild(kv);
      var atas = U.h('div', 'lapis lapis-tembus'); atas.id = 'pt-atas'; root.appendChild(atas);
      bangunHud();
      kepala = [];
      for (var i = 0; i < 26; i++) kepala.push({ x: 18 + i * 48.5 + (i % 3) * 6, y: 62 + (i % 2) * 10, r: 24 + (i * 7 % 10), f: i * 1.7, g: i % 3 });
      Aud.musik('panggung');
      if (Save.data.settings.mik) Mik.nyalakan();
      main().catch(function (e) { if (e !== BATAL) console.error(e); });
    },
    exit: function () { if (st) st.token = -1; Mik.henti(); st = null; kepala = []; },
    update: update,
    tata: tata,
    uji: {
      keadaan: function () {
        if (!st) return {};
        var tunggu = !!st.tunggu && !Scenes.busy && !document.querySelector('.overlay') && !Tween.paused;
        return { siap: tunggu, fase: st.fase, adegan: st.a ? st.a.id : '', ulang: st.ulangMode, tingkat: st.tingkatPola, skor: st.skor };
      },
      /* aksi jalur benar untuk fase sekarang: daftar {klik: selektor} atau {tahan: selektor} */
      benar: function () {
        if (!st || !st.tunggu) return [];
        var a = st.a;
        if (st.fase === 'ketuk') return [{ klik: '[data-id="pintu"]' }, { klik: '[data-id="pintu"]' }];
        if (st.fase === 'angkat') return [{ klik: '[data-id="angkat"]' }];
        if (st.fase === 'pilih') return [{ klik: '[data-id="orang-' + a.pilih.benar + '"]' }];
        if (st.fase === 'rakit') {
          var aksi = [];
          kartuPapan().slice().reverse().forEach(function (k) { aksi.push({ klik: '[data-id="' + k.dataset.id + '"]' }); });
          kartuBenar().forEach(function (k) { aksi.push({ klik: '[data-id="' + k.dataset.id + '"]' }); });
          aksi.push({ klik: '[data-id="siap"]' });
          return aksi;
        }
        if (st.fase === 'ucap') return [{ tahan: '[data-id="mulut"]' }];
        if (st.fase === 'jawab') return [{ klik: '[data-id="tindakan-' + Izin.TINDAKAN[Izin.tafsir(a.jawaban.teks)] + '"]' }];
        if (st.fase === 'penutup' || st.fase === 'panggil') return [{ klik: '#pt-baki .kartu' }];
        if (st.fase === 'kembalikan') {
          var kk = [];
          kartuPapan().slice().reverse().forEach(function (k) { kk.push({ klik: '[data-id="' + k.dataset.id + '"]' }); });
          a.kembalikan.kartu.forEach(function (t) { var b = Array.prototype.filter.call(document.querySelectorAll('#pt-baki .kartu, #pt-papan .kartu'), function (x) { return x.dataset.teks === t; })[0]; kk.push({ klik: '[data-id="' + b.dataset.id + '"]' }); });
          return kk;
        }
        if (st.fase === 'mini') return [{ klik: '[data-id="mini"]' }, { klik: '[data-id="mini"]' }, { klik: '[data-id="mini"]' }];
        if (Pentas.uji[st.fase]) return Pentas.uji[st.fase](true);
        return [];
      },
      /* aksi salah yang khas untuk fase sekarang (uji petunjuk dan akibat) */
      salah: function () {
        if (!st || !st.tunggu) return [];
        var a = st.a;
        if (st.fase === 'pilih') return [{ klik: '[data-id="orang-' + a.pilih.calon.filter(function (k) { return k !== a.pilih.benar; })[0] + '"]' }];
        if (st.fase === 'rakit') {
          /* papan dikosongkan dulu: sesudah salah makna kartu inti sengaja ditinggal di papan */
          var inti = kartuBenar()[0], lain = Array.prototype.filter.call(document.querySelectorAll('#pt-papan .kartu, #pt-baki .kartu'), function (k) { return k.dataset.teks === a.aksiSalah[0]; })[0], ss = [];
          kartuPapan().slice().reverse().forEach(function (k) { ss.push({ klik: '[data-id="' + k.dataset.id + '"]' }); });
          /* kartu salah makna terbuang karena baki penuh: kalimat tanpa aksi (belum lengkap) tetap kesalahan yang sah */
          return ss.concat([{ klik: '[data-id="' + inti.dataset.id + '"]' }], lain ? [{ klik: '[data-id="' + lain.dataset.id + '"]' }] : [], [{ klik: '[data-id="siap"]' }]);
        }
        if (st.fase === 'jawab') { var b = Izin.TINDAKAN[Izin.tafsir(a.jawaban.teks)]; return [{ klik: '[data-id="tindakan-' + (b === 'lakukan' ? 'tunggu' : 'lakukan') + '"]' }]; }
        if (st.fase === 'angkat') return [{ klik: '#pt-baki .kartu' }];
        if (st.fase === 'kembalikan') { var kb = Array.prototype.filter.call(document.querySelectorAll('#pt-baki .kartu'), function (x) { return x.dataset.teks === a.kembalikan.kartu[1]; })[0]; return kb && !kartuPapan().length ? [{ klik: '[data-id="' + kb.dataset.id + '"]' }] : []; }
        if (Pentas.uji[st.fase]) return Pentas.uji[st.fase](false);
        return [];
      }
    }
  });
})();

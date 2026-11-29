/* Buat Bonekamu (brief 6b L, mockup buatboneka.html): aksi pertama sesudah MULAI. Setiap ketukan langsung mengubah
   Soki dengan "pop". Nama opsional maksimal 12 huruf, hanya tersimpan di perangkat. Juga dipakai Lemari Kostum dari judul. */
(function () {
  var st = null;
  var OPSI = {
    warna: function () { return Seni.KAOS.map(function (k) { return [k[0], k[2]]; }); },
    motif: function () { return Save.MOTIF.map(function (k) { return [k, STR.boneka.motif[k]]; }); },
    mata: function () { return Save.MATA.map(function (k) { return [k, STR.boneka.mata[k]]; }); },
    rambut: function () { return Save.RAMBUT.map(function (k) { return [k, STR.boneka.rambut[k]]; }); },
    /* hanya di Lemari Kostum (bukan Buat Bonekamu pertama kali) */
    aksesori: function () { return Save.AKSESORI.map(function (x) { return [x[0], STR.boneka.aksesori[x[0]], x[1], x[2]]; }); }
  };
  function salinBoneka() { var b = Save.data.boneka, o = {}, k; for (k in b) o[k] = b[k]; o.aksesori = (b.aksesori || []).slice(); return o; }
  /* pratinjau kepala Soki dengan satu pilihan diganti; aksesori dipratinjau sendirian dengan bingkai lebih tinggi (topi) */
  function contoh(tab, nilai) {
    var b = salinBoneka();
    if (tab === 'aksesori') { b.aksesori = [nilai]; return '<svg viewBox="-125 -392 250 250" width="100%" height="100%" aria-hidden="true">' + Seni.sokiDari(b, { ekspresi: 'senang' }) + '</svg>'; }
    b[tab] = nilai;
    return '<svg viewBox="-112 -332 224 224" width="100%" height="100%" aria-hidden="true">' + Seni.sokiDari(b, { ekspresi: 'senang' }) + '</svg>';
  }
  /* ketuk aksesori: yang sudah terbuka dipakai/dilepas (satu per bagian); yang terkunci dibuka bila Kancing cukup */
  function pilihAksesori(o, tombol) {
    var T = STR.boneka, id = o[0], harga = o[2], bagian = o[3], ak = st.b.aksesori;
    if (Save.data.lemari.indexOf(id) < 0) {
      if (Save.data.kancing < harga) { Aud.sfx('gembok'); UI.goyang(tombol); UI.toast(U.fmt(T.kurang, { n: harga - Save.data.kancing })); return false; }
      Save.data.kancing -= harga; Save.data.lemari.push(id); Save.save();
      Aud.sfx('star', 3); UI.toast(U.fmt(T.dibuka, { a: o[1] }));
      segarKancing();
    } else if (ak.indexOf(id) >= 0) { st.b.aksesori = ak.filter(function (x) { return x !== id; }); return true; }
    st.b.aksesori = ak.filter(function (x) { return Save.AKSESORI.filter(function (y) { return y[0] === x; })[0][2] !== bagian; }).concat([id]);
    return true;
  }
  function segarKancing() { var c = document.getElementById('bb-kancing-nilai'); if (c) c.textContent = U.fmt(STR.boneka.kancingmu, { n: Save.data.kancing }); }
  function gambarBoneka() {
    var s = Seni.aula({ bendera: false });
    s += '<path d="M120 0L470 0L560 700L40 700Z" fill="url(#kerucut)"/><ellipse cx="320" cy="660" rx="260" ry="70" fill="url(#sorot)"/>';
    s += '<g id="bb-soki">' + Seni.sokiDari(st.b, { x: 320, y: 610, s: 1.12, ekspresi: 'senang', mulut: 0.3, lenganKanan: 'lambai', id: 'bb-b-soki' }) + '</g>';
    s += '<path d="M226 600H414L432 720H208Z" fill="' + Seni.W.denim + '" stroke="' + Seni.W.benang + '" stroke-width="4"/>' + Seni.jahit('M228 616H412') + '<path d="M222 640H420" stroke="#24477C" stroke-width="10"/>';
    return Seni.svg(1280, 720, s);
  }
  function isiTab() {
    var aks = st.tab === 'aksesori', w = document.getElementById('bb-isi'), hp = Stage.hp, lebar = hp ? 160 : 140, tinggi = hp ? (aks ? 142 : 152) : 148, atas = hp ? (aks ? 120 : 130) : 128;
    w.innerHTML = '';
    document.getElementById('bb-panel').classList.toggle('mode-aksesori', aks);
    OPSI[st.tab]().forEach(function (o, i) {
      var punya = !aks || Save.data.lemari.indexOf(o[0]) >= 0, pakai = aks ? st.b.aksesori.indexOf(o[0]) >= 0 : st.b[st.tab] === o[0];
      var b = U.h('button', 'contoh' + (pakai ? ' terpilih' : '') + (punya ? '' : ' terkunci'));
      b.type = 'button'; b.dataset.id = 'pilih-' + o[0];
      b.setAttribute('aria-pressed', pakai ? 'true' : 'false');
      b.setAttribute('aria-label', punya ? U.fmt(STR.boneka.aria, { k: STR.boneka.tab[st.tab], n: o[1] }) : U.fmt(STR.boneka.ariaKunci, { a: o[1], n: o[2] }));
      b.style.left = ((hp ? 14 : 22) + (i % 4) * lebar) + 'px'; b.style.top = (atas + Math.floor(i / 4) * tinggi) + 'px';
      /* aksesori terkunci: harga dalam Kancing di bawah lingkaran, gembok di sudut */
      var label = punya ? UI.esc(o[1]) : UI.ikon('kancing', 22, '#C98A2E') + UI.esc(String(o[2]));
      b.innerHTML = '<span class="bulat" style="background:' + Seni.terang(Seni.KAOS.filter(function (k) { return k[0] === (st.tab === 'warna' ? o[0] : st.b.warna); })[0][1], 0.6) + '">' + contoh(st.tab, o[0]) + '</span>' +
        '<span class="nama" data-cek="nama ' + o[1] + '">' + label + '</span><span class="lencana">' + UI.ikon('centang', 26, '#FFFFFF') + '</span>' +
        (punya || Save.data.kancing >= o[2] ? '' : '<span class="gembok-contoh">' + UI.ikon('gembok', 24, '#FFF4DF') + '</span>');
      b.addEventListener('click', function () {
        if (aks) { if (!pilihAksesori(o, b)) return; } else st.b[st.tab] = o[0];
        Aud.sfx('pop');
        document.getElementById('bb-seni').innerHTML = gambarBoneka();
        UI.lompat(document.getElementById('bb-soki'));
        isiTab();
        var baru = document.querySelector('[data-id="pilih-' + o[0] + '"]'); UI.fokus(baru);
      });
      w.appendChild(b);
    });
    Array.prototype.forEach.call(document.querySelectorAll('.tab-boneka'), function (t) { var on = t.dataset.id === 'tab-' + st.tab; t.classList.toggle('plum', on); t.classList.toggle('kedua', !on); t.setAttribute('aria-selected', on ? 'true' : 'false'); });
  }
  Scenes.add('boneka', {
    enter: function (root, p) {
      st = { awal: !!p.awal && !Save.data.boneka.dibuat, b: salinBoneka(), tab: 'warna', t: 0 };
      if (!st.b.nama) st.b.nama = STR.boneka.bawaan;
      var lapis = U.h('div', 'lapis', gambarBoneka()); lapis.id = 'bb-seni'; root.appendChild(lapis);
      var ar = U.h('div', 'arahan', '<span class="avatar">' + Seni.kakAyuKepala(Stage.hp ? 64 : 54) + '</span><span class="teks" data-cek="arahan">' + UI.esc(st.awal ? STR.boneka.arahan : STR.boneka.arahanUbah) + '</span>');
      ar.id = 'bb-arahan'; root.appendChild(ar);
      var panel = U.h('div', 'panel kertas'); panel.id = 'bb-panel';
      panel.innerHTML = '<div class="pita-kepala">' + UI.esc(STR.boneka.judul) + '</div>';
      var tabs = U.h('div', ''); tabs.id = 'bb-tab'; tabs.setAttribute('role', 'tablist');
      Object.keys(OPSI).forEach(function (k) {
        if (k === 'aksesori' && st.awal) return;
        var t = Input.button('<span class="label-tombol">' + UI.esc(STR.boneka.tab[k]) + '</span>', 'kedua tab-boneka', function () { st.tab = k; isiTab(); }, { id: 'tab-' + k });
        t.setAttribute('role', 'tab'); tabs.appendChild(t);
      });
      panel.appendChild(tabs);
      tabs.classList.toggle('lima', !st.awal);
      if (!st.awal) {
        panel.firstChild.textContent = STR.boneka.lemari;
        var chip = U.h('div', 'chip', UI.ikon('kancing', 38, '#FFC53A') + '<span id="bb-kancing-nilai"></span>'); chip.id = 'bb-kancing'; root.appendChild(chip);
      }
      var isi = U.h('div', ''); isi.id = 'bb-isi'; panel.appendChild(isi);
      var lbl = U.h('label', '', UI.esc(STR.boneka.nama)); lbl.id = 'bb-nama-label'; lbl.setAttribute('for', 'bb-nama'); panel.appendChild(lbl);
      var nama = U.h('input', 'isian-nama'); nama.id = 'bb-nama'; nama.maxLength = 12; nama.value = st.b.nama; nama.autocomplete = 'off'; nama.spellcheck = false;
      nama.addEventListener('input', function () { st.b.nama = Save.bersihNama(nama.value); });
      panel.appendChild(nama);
      var cat = U.h('div', '', UI.esc(STR.boneka.namaCatatan)); cat.id = 'bb-nama-catatan'; cat.setAttribute('data-cek', 'catatan nama'); panel.appendChild(cat);
      root.appendChild(panel);
      var kembali = Input.button('<span class="label-tombol">' + UI.esc(STR.tombol.kembali) + '</span>', 'kedua', function () { Scenes.go('judul'); }, { id: 'kembali' });
      kembali.id = 'bb-kembali'; root.appendChild(kembali);
      var siap = Input.button('<span class="label-tombol">' + UI.esc(STR.tombol.siapPentas) + '</span>', 'utama', function () {
        st.b.nama = Save.bersihNama(st.b.nama) || STR.boneka.bawaan; st.b.dibuat = true;
        Save.data.boneka = st.b; Save.save();
        Aud.sfx('sorak');
        Scenes.go(!st.awal ? 'judul' : Save.data.pembuka ? 'pentas' : 'pembuka', { level: 'L1' });
      }, { id: 'siap-pentas' });
      siap.id = 'bb-siap'; root.appendChild(siap);
      isiTab(); segarKancing();
      Aud.musik('judul');
      setTimeout(function () { UI.fokus(document.querySelector('.contoh.terpilih')); }, 60);
    },
    exit: function () { st = null; },
    update: function (dt) {
      if (!st) return;
      st.t += dt;
      var b = document.getElementById('bb-b-soki');
      if (b) Seni.aturMulut(b, UI.kurangi ? 0.3 : 0.15 + 0.25 * Math.max(0, Math.sin(st.t * 2.6)));
    },
    tata: function () { if (st) { document.getElementById('bb-seni').innerHTML = gambarBoneka(); isiTab(); } },
    uji: { keadaan: function () { return { siap: true }; } }
  });
})();

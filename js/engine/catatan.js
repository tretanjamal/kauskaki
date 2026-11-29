/* Laporan belajar (brief bagian 2 dan 13b): status keterampilan untuk Hasil Belajarku, halaman Catatan untuk Guru
   (Ringkasan, Keterampilan, Kesalahan Umum) dan berkas teks ekspor. Semua dari Save.data di perangkat ini:
   tanpa nama boneka, tanpa audio, tanpa fase dan kelas. */
(function (root) {
  var TAG = ['pola', 'aksi', 'situasi', 'sopan', 'paham-jawaban', 'menjawab', 'ucap'];
  var LV = ['L1', 'L2', 'L3', 'L4', 'L5', 'L6'];
  function C() { return STR.info.catatan; }
  function esc(s) { return UI.esc(s); }

  /* angka ringkas dari simpanan */
  function data() {
    var d = Save.data, lv = d.level, selesai = 0, bintang = 0, petunjuk = 0, santai = false;
    LV.forEach(function (id) { var l = lv[id]; if (!l) return; if (l.selesai) selesai++; bintang += l.bintang || 0; petunjuk += l.petunjuk3 || 0; if (l.santai) santai = true; });
    if (d.settings.santai) santai = true;
    var mis = Object.keys(d.miskonsepsi).map(function (k) { return [k, d.miskonsepsi[k]]; }).sort(function (a, b) { return b[1] - a[1]; });
    return { selesai: selesai, bintang: bintang, petunjuk: petunjuk, santai: santai, menit: Math.round(d.detik / 60), ucap: d.ucap, ekstra: d.ekstraSopan, mis: mis };
  }
  function tepat(tag) {
    var T = C();
    if (tag === 'ucap') { var u = Save.data.ucap.tombol + Save.data.ucap.mik; return u ? U.fmt(T.tepatUcap, { n: u }) : T.belum; }
    var s = Save.data.keterampilan[tag];
    if (!s || !s.kesempatan) return T.belum;
    return U.fmt(T.tepat, { b: s.benarAwal, n: s.kesempatan, p: Math.round(100 * s.benarAwal / s.kesempatan) });
  }
  function namaMis(k) { var m = C().mis[k]; return m ? m : [k, '']; }
  function ringkasan() {
    var T = C(), B = T.baris, N = T.nilai, x = data();
    return [
      [B.level, U.fmt(N.level, { n: x.selesai })],
      [B.bintang, U.fmt(N.bintang, { n: x.bintang })],
      [B.waktu, U.fmt(N.waktu, { m: x.menit })],
      [B.ucap, U.fmt(N.ucap, { n: x.ucap.tombol + x.ucap.mik, t: x.ucap.tombol, k: x.ucap.mik })],
      [B.ekstra, U.fmt(N.ekstra, { n: x.ekstra })],
      [B.petunjuk, U.fmt(N.petunjuk, { n: x.petunjuk })],
      [B.santai, x.santai ? N.santai.ya : N.santai.tidak]
    ];
  }

  var Laporan = {
    TAG: TAG, data: data,
    /* halaman untuk UI.info('catatan') */
    hal: function () {
      var T = C();
      return {
        ringkasan: function () {
          return '<p><b>' + esc(T.ringkasanJudul) + '</b></p><div class="ringkasan-catatan">' +
            ringkasan().map(function (r) { return '<div><small>' + esc(r[0]) + '</small><b>' + esc(r[1]) + '</b></div>'; }).join('') + '</div>';
        },
        penting: function () {
          return '<p><b>' + esc(T.pentingJudul) + '</b></p><ul class="daftar-info">' + T.catatanTetap.concat(STR.info.info.guru.slice(0, 2)).map(function (t) { return '<li>' + esc(t) + '</li>'; }).join('') + '</ul>';
        },
        keterampilan: function () {
          var K = T.kolom;
          return '<div class="tabel-catatan" role="table"><div class="kepala" role="row"><b role="columnheader">' + esc(K.keterampilan) + '</b><b role="columnheader">' + esc(K.tepat) + '</b><b role="columnheader">' + esc(K.status) + '</b></div>' +
            TAG.map(function (t) {
              var s = Save.status(t);
              return '<div role="row"><span role="cell">' + esc(T.tag[t]) + '</span><span role="cell">' + esc(tepat(t)) + '</span><span role="cell"><i class="status-chip status-' + s + '">' + esc(STR.hasil.status[s]) + '</i></span></div>';
            }).join('') + '</div>';
        },
        kesalahan: function () {
          var x = data().mis.slice(0, 5);
          if (!x.length) return '<p class="sorot-info">' + esc(T.tanpaKesalahan) + '</p>';
          return '<p>' + esc(T.kesalahanPengantar) + '</p><div class="daftar-kesalahan">' + x.map(function (m) {
            var n = namaMis(m[0]);
            return '<div><b>' + UI.miring(n[0]) + ' <small>' + esc(U.fmt(T.kali, { n: m[1] })) + '</small></b>' + (n[1] ? '<span>' + UI.miring(n[1]) + '</span>' : '') + '</div>';
          }).join('') + '</div>';
        },
        /* tombol Simpan catatan di bawah Ringkasan */
        pasang: function (k, isi) {
          if (k === 'penting') {
            var bc = U.h('div', 'bahan-cetak', '<b>' + esc(STR.cetak.bahanJudul) + '</b>'), bar = U.h('div', 'baris-tombol');
            [['kartu', 'tiket'], ['pola', 'lemari'], ['sertifikat', 'piala']].forEach(function (x) {
              bar.appendChild(Input.button(UI.ikon(x[1], 32) + '<span class="label-tombol">' + esc(STR.cetak.tombol[x[0]]) + '</span>', 'kuning alir', function () { Cetak.buka(x[0]); }, { id: 'cetak-' + x[0] }));
            });
            bc.appendChild(bar); isi.appendChild(bc);
            return;
          }
          if (k !== 'ringkasan') return;
          var b = Input.button(UI.ikon('unduh', 34) + '<span class="label-tombol">' + esc(T.simpan) + '</span>', 'denim alir', function () { Laporan.simpan(); }, { id: 'simpan-catatan' });
          b.classList.add('tombol-simpan');
          isi.appendChild(b);
        }
      };
    },
    /* teks ekspor: dibaca guru di aplikasi apa pun */
    teks: function () {
      var T = C(), x = data(), L = [], d = new Date();
      L.push(T.judul + ': ' + STR.judul.lengkap);
      L.push(d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2));
      L.push('');
      L.push('[' + T.tab.ringkasan + ']');
      ringkasan().forEach(function (r) { L.push('- ' + r[0] + ': ' + r[1]); });
      L.push('');
      L.push('[' + T.tab.keterampilan + ']');
      TAG.forEach(function (t) { L.push('- ' + T.tag[t] + ': ' + tepat(t) + ', ' + STR.hasil.status[Save.status(t)]); });
      L.push('');
      L.push('[' + T.tab.kesalahan + ']');
      if (!x.mis.length) L.push('- ' + T.tanpaKesalahan);
      x.mis.forEach(function (m) { var n = namaMis(m[0]); L.push('- ' + n[0] + ' (' + U.fmt(T.kali, { n: m[1] }) + ')' + (n[1] ? '. ' + n[1] : '')); });
      L.push('');
      L.push('[' + STR.poster.judul + ']');
      LV.forEach(function (id, i) {
        var l = Save.data.level[id];
        L.push('- ' + (i + 1) + '. ' + STR.poster.level[i] + ': ' + (l && l.selesai ? l.bintang + '/3, ' + l.main + 'x, ' + Math.round((l.detik || 0) / 60) + ' menit' : STR.poster.belum));
      });
      var adegan = Save.data.album.filter(function (a) { return a.jenis === 'adegan'; });
      if (adegan.length) {
        L.push('');
        L.push('[Adeganku]');
        adegan.forEach(function (a) { L.push('- ' + [a.tempat, a.kebutuhan, SUARA.nama[a.lawan] || a.lawan, a.kelompok, a.alasan].filter(Boolean).join(' / ')); });
      }
      L.push('');
      T.catatanTetap.forEach(function (t) { L.push('* ' + t); });
      return L.join('\r\n') + '\r\n';
    },
    /* berkas teks lewat Blob (tanpa jaringan); jalan di file:// dan http:// */
    simpan: function () {
      try {
        var blob = new Blob(['﻿' + Laporan.teks()], { type: 'text/plain;charset=utf-8' }), url = URL.createObjectURL(blob), a = document.createElement('a');
        a.href = url; a.download = C().berkas; a.style.display = 'none';
        document.body.appendChild(a); a.click(); document.body.removeChild(a);
        setTimeout(function () { URL.revokeObjectURL(url); }, 1500);
        UI.toast(C().tersimpan);
      } catch (e) { UI.toast(C().gagalSimpan); }
    }
  };
  root.Laporan = Laporan;
})(window);

/* Layar judul (mockup Fase 0 judul.html): aula, panggung kardus bertirai tertutup, Soki buatan murid dan Comot mengintip,
   logo, pita "Ask First, Please!". MULAI pertama kali ke Buat Bonekamu, berikutnya ke Poster Pentas. */
(function () {
  var st = null;
  var G = { bx: 664, by: 150, bw: 560, bh: 410, ox: 704, oy: 208, ow: 480, oh: 300, papan: 500, papanH: 54, tirai: 70 };
  function gambar() {
    var S = Seni, hp = Stage.hp, s = S.aula({ tanpaJendelaKiri: true });
    s += '<path d="M1180 0L1280 0L1060 520L840 520Z" fill="url(#kerucut)"/><ellipse cx="944" cy="470" rx="300" ry="120" fill="url(#sorot)"/>';
    s += S.tiraiTertutup(G) + S.bingkai(G) + S.lampuIzin(G.ox + G.ow / 2, G.by + 30, null);
    s += '<svg x="0" y="0" width="1280" height="' + (G.papan + 20) + '" viewBox="0 0 1280 ' + (G.papan + 20) + '">' +
      '<g id="jd-comot">' + S.comot({ x: 1100, y: 540, s: 0.62, ekspresi: 'senang', benda: 'krayon', mulut: 0.25, lenganKiri: 'pegang', id: 'jd-b-comot' }) + '</g>' +
      '<g id="jd-soki">' + S.sokiDari(Save.data.boneka, { x: 880, y: 528, s: 0.74, ekspresi: 'senang', mulut: 0.35, lenganKanan: 'lambai', id: 'jd-b-soki' }) + '</g></svg>';
    s += S.papanDepan(G);
    ['#B8433A', '#3E6FB0', '#3E8E5A', '#C98A2E', '#B8433A', '#3E6FB0'].forEach(function (c, i) {
      var x = 690 + i * 100, y = 618 + (i % 2) * 10;
      s += '<path d="' + S.rr(x, y, 92, 80, 18) + '" fill="' + S.gelap(c, 0.45) + '" stroke="#1A0E08" stroke-width="4"/><rect x="' + (x + 24) + '" y="' + (y + 16) + '" width="44" height="12" rx="6" fill="#1A0E08" opacity=".6"/>';
    });
    s += S.logo(64, 74, { ukuran: hp ? 104 : 112 });
    s += S.pita(70, hp ? 300 : 316, hp ? 520 : 470, hp ? 72 : 64, UI.esc(STR.judul.pita), hp ? 40 : 36);
    return Seni.svg(1280, 720, s);
  }
  function tombol(id, label, cls, fn, aria) {
    var b = Input.button('<span class="label-tombol">' + UI.esc(label) + '</span>', cls, fn, { id: id, aria: aria || label });
    b.id = 'jd-' + id;
    return b;
  }
  Scenes.add('judul', {
    enter: function (root) {
      st = { t: 0, kedip: 2 };
      var lapis = U.h('div', 'lapis', gambar()); lapis.id = 'jd-seni'; root.appendChild(lapis);
      var sub = U.h('div', 'sub-judul', UI.esc(STR.judul.sub)); sub.id = 'jd-sub'; sub.setAttribute('data-cek', 'subjudul'); root.appendChild(sub);
      var mulai = tombol('mulai', STR.tombol.mulai, 'utama', function () { Scenes.go(Save.data.boneka.dibuat ? 'poster' : 'boneka', { awal: true }); });
      root.appendChild(mulai);
      var kostum = Input.button(UI.ikon('lemari', 40) + '<span class="label-tombol">' + UI.esc(STR.tombol.kostum) + '</span>', 'kuning', function () { Scenes.go('boneka', { awal: false }); }, { id: 'kostum', aria: STR.tombol.kostum });
      kostum.id = 'jd-kostum'; root.appendChild(kostum);
      root.appendChild(tombol('info', STR.tombol.info, 'kedua', function () { UI.info('info'); }));
      root.appendChild(tombol('ref', STR.tombol.referensi, 'kedua', function () { UI.info('referensi'); }));
      root.appendChild(tombol('dev', STR.tombol.pengembang, 'kedua', function () { UI.info('pengembang'); }));
      st.lepas = UI.pojok(root);
      Aud.musik('judul');
      setTimeout(function () { UI.fokus(mulai); }, 60);
    },
    exit: function () { if (st && st.lepas) st.lepas(); st = null; },
    update: function (dt) {
      if (!st) return;
      st.t += dt; st.kedip -= dt;
      var s = document.getElementById('jd-soki'), c = document.getElementById('jd-comot'), b = document.getElementById('jd-b-soki');
      if (s && !UI.kurangi) s.setAttribute('transform', 'translate(0 ' + (Math.sin(st.t * 2.2) * 4).toFixed(1) + ')');
      if (c && !UI.kurangi) c.setAttribute('transform', 'translate(0 ' + (Math.sin(st.t * 1.8 + 1) * 5).toFixed(1) + ')');
      if (b) { Seni.aturMulut(b, UI.kurangi ? 0.3 : 0.2 + 0.25 * Math.max(0, Math.sin(st.t * 3))); if (st.kedip < 0) { Seni.aturKedip(b, true); if (st.kedip < -0.13) { Seni.aturKedip(b, false); st.kedip = 2.5 + Math.random() * 3; } } }
    },
    tata: function () { var l = document.getElementById('jd-seni'); if (l) l.innerHTML = gambar(); },
    uji: { keadaan: function () { return { siap: true }; } }
  });
})();

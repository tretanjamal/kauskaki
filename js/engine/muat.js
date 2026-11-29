/* Layar muat: logo, Soki mini yang melompat di atas garis jahitan sebagai batang kemajuan, dan satu "Tahukah kamu?".
   Pola Ding Dong Delivery (231; asal Lompat Waktu): tampil minimal MIN ms supaya sempat terbaca, kemajuan tidak pernah mundur. */
(function (root) {
  var MIN = U.TEST && !/[?&]muat=1/.test(location.search) ? 0 : 1800, el = null, t0 = 0, nilai = 0;
  var Muat = {
    buka: function () {
      t0 = performance.now(); nilai = 0;
      var tips = STR.muatTips;
      el = U.h('div', '',
        '<div class="muat-logo">' + Seni.svg(640, 230, Seni.logo(14, 6, { ukuran: 96 }), ' viewBox="0 0 640 230"') + '</div>' +
        '<div class="muat-jalan">' + Seni.jalanMuat() + '</div>' +
        '<div class="muat-teks"></div>' +
        '<div class="muat-tip"><b>' + UI.esc(STR.muatTahu) + '</b>' + UI.miring(tips[Math.floor(Math.random() * tips.length)]) + '</div>');
      el.id = 'muat';
      Stage.el.appendChild(el);
      Muat.atur(0);
    },
    /* k: 0 sampai 1; Soki melompat dari kiri ke kanan garis */
    atur: function (k) {
      if (!el) return;
      nilai = Math.max(nilai, k);
      var soki = el.querySelector('#muat-soki'), isi = el.querySelector('#muat-isi');
      if (soki) soki.setAttribute('transform', 'translate(' + Math.round(40 + 480 * nilai) + ' ' + (108 - Math.round(Math.abs(Math.sin(nilai * 12)) * 16)) + ') scale(.28)');
      if (isi) isi.setAttribute('width', Math.round(480 * nilai));
      el.querySelector('.muat-teks').textContent = STR.muat + '... ' + Math.round(nilai * 100) + '%';
    },
    tunggu: function () { return new Promise(function (ok) { setTimeout(ok, Math.max(0, MIN - (performance.now() - t0))); }); },
    tutup: function () {
      if (!el) return;
      var e = el;
      el = null;
      if (!MIN) { e.remove(); return; }
      e.classList.add('tutup');
      setTimeout(function () { e.remove(); }, 420);
    }
  };
  root.Muat = Muat;
})(window);

/* Mikrofon Boneka (brief 6b K, keputusan 4): hanya mengukur keras-pelan suara (RMS) untuk membuka mulut Soki.
   Tidak ada MediaRecorder, tidak ada penyimpanan audio, tidak ada jaringan. Aliran dihentikan saat Jeda, akhir level,
   dan tab tersembunyi. Logika dibuktikan di spike Fase 0 (mockup/spike-mik.html, test/spike/mik.js). */
(function (root) {
  var M = {
    stream: null, ctx: null, an: null, data: null, dasar: 0.01, status: 'mati', kal: null, nilai: 0,
    didukung: function () { return !!(root.navigator && navigator.mediaDevices && navigator.mediaDevices.getUserMedia); },
    aktif: function () { return M.status === 'aktif' || M.status === 'kalibrasi'; },
    /* menyalakan (harus dari ketukan murid atau guru di Pengaturan/ajakan, atau saat level dimulai bila sudah diizinkan).
       Hasil: 'aktif' | 'ditolak' | 'tidak-didukung' */
    nyalakan: function () {
      if (M.stream) return Promise.resolve('aktif');
      if (!M.didukung()) { M.status = 'tidak-didukung'; return Promise.resolve(M.status); }
      M.status = 'meminta';
      return navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true, autoGainControl: true } }).then(function (s) {
        if (M.status !== 'meminta') { s.getTracks().forEach(function (t) { t.stop(); }); return M.status; }   // dimatikan selagi menunggu izin
        M.stream = s;
        var AC = root.AudioContext || root.webkitAudioContext;
        M.ctx = new AC();
        if (M.ctx.state === 'suspended' && M.ctx.resume) M.ctx.resume().catch(function () { });
        var src = M.ctx.createMediaStreamSource(s);
        M.an = M.ctx.createAnalyser(); M.an.fftSize = 1024; src.connect(M.an);
        M.data = new Float32Array(M.an.fftSize);
        M.kalibrasi();
        return 'aktif';
      }).catch(function () { M.henti(); M.status = 'ditolak'; return 'ditolak'; });
    },
    /* derau dasar 0,8 detik: ambang = derau + 6 dB */
    kalibrasi: function () {
      M.status = 'kalibrasi'; M.kal = [];
      setTimeout(function () {
        if (!M.stream) return;
        var r = M.kal.length ? M.kal.reduce(function (a, b) { return a + b; }, 0) / M.kal.length : 0.004;
        M.dasar = Math.max(0.004, r); M.kal = null; M.status = 'aktif';
      }, 800);
    },
    henti: function () {
      if (M.stream) M.stream.getTracks().forEach(function (t) { t.stop(); });
      if (M.ctx) { try { M.ctx.close(); } catch (e) { } }
      M.stream = null; M.ctx = null; M.an = null; M.nilai = 0;
      if (M.status !== 'ditolak' && M.status !== 'tidak-didukung') M.status = 'mati';
    },
    rms: function () {
      if (!M.an) return 0;
      M.an.getFloatTimeDomainData(M.data);
      var s = 0; for (var i = 0; i < M.data.length; i++) s += M.data[i] * M.data[i];
      return Math.sqrt(s / M.data.length);
    },
    /* dipanggil tiap bingkai: bukaan mulut 0-1 yang dihaluskan (naik 40 ms, turun 120 ms) */
    baca: function (dt) {
      var r = M.rms(), sasaran = 0;
      if (M.status === 'kalibrasi' && M.kal) M.kal.push(r);
      if (M.status === 'aktif') {
        var db = 20 * Math.log10(Math.max(r, 1e-6) / M.dasar);
        sasaran = Math.max(0, Math.min(1, (db - 6) / 18));
      }
      var tau = sasaran > M.nilai ? 0.04 : 0.12;
      M.nilai += (sasaran - M.nilai) * (1 - Math.exp(-dt / tau));
      return M.nilai;
    },
    /* uji (?test=1): bukaan mulut tiruan tanpa mikrofon */
    tiruan: null
  };
  document.addEventListener('visibilitychange', function () { if (document.hidden) M.henti(); });
  root.Mik = M;
})(window);

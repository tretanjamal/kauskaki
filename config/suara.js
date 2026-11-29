/* Suara tiap tokoh lewat speechSynthesis (pola Ding Dong Delivery 231; brief bagian 9f). Ubah angkanya di sini bila kurang pas.
   jenis: p pria, w wanita; suara perangkat yang sejenis didahulukan. pitch: nada bila suaranya sejenis, pitchLain: bila perangkat
   hanya punya suara lawan jenis. rate: kecepatan. Nada 0,9-1,15 dan kecepatan 0,85-0,95 (pelajaran studio: nada ekstrem sulit ditangkap).
   narasi = arahan Kak Ayu berbahasa Indonesia (id-ID). Rekaman TTS (js/data/rekaman.js) didahulukan bila ada. */
window.SUARA = {
  namaPria: /david|mark|guy|james|george|daniel|fred|ryan|andrew|brian|christopher|eric|roger|steffan|thomas|andika|ardi|\bmale\b|pria|laki/i,
  narasi: { jenis: 'w', pitch: 1.05, pitchLain: 1.1, rate: 0.95 },
  tokoh: {
    soki: { jenis: 'w', pitch: 1.12, pitchLain: 1.12, rate: 0.86 },   // suara contoh kalimat murid
    comot: { jenis: 'p', pitch: 0.95, pitchLain: 1.0, rate: 0.92 },
    wulan: { jenis: 'w', pitch: 1.0, pitchLain: 1.05, rate: 0.85 },
    nia: { jenis: 'w', pitch: 1.15, pitchLain: 1.15, rate: 0.9 },
    rara: { jenis: 'w', pitch: 1.15, pitchLain: 1.15, rate: 0.9 },
    bimo: { jenis: 'p', pitch: 1.05, pitchLain: 1.12, rate: 0.92 },
    tito: { jenis: 'p', pitch: 1.1, pitchLain: 1.15, rate: 0.9 },
    dewi: { jenis: 'w', pitch: 1.0, pitchLain: 1.05, rate: 0.88 },
    udin: { jenis: 'p', pitch: 0.9, pitchLain: 0.95, rate: 0.86 },
    oyen: { jenis: 'w', pitch: 1.15, pitchLain: 1.15, rate: 0.9 },
    ayu: { jenis: 'w', pitch: 1.05, pitchLain: 1.1, rate: 0.9 }
  },
  nama: { soki: 'Soki', comot: 'Comot', wulan: 'Ms. Wulan', nia: 'Nia', rara: 'Rara', bimo: 'Bimo', tito: 'Tito', dewi: 'Mrs. Dewi', udin: 'Pak Udin', oyen: 'Oyen', ayu: 'Kak Ayu' }
};

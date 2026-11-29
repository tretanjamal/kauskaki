/* Daftar aset berkas, ditulis ulang oleh tools/proses-aset.py. Hanya berkas yang benar-benar ada.
   Gambar dimuat lewat <img>, musik lewat <script> data URI, jadi jalan di file:// maupun http://.
   Grafik lain digambar kode (js/engine/seni.js); musik yang tidak terdaftar disintesis WebAudio.
   tangan: aset hand_pointer kreator (telunjuk ke kiri atas); ujung = titik ujung jari dalam piksel gambar yang ditampilkan.
   Jangan diubah tangan: ubah tabel di tools/proses-aset.py. */
window.ASET = {
 "gambar": {
  "pengembang": "assets/img/pengembang.webp",
  "pengembang2": "assets/img/pengembang-2.webp",
  "instagram": "assets/img/instagram.webp",
  "tangan": {
   "src": "assets/img/tangan.webp",
   "w": 96,
   "h": 124,
   "ujung": [
    18,
    4
   ]
  },
  "latar-kelas": "assets/img/latar-kelas.webp",
  "latar-lorong": "assets/img/latar-lorong.webp",
  "latar-prakarya": "assets/img/latar-prakarya.webp",
  "latar-taman": "assets/img/latar-taman.webp",
  "latar-teras": "assets/img/latar-teras.webp",
  "latar-rumah": "assets/img/latar-rumah.webp"
 },
 "audio": {
  "bgm_judul": {
   "mulai": 0.5,
   "panjang": 62.3167
  },
  "bgm_panggung": {
   "mulai": 0.5,
   "panjang": 32.5834
  },
  "bgm_pentas": {
   "mulai": 0.5,
   "panjang": 49.5587
  },
  "bgm_rumah": {
   "mulai": 0.5,
   "panjang": 80.1489
  },
  "bgm_taman": {
   "mulai": 0.5,
   "panjang": 82.2753
  },
  "jgl_tirai": {
   "durasi": 6.0
  },
  "jgl_final": {
   "durasi": 9.0
  }
 }
};

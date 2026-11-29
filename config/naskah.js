/* Isi L6 Pentas Besar (brief bagian 6 dan 6b H, I, J).
   MINTA: permintaan Soki Jadi Guru. fakta = tanda di panggung; harus = kelompok jawaban yang benar; alasan = kartu alasan yang wajib
   (tolakan) atau boleh (tunda); bolehKartu = kartu Boleh yang pas; petunjuk = kalimat Kak Ayu bila jawabannya tidak cocok.
   NASKAH: naskah Comot dengan tepat satu kartu salah; pilihan berisi 3 kartu, tepat satu yang benar.
   ADEGANKU: tempat, kebutuhan Soki (6 per tempat), lawan bicara yang tepat, dan jawaban yang masuk akal. */

/* kartu jawaban Soki Jadi Guru: [teks, kelompok]; dua kartu terakhir pengecoh kata ganti (brief 8: "Yes, I may.") */
window.KARTU_JAWAB = [['Yes, you may.', 'boleh'], ['Sure, here you are.', 'boleh'], ['Not now, please.', 'tunggu'], ['Sorry, you can\'t.', 'tidak'],
  ['Yes, I may.', 'kataGanti'], ['Sorry, I can\'t.', 'kataGanti']];
window.KARTU_ALASAN = ['It\'s raining.', 'It\'s broken.', 'I\'m using it.', 'It\'s time to study.'];

window.MINTA = {
  toilet: { penanya: 'comot', kalimat: 'May I go to the toilet?', fakta: {}, harus: 'boleh', bolehKartu: ['Yes, you may.'], petunjuk: 'Ke toilet itu penting, jadi boleh.' },
  keluar: { penanya: 'rara', kalimat: 'May I go out?', fakta: { pelajaran: true }, harus: 'tunggu', alasanBoleh: ['It\'s time to study.'], petunjuk: 'Sedang pelajaran, jadi nanti saja.' },
  jendelaHujan: { penanya: 'tito', kalimat: 'May I open the window?', fakta: { hujan: true }, harus: 'tidak', alasan: 'It\'s raining.', petunjuk: 'Sedang hujan, jadi tidak boleh. Sebutkan alasannya.' },
  pensil: { penanya: 'comot', kalimat: 'May I borrow a pencil?', fakta: { pensil: true }, harus: 'boleh', bolehKartu: ['Sure, here you are.', 'Yes, you may.'], petunjuk: 'Ada pensil di meja, jadi boleh.' },
  kursi: { penanya: 'rara', kalimat: 'May I sit here?', fakta: { kursiKosong: true }, harus: 'boleh', bolehKartu: ['Yes, you may.'], petunjuk: 'Kursinya kosong, jadi boleh.' },
  krayonPatah: { penanya: 'tito', kalimat: 'Can I borrow your crayon?', fakta: { krayonPatah: true }, harus: 'tidak', alasan: 'It\'s broken.', petunjuk: 'Krayonmu patah. Bisakah dipinjamkan?' },
  kipasRusak: { penanya: 'comot', kalimat: 'May I turn on the fan?', fakta: { kipasRusak: true }, harus: 'tidak', alasan: 'It\'s broken.', petunjuk: 'Kipasnya rusak, jadi tidak boleh.' },
  bolaDipakai: { penanya: 'rara', kalimat: 'Can I borrow your ball?', fakta: { sokiBola: true }, harus: 'tidak', alasan: 'I\'m using it.', petunjuk: 'Soki sedang memakai bolanya.' },
  minum: { penanya: 'tito', kalimat: 'May I drink some water?', fakta: {}, harus: 'boleh', bolehKartu: ['Yes, you may.'], petunjuk: 'Minum air itu penting, jadi boleh.' },
  masuk: { penanya: 'comot', kalimat: 'Excuse me. May I come in?', fakta: { ketuk: true }, harus: 'boleh', bolehKartu: ['Yes, you may.'], petunjuk: 'Comot sudah mengetuk dengan sopan, jadi boleh.' }
};

window.NASKAH = {
  borrowing: { jenis: 'minta', kartu: ['May I', 'borrowing', 'your ball'], salah: 1, pilihan: ['borrows', 'borrow', 'to borrow'], benar: 'borrow', aksi: 'borrow your ball' },
  lend: { jenis: 'minta', kartu: ['May I', 'lend', 'your pencil'], salah: 1, pilihan: ['borrow', 'lends', 'to lend'], benar: 'borrow', aksi: 'borrow your pencil' },
  iMay: { jenis: 'minta', kartu: ['I may', 'go out'], salah: 0, pilihan: ['I can', 'May I', 'May'], benar: 'May I', aksi: 'go out' },
  yesIMay: { jenis: 'jawab', kartu: ['Yes,', 'I', 'may.'], salah: 1, pilihan: ['me', 'we', 'you'], benar: 'you' },
  sorryICant: { jenis: 'jawab', kartu: ['Sorry,', 'I', 'can\'t.'], salah: 1, pilihan: ['you', 'me', 'he'], benar: 'you' },
  going: { jenis: 'minta', kartu: ['May I', 'going', 'to the toilet'], salah: 1, pilihan: ['goes', 'to go', 'go'], benar: 'go', aksi: 'go to the toilet' },
  sitting: { jenis: 'minta', kartu: ['Can I', 'sitting', 'here'], salah: 1, pilihan: ['sit', 'sits', 'to sit'], benar: 'sit', aksi: 'sit here' },
  lendRuler: { jenis: 'minta', kartu: ['Can I', 'lend', 'your ruler'], salah: 1, pilihan: ['lends', 'borrow', 'lending'], benar: 'borrow', aksi: 'borrow your ruler' },
  giveMe: { jenis: 'minta', kartu: ['Give me', 'your crayon'], salah: 0, pilihan: ['I want', 'Give', 'May I borrow'], benar: 'May I borrow', aksi: 'borrow your crayon' },
  tanpaI: { jenis: 'minta', kartu: ['May', 'open the window'], salah: 0, pilihan: ['May I', 'I may', 'Can'], benar: 'May I', aksi: 'open the window' },
  opening: { jenis: 'minta', kartu: ['May I', 'opening', 'the window'], salah: 1, pilihan: ['opens', 'open', 'to open'], benar: 'open', aksi: 'open the window' },
  yesICan: { jenis: 'jawab', kartu: ['Yes,', 'I', 'can.'], salah: 1, pilihan: ['you', 'they', 'me'], benar: 'you' }
};

/* Adeganku (L6c): kebutuhan [id, ikon, label Indonesia, aksi, orang tepat[], jawaban yang masuk akal {kelompok: [alasan yang sah]}] */
window.ADEGANKU = {
  tempat: [
    { id: 'kelas', label: 'Kelas', latar: 'kelas', ikon: 'buku', jendela: true, orang: ['wulan', 'bimo', 'nia'] },
    { id: 'taman', label: 'Taman', latar: 'taman', ikon: 'ayunan', jendela: false, orang: ['bimo', 'rara', 'udin'] },
    { id: 'rumah', label: 'Rumah Nia', latar: 'rumah', ikon: 'rumah', jendela: true, orang: ['dewi', 'nia', 'oyen'] }
  ],
  kebutuhan: {
    kelas: [
      { id: 'toilet', ikon: 'toilet', label: 'Ke toilet', aksi: 'go to the toilet', orang: ['wulan'], jawab: { boleh: [], tunggu: ['It\'s time to study.'] } },
      { id: 'jendela', ikon: 'jendela', label: 'Buka jendela', aksi: 'open the window', orang: ['wulan'], jawab: { boleh: [], tidak: ['It\'s raining.'] } },
      { id: 'penghapus', ikon: 'penghapus', label: 'Pinjam penghapus', aksi: 'borrow your eraser', orang: ['bimo', 'nia'], jawab: { boleh: [], tidak: ['I\'m using it.', 'I have only one.'] } },
      { id: 'keluar', ikon: 'pintu', label: 'Keluar kelas', aksi: 'go out', orang: ['wulan'], jawab: { boleh: [], tunggu: ['It\'s time to study.'] } },
      { id: 'duduk', ikon: 'duduk', label: 'Duduk di sini', aksi: 'sit here', orang: ['bimo', 'nia'], jawab: { boleh: [] } },
      { id: 'lampu', ikon: 'lampu', label: 'Nyalakan lampu', aksi: 'turn on the light', orang: ['wulan'], jawab: { boleh: [], tidak: ['It\'s broken.'] } }
    ],
    taman: [
      { id: 'ikut', ikon: 'main', label: 'Ikut main', aksi: 'join you', orang: ['bimo', 'rara'], jawab: { boleh: [], tunggu: ['The team is full.'] } },
      { id: 'giliran', ikon: 'ayunan', label: 'Main ayunan', aksi: 'have a turn', orang: ['rara'], jawab: { boleh: [], tunggu: [] } },
      { id: 'layang', ikon: 'layang', label: 'Terbangkan layangan', aksi: 'fly your kite', orang: ['udin'], jawab: { boleh: [], tidak: ['It\'s broken.'] } },
      { id: 'sekop', ikon: 'sekop', label: 'Pakai sekop', aksi: 'use your shovel', orang: ['rara', 'bimo'], jawab: { boleh: [], tidak: ['I\'m using it.'] } },
      { id: 'foto', ikon: 'kamera', label: 'Memotret', aksi: 'take a photo of you', orang: ['bimo', 'rara', 'udin'], jawab: { boleh: [], tunggu: [] } },
      { id: 'bola', ikon: 'bola', label: 'Pinjam bola', aksi: 'borrow your ball', orang: ['bimo'], jawab: { boleh: [], tidak: ['I\'m using it.'] } }
    ],
    rumah: [
      { id: 'kucing', ikon: 'kucing', label: 'Elus kucing', aksi: 'pet your cat', orang: ['nia'], jawab: { boleh: [], tunggu: ['He\'s eating.'] } },
      { id: 'air', ikon: 'gelas', label: 'Minta air', aksi: 'have some water', orang: ['dewi'], jawab: { boleh: [] } },
      { id: 'tv', ikon: 'tv', label: 'Nonton TV', aksi: 'watch TV', orang: ['dewi'], jawab: { boleh: [], tidak: ['It\'s homework time.'] } },
      { id: 'balok', ikon: 'balok', label: 'Main balok', aksi: 'play with your blocks', orang: ['nia'], jawab: { boleh: [], tunggu: [] } },
      { id: 'pulang', ikon: 'rumah', label: 'Pulang', aksi: 'go home now', orang: ['dewi'], jawab: { boleh: [], tunggu: ['It\'s raining.'] } },
      { id: 'jendela', ikon: 'jendela', label: 'Buka jendela', aksi: 'open the window', orang: ['dewi'], jawab: { boleh: [], tidak: ['It\'s raining.'] } }
    ]
  },
  /* pilihan jawaban di langkah 4: [kelompok, alasan atau ''] dan kalimat lawan bicara */
  jawaban: [
    { kelompok: 'boleh', alasan: '', label: 'Boleh', teks: 'Yes, you may.' },
    { kelompok: 'tunggu', alasan: '', label: 'Tunggu', teks: 'Wait a minute, please.' },
    { kelompok: 'tunggu', alasan: 'It\'s time to study.', label: 'Tunggu: belajar', teks: 'Not now, please. It\'s time to study.' },
    { kelompok: 'tunggu', alasan: 'The team is full.', label: 'Tunggu: tim penuh', teks: 'Sorry, the team is full. Maybe next game!' },
    { kelompok: 'tunggu', alasan: 'He\'s eating.', label: 'Tunggu: kucing makan', teks: 'Not now. He\'s eating.' },
    { kelompok: 'tunggu', alasan: 'It\'s raining.', label: 'Tunggu: hujan', teks: 'Wait a minute, please. It\'s raining.' },
    { kelompok: 'tidak', alasan: 'It\'s raining.', label: 'Tidak: hujan', teks: 'Sorry, you can\'t. It\'s raining.' },
    { kelompok: 'tidak', alasan: 'It\'s broken.', label: 'Tidak: rusak', teks: 'Sorry, you can\'t. It\'s broken.' },
    { kelompok: 'tidak', alasan: 'I\'m using it.', label: 'Tidak: dipakai', teks: 'Sorry, I\'m using it.' },
    { kelompok: 'tidak', alasan: 'I have only one.', label: 'Tidak: cuma satu', teks: 'Sorry, I have only one.' },
    { kelompok: 'tidak', alasan: 'It\'s homework time.', label: 'Tidak: waktu PR', teks: 'Sorry, you can\'t. It\'s homework time.' }
  ]
};

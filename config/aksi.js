/* Bank aksi dan benda (brief bagian 5b, 7). Dipakai Papan Flanel (arti kartu), pemeriksa kalimat (izin.js), Adeganku (L6c),
   dan uji logika. Kolom aksi: teks kartu, arti (1-2 kata), ikon gelembung, pecah [kata kerja, pelengkap] untuk tingkat 2 ke atas,
   lawan (pasangan yang sering tertukar), orang yang tepat (guru | pemilik | teman | tuanRumah | kakAyu), level. */
window.AKSI = [
  { aksi: 'come in', arti: 'masuk', ikon: 'pintu', pecah: ['come in'], lawan: 'go out', orang: 'guru', level: [1, 5] },
  { aksi: 'go out', arti: 'keluar', ikon: 'bola', pecah: ['go out'], lawan: 'come in', orang: 'guru', level: [1] },
  { aksi: 'sit here', arti: 'duduk di sini', ikon: 'duduk', pecah: ['sit', 'here'], orang: 'teman', level: [1, 6] },
  { aksi: 'go to the toilet', arti: 'ke toilet', ikon: 'toilet', pecah: ['go', 'to the toilet'], orang: 'guru', level: [1, 6] },
  { aksi: 'ask a question', arti: 'bertanya', ikon: 'tanya', pecah: ['ask', 'a question'], orang: 'guru', level: [1] },
  { aksi: 'borrow your crayon', arti: 'pinjam krayonmu', ikon: 'krayon', pecah: ['borrow', 'your crayon'], orang: 'pemilik', level: [2, 6] },
  { aksi: 'borrow your scissors', arti: 'pinjam guntingmu', ikon: 'gunting', pecah: ['borrow', 'your scissors'], orang: 'pemilik', level: [2] },
  { aksi: 'borrow your ruler', arti: 'pinjam penggarismu', ikon: 'penggaris', pecah: ['borrow', 'your ruler'], orang: 'pemilik', level: [2] },
  { aksi: 'borrow your eraser', arti: 'pinjam penghapusmu', ikon: 'penghapus', pecah: ['borrow', 'your eraser'], orang: 'pemilik', level: [2] },
  { aksi: 'borrow your pencil', arti: 'pinjam pensilmu', ikon: 'pensil', pecah: ['borrow', 'your pencil'], orang: 'pemilik', level: [2] },
  { aksi: 'borrow a pencil', arti: 'pinjam pensil', ikon: 'pensil', pecah: ['borrow', 'a pencil'], orang: 'guru', level: [2, 6] },
  { aksi: 'use the glue', arti: 'pakai lem', ikon: 'lem', pecah: ['use', 'the glue'], orang: 'guru', level: [2] },
  { aksi: 'borrow the glue', arti: 'pinjam lem', ikon: 'lem', pecah: ['borrow', 'the glue'], orang: 'guru', level: [2] },
  { aksi: 'open the window', arti: 'buka jendela', ikon: 'jendela', pecah: ['open', 'the window'], lawan: 'close the window', orang: 'guru', level: [3, 6] },
  { aksi: 'close the window', arti: 'tutup jendela', ikon: 'jendela', pecah: ['close', 'the window'], lawan: 'open the window', orang: 'guru', level: [3] },
  { aksi: 'turn on the light', arti: 'nyalakan lampu', ikon: 'lampu', pecah: ['turn on', 'the light'], lawan: 'turn off the light', orang: 'guru', level: [3] },
  { aksi: 'turn off the light', arti: 'matikan lampu', ikon: 'lampu', pecah: ['turn off', 'the light'], lawan: 'turn on the light', orang: 'guru', level: [3] },
  { aksi: 'turn on the fan', arti: 'nyalakan kipas', ikon: 'kipas', pecah: ['turn on', 'the fan'], lawan: 'turn off the fan', orang: 'guru', level: [3] },
  { aksi: 'turn off the fan', arti: 'matikan kipas', ikon: 'kipas', pecah: ['turn off', 'the fan'], lawan: 'turn on the fan', orang: 'guru', level: [3] },
  { aksi: 'drink some water', arti: 'minum air', ikon: 'gelas', pecah: ['drink', 'some water'], orang: 'guru', level: [3] },
  { aksi: 'have some water', arti: 'minta air', ikon: 'gelas', pecah: ['have', 'some water'], orang: 'tuanRumah', level: [3, 5] },
  { aksi: 'wash my hands', arti: 'cuci tangan', ikon: 'cuci', pecah: ['wash', 'my hands'], orang: 'guru', level: [3] },
  { aksi: 'join you', arti: 'ikut main', ikon: 'main', pecah: ['join', 'you'], orang: 'teman', level: [4] },
  { aksi: 'play with you', arti: 'main bersamamu', ikon: 'main', pecah: ['play', 'with you'], orang: 'teman', level: [4] },
  { aksi: 'have a turn', arti: 'dapat giliran', ikon: 'ayunan', pecah: ['have', 'a turn'], orang: 'teman', level: [4] },
  { aksi: 'fly your kite', arti: 'terbangkan layanganmu', ikon: 'layang', pecah: ['fly', 'your kite'], orang: 'pemilik', level: [4] },
  { aksi: 'use your shovel', arti: 'pakai sekopmu', ikon: 'sekop', pecah: ['use', 'your shovel'], orang: 'pemilik', level: [4] },
  { aksi: 'take a photo of you', arti: 'memotretmu', ikon: 'kamera', pecah: ['take', 'a photo of you'], orang: 'teman', level: [4] },
  { aksi: 'pet your cat', arti: 'elus kucingmu', ikon: 'kucing', pecah: ['pet', 'your cat'], orang: 'pemilik', level: [5] },
  { aksi: 'play with your blocks', arti: 'main balokmu', ikon: 'balok', pecah: ['play with', 'your blocks'], orang: 'pemilik', level: [5] },
  { aksi: 'watch TV', arti: 'nonton TV', ikon: 'tv', pecah: ['watch', 'TV'], orang: 'tuanRumah', level: [5] },
  { aksi: 'go home now', arti: 'pulang sekarang', ikon: 'rumah', pecah: ['go home', 'now'], orang: 'tuanRumah', level: [5] },
  { aksi: 'join the bow', arti: 'ikut membungkuk', ikon: 'main', pecah: ['join', 'the bow'], orang: 'kakAyu', level: [6] }
];

/* 12 benda (brief 5b). "scissors" selalu didahului your atau the. */
window.BENDA = [
  { en: 'crayon', id: 'krayon' }, { en: 'scissors', id: 'gunting' }, { en: 'glue', id: 'lem' }, { en: 'ruler', id: 'penggaris' },
  { en: 'eraser', id: 'penghapus' }, { en: 'pencil', id: 'pensil' }, { en: 'sharpener', id: 'rautan' }, { en: 'book', id: 'buku' },
  { en: 'ball', id: 'bola' }, { en: 'kite', id: 'layangan' }, { en: 'shovel', id: 'sekop' }, { en: 'camera', id: 'kamera' }
];

/* arti kartu flanel (tingkat 1-2, sakelar Tampilkan arti): dibangun dari bank aksi, ditambah potongan kartu tingkat 2 ke atas */
window.ARTI = (function () {
  var a = {
    'May I': 'bolehkah aku', 'Can I': 'bolehkah aku', 'May': 'boleh', 'Can': 'boleh', 'I': 'aku', 'please': 'mohon', 'Excuse me,': 'permisi',
    'lend': 'meminjamkan', 'Give me': 'berikan aku', 'here': 'di sini', 'sit': 'duduk', 'go': 'pergi', 'ask': 'bertanya', 'borrow': 'pinjam', 'use': 'pakai',
    'open': 'buka', 'close': 'tutup', 'turn on': 'nyalakan', 'turn off': 'matikan', 'drink': 'minum', 'have': 'minta', 'wash': 'cuci', 'join': 'ikut',
    'play': 'main', 'play with': 'main dengan', 'fly': 'terbangkan', 'take': 'ambil', 'pet': 'elus', 'watch': 'tonton', 'go home': 'pulang',
    'to the toilet': 'ke toilet', 'a question': 'pertanyaan', 'the window': 'jendela', 'the light': 'lampu', 'the fan': 'kipas', 'some water': 'air',
    'my hands': 'tanganku', 'you': 'kamu', 'with you': 'denganmu', 'a turn': 'giliran', 'your kite': 'layanganmu', 'your shovel': 'sekopmu',
    'a photo of you': 'fotomu', 'your cat': 'kucingmu', 'your blocks': 'balokmu', 'TV': 'TV', 'now': 'sekarang', 'the bow': 'membungkuk',
    'your crayon': 'krayonmu', 'your scissors': 'guntingmu', 'your ruler': 'penggarismu', 'your eraser': 'penghapusmu', 'your pencil': 'pensilmu',
    'a pencil': 'pensil', 'the glue': 'lem', 'Thank you!': 'terima kasih', 'Okay. Thank you.': 'baik, terima kasih', 'Here you are.': 'ini dia',
    'coming in': '(sedang) masuk', 'going out': '(sedang) keluar', 'sitting': '(sedang) duduk', 'going': '(sedang) pergi', 'asking': '(sedang) bertanya',
    'borrowing': '(sedang) pinjam', 'to borrow': 'untuk pinjam', 'opening': '(sedang) buka', 'turning on': '(sedang) nyalakan', 'drinking': '(sedang) minum',
    'washing': '(sedang) cuci', 'joining': '(sedang) ikut', 'having': '(sedang) dapat', 'flying': '(sedang) terbang', 'using': '(sedang) pakai',
    'taking': '(sedang) ambil', 'petting': '(sedang) elus', 'playing with': '(sedang) main', 'watching': '(sedang) tonton', 'going home': '(sedang) pulang',
    'closing': '(sedang) tutup', 'turning off': '(sedang) matikan'
  };
  window.AKSI.forEach(function (x) { if (!a[x.aksi]) a[x.aksi] = x.arti; });
  return a;
})();

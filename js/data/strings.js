/* Semua teks antarmuka berbahasa Indonesia (standar studio bagian 2: mudah ditinjau guru).
   Dialog bahasa Inggris tokoh ada di config/adegan.js. Tanpa tulisan fase dan kelas (brief keputusan 17). */
window.STR = {
  judul: { lengkap: 'Teater Kaus Kaki: Ask First, Please!', pita: 'Ask First, Please!', sub: 'Minta izin dulu, ya!' },
  putar: 'Putar perangkatmu supaya mendatar, ya.',
  muat: 'Menyiapkan panggung',
  muatTahu: 'Tahukah kamu? ',
  muatTips: [
    'May I...? dan Can I...? sama-sama dipakai untuk minta izin. May I...? terdengar lebih resmi, jadi cocok untuk guru dan orang tua.',
    'Excuse me mirip dengan "permisi": dipakai untuk memanggil atau lewat dengan sopan.',
    'Bahasa Indonesia memakai kata "pinjam" untuk dua arah, tetapi bahasa Inggris membedakannya: borrow (meminjam) dan lend (meminjamkan).',
    'Kata please berasal dari ungkapan lama if you please, artinya "bila kamu berkenan".',
    'Wayang adalah pertunjukan boneka tradisional Indonesia yang diakui UNESCO sebagai warisan budaya dunia.',
    'Boneka tangan bisa dibuat dari kaus kaki bekas, kancing, benang wol, dan kain flanel.',
    'Ms. dibaca "miz", sapaan sopan untuk perempuan, misalnya guru perempuan.',
    'Sebelum memotret orang lain, minta izin dulu: May I take a photo of you?',
    'Okay, thank you tetap diucapkan walau permintaan ditolak, supaya percakapan tetap ramah.',
    'Di banyak sekolah di dunia, murid mengangkat tangan sebelum berbicara di kelas.'
  ],
  tombol: {
    mulai: 'MULAI', kostum: 'Lemari Kostum', info: 'Informasi', referensi: 'Referensi', pengembang: 'Pengembang', tutup: 'Tutup',
    lanjut: 'Lanjut', ulangi: 'Ulangi', kembali: 'Kembali', siapPentas: 'Siap Pentas!', keJudul: 'Menu Utama', buku: 'Buku Naskah',
    lakukan: 'Lakukan', tunggu: 'Tunggu', cari: 'Cari cara lain', angkat: 'Angkat tangan', lewati: 'Lewati', nyalakan: 'Nyalakan mikrofon', nanti: 'Nanti saja'
  },
  ikon: {
    suaraNyala: 'Matikan semua suara', suaraMati: 'Nyalakan semua suara', layarPenuh: 'Layar penuh', keluarPenuh: 'Keluar dari layar penuh',
    fsDitolak: 'Layar penuh tidak tersedia di perangkat ini.', pengaturan: 'Pengaturan', jeda: 'Jeda', buku: 'Buku Naskah',
    dengarInstruksi: 'Dengarkan arahan Kak Ayu', dengarLagi: 'Dengar lagi', pelan: 'Dengar pelan', siap: 'Siap, periksa kalimatnya',
    mulut: 'Tombol Mulut: tahan (atau tahan Spasi) sambil mengucapkan kalimat', suaraSenyap: 'Suara sedang dimatikan.', suaraTokohMati: 'Suara tokoh sedang dimatikan di Pengaturan.',
    pintu: 'Pintu kelas. Ketuk dua kali.', mik: 'Mikrofon menyala', penonton: 'Penonton', kancing: 'Kancing', angkat: 'Angkat tangan Soki',
    mini: 'Ketuk untuk bermain', ayunan: 'Ayunan', pilihan: '{t}. Ketuk untuk memilih.',
    papan: 'Papan Flanel', baki: 'Baki kartu', kartuBaki: '{t}. Ketuk untuk menempel.', kartuPapan: '{t}. Ketuk untuk melepas.', boneka: 'Boneka {n}. Ketuk untuk bertanya.'
  },
  /* video pembuka (sekali, sebelum hook L1): narasi Kak Ayu mengikuti gambar video. mulai = detik video saat kalimat boleh dimulai;
     kalimat terakhir diucapkan di atas bingkai akhir video yang diam. */
  pembuka: [
    { mulai: 0, teks: 'Selamat datang di aula sekolah! Klub Boneka siap pentas.' },
    { mulai: 2.8, teks: 'Eh, itu Comot si buaya kaus kaki. Main terobos saja!' },
    { mulai: 99, teks: 'Hari ini kamu dalangnya. Bantu Soki minta izin dengan sopan, ya!' }
  ],
  ekstraSopan: 'Ekstra sopan! +{n}',
  /* tanda kecil di dekat tombol Dengar lagi, Dengar pelan, dan Tombol Mulut */
  tanda: { putar: 'Memutar ulang...', putarPelan: 'Memutar pelan...', tirukan: 'Sekarang tirukan!', selesaiPutar: 'Sudah diputar!',
    kosong: 'Belum ada kalimat.', ucapSelesai: 'Kalimat lengkap!', ucapKurang: 'Sedikit lagi!' },
  adegan: 'Adegan {n}: {j}',
  ulangAdegan: 'Ulang Adegan: {j}',

  /* arahan Kak Ayu: satu kalimat, maksimal 2 baris */
  arahan: {
    hookBuka: 'Pentas dimulai! Soki mau masuk kelas.',
    tipBuku: 'Lupa kalimatnya? Buka Buku Naskah di pojok kanan atas.',
    ketuk: 'Ups, Comot lupa mengetuk. Ketuk pintunya dua kali.',
    ketukLagi: 'Ketuk pintunya dua kali, ya.',
    ketukSekali: 'Sekali lagi! Ketuk dua kali.',
    rakitPertama: 'Seret kartu ke Papan Flanel, atau ketuk kartunya.',
    rakit: 'Susun kalimat minta izin, lalu tekan tombol centang.',
    rakitPenuh: 'Kalimatnya siap? Tekan tombol centang.',
    dengarSoki: 'Dengarkan Soki dulu.',
    giliran: 'Giliranmu! Tahan Tombol Mulut sambil mengucapkan kalimatnya.',
    giliranMik: 'Giliranmu! Ucapkan kalimatnya, mulut Soki ikut bergerak.',
    belumHabis: 'Ucapkan sampai habis, ya. Tahan lebih lama.',
    /* sesudah murid menirukan kalimat sampai habis. Lafal tidak dinilai, jadi yang dipuji adalah usahanya. */
    pujiUcap1: 'Hebat! Kalimatmu selesai diucapkan.',
    pujiUcap2: 'Bagus! Kamu mengucapkannya sampai habis.',
    pujiUcap3: 'Keren! Penonton mendengar kalimatmu.',
    jawab: '{n} menjawab. Apa yang Soki lakukan sekarang?',
    jawabOtomatis: '{n} menjawab. Dengarkan baik-baik.',
    pilih: 'Siapa yang kamu tanya? Ketuk bonekanya.',
    angkat: '{n} sedang bercerita. Angkat tangan dulu.',
    angkatDulu: 'Angkat tangan dulu, lalu tunggu dipanggil.',
    dipanggil: '{n} memanggilmu. Sekarang minta izin.',
    penutup: 'Jangan lupa berterima kasih. Tempel kartunya.',
    tepuk: 'Hebat! Penonton bertepuk tangan.',
    tungguBel: 'Bagus, Soki menunggu dengan sabar.',
    contoh: 'Lihat, begini caranya.',
    contohTindakan: 'Lihat, jawabannya {j}. Jadi, pilih {t}.',
    ulang: 'Ayo coba adegan ini sekali lagi.',
    sapa: '{n} siap mendengar. Susun kalimat minta izin.',
    panggil: '{n} sedang sibuk. Panggil dengan sopan: tempel kartunya.',
    kembalikan: '{n} mencari barangnya. Kembalikan, lalu berterima kasih.',
    kembaliUrut: 'Berikan dulu barangnya: Here you are. Lalu Thank you!',
    rondeLain: 'Hormati jawabannya. Coba minta kepada Ms. Wulan.',
    rondeLagi: 'Bagus! Masih ada yang menyala. Minta izin lagi.',
    lempar: 'Ayo main! Ketuk bolanya tiga kali.',
    pasir: 'Ayo bangun istana! Ketuk pasirnya tiga kali.',
    balok: 'Ayo susun! Ketuk baloknya tiga kali.',
    antre: 'Soki antre di belakang Tito. Tunggu giliranmu, ya.',
    serobot: 'Eits, belum giliran Soki. Tunggu dulu, ya.',
    giliranSoki: 'Sekarang giliran Soki!',
    foto: 'Klik! Fotonya masuk Album Pentas.',
    pr: 'Soki dan Nia mengerjakan PR bersama.',
    tungguSabar: 'Bagus, Soki menunggu dengan sabar.',
    antreComot: 'Lihat! Sekarang Comot juga ikut antre.',
    guruMulai: 'Soki jadi guru! Dengarkan permintaannya, lalu susun jawaban.',
    guru: 'Lihat panggungnya, lalu susun jawaban Soki.',
    betulkan: 'Ada satu kartu yang salah di naskah Comot. Ketuk kartunya.',
    betulkanGanti: 'Pilih kartu pengganti yang benar.',
    adeganTempat: 'Buat adeganmu sendiri! Pilih tempatnya.',
    adeganKebutuhan: 'Soki butuh apa?',
    adeganLawan: 'Kepada siapa Soki minta izin?',
    adeganJawab: 'Bagaimana jawabannya?',
    adeganPentas: 'Adeganmu siap. Ayo pentaskan!',
    finale: 'Pentas Besar hampir selesai. Lihat Comot!'
  },
  /* petunjuk bertingkat per jenis kesalahan (brief bagian 8): [salah ke-1, salah ke-2] */
  petunjuk: {
    kosong: ['Tempel kartu ke Papan Flanel dulu.', 'Mulai dengan kartu May I.'],
    belumLengkap: ['Kalimatnya belum lengkap. Soki mau apa?', 'Tambahkan kartu aksi sesudah May I.'],
    urutan: ['Untuk bertanya, May di depan: May I ...?', 'Susun: May I, lalu aksinya.'],
    tanpaI: ['Siapa yang minta izin? Tambahkan I.', 'May I ...? Kartu I ada di baki.'],
    tanpaModal: ['Mulai dengan May I atau Can I.', 'Kartu May I ada di baki.'],
    bentuk: ['Sesudah May I, pakai kata kerja polos tanpa -ing: May I {v} ...?', 'Pakai {v}, bukan {s}.'],
    pleaseLetak: ['Please ada di akhir kalimat, atau tepat sesudah May I.', 'Pindahkan kartu please ke ujung kalimat.'],
    lend: ['Lend artinya meminjamkan. Kalau kamu yang meminjam, pakai borrow.', 'Pakai borrow.'],
    pleaseGanda: ['Cukup satu please.', 'Lepas salah satu kartu please.'],
    excuseTengah: ['Excuse me dipakai di awal, seperti permisi.', 'Pindahkan Excuse me ke depan.'],
    perintah: ['Itu menyuruh, bukan minta izin. Mulai dengan May I.', 'Pakai May I ...?'],
    aksi: ['Lihat lagi: apa yang Soki butuhkan?', 'Lihat gelembung di atas Soki.'],
    orang: ['Tanya pemiliknya, atau orang dewasa yang bertanggung jawab.', 'Ketuk boneka yang bersinar.'],
    /* {a} = kalimat pertama jawaban yang barusan didengar */
    boleh: ['"{a}" artinya boleh. Soki boleh melakukannya.', 'Jawabannya boleh. Pilih Lakukan.'],
    tunggu: ['"{a}" artinya nanti. Soki menunggu dulu.', 'Jawabannya tunggu. Pilih Tunggu.'],
    tidak: ['"{a}" artinya tidak boleh. Hormati jawabannya.', 'Jawabannya tidak boleh. Pilih Cari cara lain.'],
    kataGanti: ['Yang diberi izin adalah temanmu, jadi pakai you: Yes, you may.', 'Pakai kartu dengan kata you.'],
    kelompok: ['Lihat lagi panggungnya: boleh, tunggu, atau tidak boleh?', 'Pilih satu kartu jawaban saja.'],
    kurangPas: ['Sure, here you are dipakai saat memberi barang. Coba Yes, you may.', 'Pakai Yes, you may.'],
    tanpaAlasan: ['Kalau tidak boleh, sebutkan alasannya.', 'Tambahkan kartu alasan sesudah jawabannya.'],
    alasan: ['Alasannya belum cocok. Lihat lagi panggungnya.', 'Cari alasan yang sesuai dengan panggung.'],
    alasanLebih: ['Cukup satu kartu jawaban. Kalau boleh, tidak perlu alasan.', 'Lepas kartu alasan yang tidak perlu.'],
    naskah: ['Belum tepat. Baca lagi naskahnya pelan-pelan.', 'Kartu yang salah sekarang bersinar.'],
    ganti: ['Pengganti itu belum benar. Coba yang lain.', 'Pakai kata kerja tanpa -ing atau to, atau kata you.'],
    adeganLawan: ['Tanya pemiliknya, atau orang dewasa yang bertanggung jawab.', 'Kucing tidak bisa memberi izin. Pilih orang.'],
    adeganJawab: ['Jawaban itu kurang masuk akal untuk kebutuhan ini.', 'Coba pilih Boleh.']
  },

  boneka: {
    judul: 'Buat Bonekamu', arahan: 'Buat bonekamu! Ketuk warna kesukaanmu.', arahanUbah: 'Ubah bonekamu sesukamu.',
    tab: { warna: 'Warna', motif: 'Motif', mata: 'Mata', rambut: 'Rambut', aksesori: 'Aksesori' },
    aksesori: {
      topiPet: 'Topi pet', pita: 'Pita', bunga: 'Bunga flanel', kacamata: 'Kacamata', dasiKupu: 'Dasi kupu', ikatKepala: 'Ikat kepala',
      syal: 'Syal', headset: 'Headset', topiPesta: 'Topi pesta', topiKoki: 'Topi koki', topiLebar: 'Topi lebar', mahkota: 'Mahkota'
    },
    lemari: 'Lemari Kostum', kancingmu: 'Kancingmu: {n}', harga: '{n} Kancing', ariaKunci: '{a}, terkunci, {n} Kancing',
    dibuka: '{a} terbuka!', kurang: 'Kumpulkan {n} Kancing lagi, ya.', arahanAksesori: 'Pakai Kancing untuk membuka aksesori.',
    motif: { polos: 'Polos', garis: 'Garis', bintik: 'Bintik' },
    mata: { beda: 'Beda', bulat: 'Bulat', hati: 'Hati' },
    rambut: { jambul: 'Jambul', kuncir: 'Kuncir', keriting: 'Keriting', poni: 'Poni' },
    nama: 'Nama boneka', namaCatatan: 'Boleh diganti, paling banyak 12 huruf.', bawaan: 'Soki', aria: 'Pilih {k}: {n}'
  },
  poster: {
    judul: 'Jadwal Pentas', segera: 'Segera hadir', terkunci: 'Selesaikan adegan sebelumnya dulu.', belum: 'Belum dimainkan', main: 'Main',
    level: ['Tok Tok!', 'Pinjam, Ya?', 'Kelas Gerah', 'Main Bersama', 'Rumah Nia', 'Pentas Besar', 'Panggung Bebas'],
    bebas: 'Latihan bebas: pilih tempat, kebutuhan, dan lawan bicaramu sendiri.'
  },
  /* Bahan cetak (brief bagian 11 TAMBAHAN 3, 4, 6): pratinjau, Cetak (A4), Simpan gambar (PNG). Tanpa nama murid secara bawaan. */
  cetak: {
    tombol: { cetak: 'Cetak', simpan: 'Simpan gambar', sertifikat: 'Sertifikat', kartu: 'Kartu Izin Kelas', pola: 'Pola Boneka' },
    bahanJudul: 'Bahan cetak untuk kelas:',
    tersimpan: 'Gambar disimpan.', gagal: 'Gambar tidak bisa disimpan di perangkat ini. Coba tombol Cetak.',
    kaki: 'Teater Kaus Kaki: Ask First, Please!  ·  Ruang Murid',
    kartu: {
      judul: 'Kartu Izin Kelas', petunjuk: 'Gunting di garis putus-putus, lalu tempel di kelas.', berkas: 'kartu-izin-kelas.png',
      isi: [
        ['May I come in?', 'Bolehkah aku masuk?', 'ketuk'], ['May I go to the toilet?', 'Bolehkah aku ke toilet?', 'toilet'],
        ['May I drink some water?', 'Bolehkah aku minum?', 'gelas'], ['May I go out?', 'Bolehkah aku keluar?', 'pintu'],
        ['May I ask a question?', 'Bolehkah aku bertanya?', 'tanya'], ['May I borrow a pencil?', 'Bolehkah aku pinjam pensil?', 'pensil'],
        ['May I wash my hands?', 'Bolehkah aku cuci tangan?', 'cuci'], ['May I open the window?', 'Bolehkah aku buka jendela?', 'jendela']
      ]
    },
    pola: {
      judul: 'Pola Boneka Kaus Kaki', berkas: 'pola-boneka-kaus-kaki.png', bahanJudul: 'Bahan',
      bahan: ['Kaus kaki bekas yang bersih', 'Flanel merah muda dan putih', '2 kancing besar', 'Benang wol', 'Lem kain, atau jarum dan benang'],
      langkah: ['Siapkan kaus kaki bekas yang bersih.', 'Masukkan tanganmu. Ibu jari menjadi rahang bawah.', 'Tempel mulut dari flanel merah muda (pola A).',
        'Tempel mata flanel putih (pola B), lalu kancingnya.', 'Ikat benang wol untuk rambut. Siap pentas!'],
      polaA: 'Pola A: mulut (flanel merah muda)', polaB: 'Pola B: mata (flanel putih), buat 2',
      skala: 'Pola A dan B berukuran asli bila dicetak dengan skala 100%.',
      aman: 'Minta bantuan orang dewasa saat memakai gunting, jarum, atau lem.'
    },
    sertifikat: {
      judul: 'Sertifikat Dalang Muda', berkas: 'sertifikat-dalang-muda.png', diberikan: 'diberikan kepada',
      karena: 'karena telah memandu Soki meminta izin dengan sopan', karena2: 'di Teater Kaus Kaki: Ask First, Please!',
      dikuasai: 'Yang sudah kukuasai:', belum: 'Terus berlatih, ya! Setiap pentas membuatmu makin pandai.',
      bintang: '{n} dari 18 bintang', tanggal: 'Tanggal', guru: 'Guru'
    }
  },
  /* Hasil Belajarku (brief bagian 2 dan 3c): kalimat anak per keterampilan; status tanpa kata "gagal" */
  hasil: {
    judul: 'Hasil Belajarku', sub: 'Ini yang sudah kamu kuasai sebagai dalang:',
    tag: {
      pola: 'Aku bisa menyusun kalimat minta izin: May I ...?',
      aksi: 'Aku tahu kata yang tepat untuk yang kubutuhkan.',
      situasi: 'Aku minta izin kepada orang yang tepat, untuk hal yang cocok.',
      sopan: 'Aku minta izin dengan sopan dan berterima kasih.',
      'paham-jawaban': 'Aku paham jawabannya: boleh, tunggu, atau tidak boleh.',
      menjawab: 'Aku bisa menjawab saat teman minta izin.',
      ucap: 'Aku berani mengucapkan kalimat izin dalam bahasa Inggris.'
    },
    status: { dikuasai: 'Dikuasai', berkembang: 'Berkembang', latihan: 'Ayo latih lagi', belum: 'Belum dicoba' },
    guru: 'Catatan untuk Guru', kosong: 'Mainkan pentas dulu, ya. Hasilnya akan muncul di sini.'
  },
  tirai: {
    judul: 'Tirai Tutup!', penonton: 'Penonton: {n} kursi terisi', kancing: 'Kancing: +{n}', kartuBaru: 'Kartu Sopan baru:',
    bintangAria: '{n} dari 3 bintang', catatan3: 'Sempurna! Semua tepat sejak percobaan pertama.', catatan2: 'Bagus sekali! Main lagi untuk bintang ke-3.', catatan1: 'Pentas selesai! Coba lagi supaya lebih tepat.'
  },
  buku: {
    judul: 'Buku Naskah', tab: { ungkapan: 'Ungkapan', sopan: 'Kartu Sopan' },
    kelompok: { minta: 'Minta izin', boleh: 'Boleh', tunggu: 'Tunggu', tidak: 'Tidak boleh', tutup: 'Menutup' },
    terkunci: 'Belum terbuka', dengar: 'Dengar: {t}'
  },
  kartuSopan: [
    'Ketuk dulu sebelum masuk.', 'Angkat tangan, tunggu dipanggil.', 'May I + kata kerja polos: May I go out?',
    'Borrow artinya meminjam. Lend artinya meminjamkan.', 'Tanya pemiliknya, bukan hewannya.', 'Kembalikan barang pinjaman dan bilang Thank you.',
    'Lihat keadaannya dulu.', 'Sure, Of course, Go ahead artinya boleh.', 'Not now artinya nanti. Tunggu giliranmu.',
    'Sorry, you can\'t artinya tidak boleh. Bilang Okay. Thank you.', 'Excuse me artinya permisi.', 'Yes, you may. Temanmu yang diberi izin, jadi pakai you.'
  ],
  mik: {
    judul: 'Mikrofon Boneka', ajakan: 'Mau mulut Soki bergerak mengikuti suaramu?',
    privasi: 'Gim hanya mendengar keras-pelan suaramu untuk menggerakkan mulut boneka. Suaramu tidak direkam dan tidak disimpan.',
    ditolak: 'Tidak apa-apa. Pakai Tombol Mulut saja.', tidakAda: 'Mikrofon tidak tersedia di sini. Pakai Tombol Mulut saja.', nyala: 'Mikrofon Boneka menyala.'
  },
  pengaturan: {
    judul: 'Pengaturan', musik: 'Musik', efek: 'Efek suara', suara: 'Suara tokoh', suaraCatatan: 'Kalimat bahasa Inggris',
    bacakan: 'Bacakan arahan', santai: 'Mode Santai', santaiCatatan: 'Bantuan lebih banyak', kurangi: 'Kurangi animasi', kurangiCatatan: 'Diatur oleh perangkat',
    arti: 'Tampilkan arti', artiCatatan: 'Arti di kartu', mik: 'Mikrofon Boneka', mikCatatan: 'Tidak direkam',
    muridBaru: 'Murid baru', muridBaruCatatan: 'Hapus progres di perangkat ini', hapus: 'Hapus progres', yakin: 'Yakin? Ketuk lagi', nyala: 'Nyala', mati: 'Mati'
  },
  jeda: { judul: 'Jeda', lanjut: 'Lanjut', ulangi: 'Ulangi level', poster: 'Poster Pentas', pengaturan: 'Pengaturan', keJudul: 'Menu Utama' },

  /* Informasi, Referensi, Pengembang (brief bagian 10). Tanpa tautan keluar. */
  info: {
    info: {
      judul: 'Informasi',
      tab: { tujuan: 'Tujuan', cara: 'Cara Main', ungkapan: 'Ungkapan', guru: 'Untuk Guru' },
      pengantar: 'Klub Boneka butuh dalang baru! Bantu Soki menunjukkan cara meminta izin dengan sopan.',
      tujuanJudul: 'Tujuan pembelajaran',
      tujuan: 'Murid mampu meminta izin dalam bahasa Inggris dengan sopan sesuai situasi, lalu memahami dan menanggapi jawabannya, baik diizinkan, diminta menunggu, maupun ditolak.',
      meta: 'Bahasa Inggris. Sekitar 8-12 menit per pentas; progres tersimpan di perangkat ini.',
      cara: [
        'Lihat apa yang dibutuhkan Soki, lalu pilih kepada siapa meminta izin.',
        'Susun kalimat di Papan Flanel: seret kartunya, atau ketuk.',
        'Dengarkan Soki, lalu tahan Tombol Mulut sambil mengucapkan kalimatnya.',
        'Dengarkan jawabannya: Lakukan, Tunggu, atau Cari cara lain.'
      ],
      caraCatatan: 'Tidak ada game over. Salah? Kak Ayu memberi petunjuk.',
      ungkapanJudul: 'Ungkapan penting:',
      ungkapan: [
        ['Minta izin', 'May I ...? / Can I ...? / Excuse me. / please'],
        ['Boleh', 'Yes, you may. / Sure. / Of course. / Go ahead.'],
        ['Tunggu', 'Not now, please. / Wait a minute, please.'],
        ['Tidak boleh', 'Sorry, you can\'t. + alasan'],
        ['Menutup', 'Thank you! / Okay. Thank you.']
      ],
      guru: [
        'Pemanasan 5 menit dengan Buku Naskah dan tanya-jawab bersama: May I come in? Yes, you may!',
        'Cara bermain Mode Kelas: proyeksikan gim, satu murid mengetuk, seluruh kelas mengucapkan kalimat Soki bersama.',
        'Mikrofon Boneka hanya mengukur keras-pelan suara untuk menggerakkan mulut boneka. Suara tidak direkam, tidak disimpan, dan tidak dikirim. Bisa dimatikan di Pengaturan.',
        'Gim tidak menilai lafal. May I dan Can I sama-sama benar; May I terdengar lebih resmi.',
        'Lanjutkan dengan bermain peran memakai boneka kaus kaki buatan murid. Data hanya di perangkat ini, tanpa data pribadi.'
      ]
    },
    /* Catatan untuk Guru (brief bagian 13b): tanpa nama, tanpa audio, tanpa fase dan kelas */
    catatan: {
      judul: 'Catatan untuk Guru',
      tab: { ringkasan: 'Ringkasan', keterampilan: 'Keterampilan', kesalahan: 'Kesalahan', penting: 'Penting' },
      pentingJudul: 'Perlu diketahui guru:',
      ringkasanJudul: 'Ringkasan bermain di perangkat ini',
      baris: {
        level: 'Pentas selesai', bintang: 'Bintang', waktu: 'Waktu bermain', ucap: 'Kalimat diucapkan', ekstra: 'Ekstra Sopan',
        santai: 'Mode Santai', petunjuk: 'Dibantu contoh (petunjuk ke-3)'
      },
      nilai: {
        level: '{n} dari 6', bintang: '{n} dari 18', waktu: '{m} menit', ucap: '{n} kalimat: tombol {t}, mikrofon {k}', ekstra: '{n} kali',
        santai: { ya: 'Pernah dipakai', tidak: 'Tidak dipakai' }, petunjuk: '{n} kali'
      },
      catatanTetap: [
        'Gim tidak menilai lafal. Keterampilan "berani mengucapkan" dihitung dari kalimat yang dituntaskan, bukan ketepatan ucapan.',
        'May I dan Can I sama-sama benar. May I terdengar lebih resmi, cocok untuk guru dan orang tua.',
        'Data hanya tersimpan di perangkat ini, tanpa nama dan tanpa rekaman suara.'
      ],
      simpan: 'Simpan catatan', tersimpan: 'Catatan disimpan sebagai berkas teks.', gagalSimpan: 'Perangkat ini tidak mengizinkan menyimpan berkas.',
      kolom: { keterampilan: 'Keterampilan', tepat: 'Tepat coba pertama', status: 'Status' },
      tepat: '{b} dari {n} ({p}%)', tepatUcap: '{n} kalimat', belum: 'Belum ada data',
      tag: {
        pola: 'Menyusun May I / Can I + kata kerja dasar',
        aksi: 'Memilih kata kerja dan benda yang tepat',
        situasi: 'Meminta kepada orang yang tepat, sesuai keadaan',
        sopan: 'Mengetuk, angkat tangan, Excuse me, please, Thank you',
        'paham-jawaban': 'Memahami jawaban boleh, tunggu, tidak boleh',
        menjawab: 'Memberi atau menolak izin (kata ganti you)',
        ucap: 'Berani mengucapkan kalimat izin'
      },
      kesalahanPengantar: 'Kesalahan yang paling sering muncul, beserta saran kegiatan:',
      tanpaKesalahan: 'Belum ada kesalahan yang berulang. Bagus!',
      kali: '{n} kali',
      /* kode miskonsepsi (Save.data.miskonsepsi) -> [nama, saran untuk guru] */
      mis: {
        urutan: ['Urutan kata salah (mis. I may go?)', 'Latih pola tanya: May di depan, lalu I. Nyanyikan "May I come in? Yes, you may!".'],
        tanpaI: ['Lupa kata I (May go out?)', 'Tekankan siapa yang meminta: May I ...?'],
        tanpaModal: ['Tidak memakai May/Can', 'Ulangi kalimat pembuka May I ... bersama-sama.'],
        bentuk: ['Bentuk kata kerja salah (going, to go, goes)', 'Sesudah May I selalu kata kerja dasar: go, come, open.'],
        lend: ['Tertukar borrow dan lend', 'Peragakan dengan benda: borrow = meminjam, lend = meminjamkan.'],
        pleaseGanda: ['Please dipakai dua kali', 'Cukup satu please, di akhir atau sesudah May I.'],
        excuseTengah: ['Excuse me di tengah kalimat', 'Excuse me seperti "permisi", diucapkan paling awal.'],
        perintah: ['Menyuruh, bukan meminta (Give me ...)', 'Bandingkan "Give me" dengan "May I borrow ...?".'],
        aksi: ['Aksi tidak sesuai kebutuhan', 'Ajak murid menyebut dulu apa yang dibutuhkan, baru menyusun kalimat.'],
        belumLengkap: ['Kalimat belum lengkap', 'Latih kalimat utuh: May I + kata kerja + benda.'],
        kosong: ['Menekan centang tanpa kartu', 'Pandu langkah pertama bersama di layar.'],
        orangSalah: ['Bertanya kepada orang yang salah', 'Diskusikan: siapa pemilik barang atau orang dewasa yang bertanggung jawab?'],
        tanyaHewan: ['Meminta izin kepada hewan', 'Bahas bahwa izin diminta kepada pemilik, bukan hewannya.'],
        'jawab-boleh': ['Ragu bertindak padahal boleh', 'Latih arti Sure, Of course, Go ahead.'],
        'jawab-tunggu': ['Tidak menunggu saat diminta menunggu', 'Latih arti Not now, Wait a minute, Maybe later.'],
        'jawab-tidak': ['Salah memahami jawaban tidak boleh','Tekankan menghormati jawaban "Sorry, you can\'t" dan mencari cara lain.'],
        serobot: ['Menyerobot antrean', 'Bermain peran antre: Can I have a turn? Wait for your turn.'],
        bicaraSaatGuru: ['Berbicara sebelum dipanggil', 'Latih rutinitas angkat tangan, tunggu dipanggil.'],
        kembaliUrut: ['Urutan mengembalikan barang', 'Latih "Here you are. Thank you!" saat mengembalikan.'],
        'menjawab-kataGanti': ['Kata ganti salah saat menjawab (Yes, I may)', 'Yang diberi izin adalah lawan bicara: Yes, you may.'],
        'menjawab-kelompok': ['Jawaban tidak sesuai keadaan', 'Bahas kapan menjawab boleh, tunggu, atau tidak boleh.'],
        'menjawab-tanpaAlasan': ['Menolak tanpa alasan', 'Latih "Sorry, you can\'t. It\'s raining."'],
        'menjawab-alasan': ['Alasan tidak cocok', 'Cocokkan alasan dengan keadaan di panggung.'],
        'menjawab-alasanLebih': ['Menambah alasan yang tidak perlu', 'Saat memberi izin cukup "Yes, you may."'],
        'menjawab-kurangPas': ['Ungkapan boleh kurang pas', '"Here you are" dipakai saat memberi barang; untuk izin pakai "Yes, you may."'],
        'menjawab-urutan': ['Alasan diucapkan sebelum jawaban', 'Jawab dulu (Sorry, you can\'t.), lalu alasannya.'],
        'menjawab-kosong': ['Menekan centang tanpa kartu jawaban', 'Pandu memilih kartu jawaban bersama.'],
        pleaseLetak: ['Letak please salah', 'Please diucapkan di akhir kalimat atau tepat sesudah May I.'],
        naskahCari: ['Sulit menemukan kesalahan di naskah', 'Baca naskah bersama pelan-pelan, kata demi kata.'],
        naskahGanti: ['Memilih pengganti yang salah', 'Bandingkan bentuk kata kerja dasar dan kata ganti you.'],
        adeganJawab: ['Jawaban Adeganku kurang masuk akal', 'Diskusikan alasan yang masuk akal untuk menolak atau menunda.'],
        adeganLawan: ['Lawan bicara Adeganku tidak tepat', 'Diskusikan siapa yang berhak memberi izin.']
      },
      berkas: 'catatan-teater-kaus-kaki.txt'
    },
    referensi: {
      judul: 'Referensi',
      tab: { sumber: 'Sumber Materi', ka: 'Kecerdasan Artifisial' },
      sumberPengantar: 'Sumber materi gim ini:',
      sumber: [
        ['Badan Standar, Kurikulum, dan Asesmen Pendidikan (2025).', 'Keputusan Kepala BSKAP Nomor 046/H/KR/2025 tentang Capaian Pembelajaran.', 'Kementerian Pendidikan Dasar dan Menengah Republik Indonesia.'],
        ['Emilia, E., Wijayanti, M.A., dkk. (2025).', 'Panduan Mata Pelajaran Bahasa Inggris Fase B-F dan Fase F Tingkat Lanjut.', 'Badan Standar, Kurikulum, dan Asesmen Pendidikan, Kementerian Pendidikan Dasar dan Menengah Republik Indonesia.']
      ],
      topik: 'Topik: Speaking, Asking for Permission (meminta izin, memberi izin, menunda, dan menolak dengan sopan).',
      huruf: 'Huruf: DynaPuff dan Andika (SIL Open Font License).',
      kaPengantar: 'Pengembang memakai kecerdasan artifisial (KA) sebagai alat bantu.',
      ka: [
        ['Gambar', 'Latar dibuat dengan ChatGPT; boneka digambar kode.'],
        ['Musik dan video', 'Musik dibuat dengan Suno, video dengan Google Flow.'],
        ['Suara', 'Suara tokoh memakai suara perangkat (TTS).'],
        ['Kode dan teks', 'Disusun dengan bantuan Claude (Anthropic).'],
        ['Pemeriksaan', 'Diuji otomatis. Pengembang bertanggung jawab atas isinya.'],
        ['Saat bermain', 'Tanpa KA dan internet. Tidak ada data murid yang dikirim.']
      ],
      kaRujukanJudul: 'Rujukan',
      kaRujukan: ['Purwarianti, A., dkk. (2025).', 'Panduan Pemanfaatan Kecerdasan Artifisial untuk Guru PAUD, Pendidikan Dasar, dan Pendidikan Menengah.', 'Jakarta: Pusat Kurikulum dan Pembelajaran & Pusat Standar dan Kebijakan Pendidikan.']
    },
    pengembang: {
      judul: 'Pengembang',
      tahun: 'Tahun pembuatan: 2026', urutan: 'Pengembang {n} dari {t}',
      sebelumnya: 'Pengembang sebelumnya', berikutnya: 'Pengembang berikutnya',
      profil: [
        {
          nama: 'Jamaluddin', foto: 'pengembang', fotoAlt: 'Foto Jamaluddin',
          baris: ['UPTD SMPN 2 Robatal', 'jamaluddin551@guru.smp.belajar.id', { ikon: 'instagram', alt: 'Instagram', teks: 'tretanjamal' }],
          daftarJudul: 'Prestasi dan Pengalaman',
          daftar: ['Narasumber Digitalisasi Pembelajaran Kemendikdasmen', 'Guru Pejuang Digital', 'Juara 1 Lomba Inovasi Guru SMP Kabupaten Sampang 2026',
            'Juara 1 Guru Inspiratif SMP Kabupaten Sampang 2026', 'Komunitas Belajar Terbaik BLPT Kemendikdasmen 2024'],
          /* teks saja, bukan tautan (standar studio: tanpa tautan keluar) */
          bawah: ['Pengembang taneyan.com', 'CV: yukmain.id/tretanjamal']
        },
        { nama: 'Sari Rakhmawati', foto: 'pengembang2', fotoAlt: 'Foto Sari Rakhmawati', baris: ['SDN Pasarenan 2 Kecamatan Kedungdung'] }
      ]
    }
  }
};

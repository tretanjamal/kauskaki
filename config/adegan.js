/* Isi pentas L1-L6 (brief bagian 6). Dialog bahasa Inggris tokoh ada di sini; arahan bahasa Indonesia ada di js/data/strings.js.
   Kunci adegan:
     latar 'lorong' | 'kelas' | 'prakarya' | 'taman' | 'teras' | 'rumah'; tokoh {nama: x} (x dasar boneka, koordinat 1280x720)
     properti [{jenis: 'meja'|'kursi'|'ayunan'|'pasir'|'sofa'|'tv'|'mangkuk'|'benda', x, ...}]; pegang {tokoh: benda di tangan}
     keadaan (L3): {cuaca: 'cerah'|'hujan'|'mendung', panas, jendela: 'buka'|'tutup', kipas, lampu, gelap, haus, tanganKotor, pulang}
     sesudah: perubahan keadaan bila permintaan dikabulkan
     gag: lelucon Comot di awal ('terobos', 'kabur', 'caplok', 'rebut'); ketuk: harus mengetuk pintu; angkat: harus angkat tangan dulu
     pilih: {benar, calon[], arahan{nama: kalimat}, netral[] (boleh ditanya lebih dulu, tidak dihitung salah)}
     panggilSibuk: orang dewasa sibuk, murid lebih dulu menempel dan mengucapkan "Excuse me, ..." (brief 6b F)
     kebutuhan: ikon gelembung pikiran Soki; lawan: tokoh yang menjawab; dewasa: lawan bicara orang dewasa (Ekstra Sopan)
     modal: 'Can' bila kartu inti tingkat 1-2 sebaiknya Can I (dengan teman); excuse: kartu "Excuse me," selalu tersedia
     panggil: kalimat lawan sebelum Soki meminta izin; cerita: kalimat lawan saat bercerita (adegan angkat tangan)
     aksi: aksi yang benar; aksiJuga: aksi lain yang sama benarnya; pecah: [kata kerja, pelengkap] untuk tingkat 2 ke atas
     aksiSalah: pengecoh makna; bentukSalah: pengecoh -ing; lend: kartu pengecoh "lend" (tingkat 2 ke atas); pengecoh1: kartu pengecoh tingkat 1
     reaksi {aksi salah: jawaban wajar}; jawaban {teks, dorong (bila murid ragu padahal boleh)}; tindakan 'pilih' | 'otomatis'
     lanjut: kalimat sesudah menunggu; akibat: 'masuk' | 'duduk' | 'keluar' | 'tanya' | 'terima' | 'keadaan' | 'minum' | 'cuci' | 'gabung' | 'antre' | 'foto' | 'elus' | 'pr'
     mini: aksi kecil sesudah dikabulkan {jenis: 'lempar'|'pasir'|'balok', n}; antre: {depan: [tokoh], pemakai}
     kembalikan: adegan mengembalikan barang tanpa meminta izin {kepada, benda, kartu: [...]}
     ronde: permintaan berikutnya dalam adegan yang sama (kunci di atas menimpa ronde sebelumnya); arahanRonde: kunci STR.arahan
     penutup / balasan: kartu terima kasih; varian: adegan serupa untuk Ulang Adegan (benda, orang, atau keadaan berbeda); kancing: hadiah adegan */

window.LEVEL = [
  { id: 'L1', kancing: 60, adegan: [
    {
      id: 'l1a1', judul: 'Tok Tok!', latar: 'lorong', hook: true, gag: 'terobos', ketuk: true,
      tokoh: { soki: 590 }, lawan: 'wulan', dewasa: true, panggil: 'Yes?',
      aksi: 'come in', pecah: ['come in'], aksiSalah: ['go out'], bentukSalah: 'coming in',
      reaksi: { 'go out': 'Go out? But you are outside!' },
      jawaban: { teks: 'Yes, come in, please!' }, tindakan: 'otomatis', akibat: 'masuk', kancing: 5
    },
    {
      id: 'l1a2', judul: 'May I Sit Here?', latar: 'kelas', kebutuhan: 'duduk',
      tokoh: { wulan: 330, soki: 610, bimo: 980 }, kursi: { x: 810, tas: true },
      pilih: { benar: 'bimo', calon: ['wulan', 'bimo'], arahan: { wulan: 'It\'s Bimo\'s bag. Ask Bimo, please.' } },
      lawan: 'bimo', dewasa: false, panggil: 'Yes, Soki?',
      aksi: 'sit here', pecah: ['sit', 'here'], aksiSalah: ['go out'], bentukSalah: 'sitting',
      reaksi: { 'go out': 'Go out? But the lesson is starting!' },
      jawaban: { teks: 'Sure!', dorong: 'You can sit here!' }, tindakan: 'pilih', akibat: 'duduk',
      penutup: 'Thank you!', balasan: 'You\'re welcome!', kancing: 10,
      varian: { tokoh: { wulan: 330, soki: 610, rara: 980 }, pilih: { benar: 'rara', calon: ['wulan', 'rara'], arahan: { wulan: 'It\'s Rara\'s bag. Ask Rara, please.' } }, lawan: 'rara', jawaban: { teks: 'Of course!', dorong: 'Sit here, Soki!' } }
    },
    {
      id: 'l1a3', judul: 'Ke Toilet', latar: 'kelas', kebutuhan: 'toilet', angkat: true,
      tokoh: { wulan: 370, soki: 690, bimo: 940 }, lawan: 'wulan', dewasa: true,
      cerita: 'And the little cat sat on the mat...', panggil: 'Yes, Soki?',
      aksi: 'go to the toilet', pecah: ['go', 'to the toilet'], aksiSalah: ['come in'], bentukSalah: 'going',
      reaksi: { 'come in': 'Come in? You are already inside, Soki.' },
      jawaban: { teks: 'Yes, you may.', dorong: 'Go ahead, Soki.' }, tindakan: 'pilih', akibat: 'keluar', kancing: 10,
      varian: { kebutuhan: 'gelas', cerita: 'Birds can fly. Fish can swim...', aksi: 'drink some water', pecah: ['drink', 'some water'], aksiSalah: ['go out'], bentukSalah: 'drinking',
        reaksi: { 'go out': 'Go out? Are you thirsty, Soki?' }, jawaban: { teks: 'Sure. Go ahead.' }, akibat: 'minum' }
    },
    {
      id: 'l1a4', judul: 'Bolanya di Luar', latar: 'kelas', kebutuhan: 'bola', angkat: true, gag: 'kabur',
      tokoh: { wulan: 370, soki: 690, bimo: 940 }, lawan: 'wulan', dewasa: true,
      cerita: 'Now, let\'s count the stars. One, two, three...', panggil: 'Yes, Soki?',
      aksi: 'go out', pecah: ['go out'], aksiSalah: ['come in'], bentukSalah: 'going out',
      reaksi: { 'come in': 'Come in? You are already inside, Soki.' },
      jawaban: { teks: 'Not now, please. It\'s time to study.' }, tindakan: 'pilih',
      lanjut: 'Now you may go out.', akibat: 'keluar', kancing: 10,
      varian: { gag: null, cerita: 'Red, yellow, and blue are colors...', jawaban: { teks: 'Wait a minute, please.' }, lanjut: 'Okay, you may go out now.' }
    },
    {
      id: 'l1a5', judul: 'Kembali ke Kelas', latar: 'lorong', ketuk: true,
      tokoh: { soki: 590 }, lawan: 'wulan', dewasa: true, panggil: 'Yes?',
      aksi: 'come in', pecah: ['come in'], aksiSalah: ['go out'], bentukSalah: 'coming in',
      reaksi: { 'go out': 'Go out? But you are outside!' },
      jawaban: { teks: 'Yes, come in.', dorong: 'Come in, Soki!' }, tindakan: 'pilih', akibat: 'masuk', kancing: 10,
      varian: { panggil: 'Who is it?', jawaban: { teks: 'Yes, come in, please!', dorong: 'Come in, Soki!' } }
    },
    {
      id: 'l1a6', judul: 'Punya Pertanyaan', latar: 'kelas', kebutuhan: 'tanya', angkat: true,
      tokoh: { wulan: 370, soki: 690, bimo: 940 }, lawan: 'wulan', dewasa: true,
      cerita: 'Animals are our friends. Cats, birds, fish...', panggil: 'Yes, Soki?',
      aksi: 'ask a question', pecah: ['ask', 'a question'], aksiSalah: ['go out'], bentukSalah: 'asking',
      reaksi: { 'go out': 'Go out? Not now, Soki. Do you have a question?' },
      jawaban: { teks: 'Of course!', dorong: 'Go ahead, Soki!' }, tindakan: 'pilih', akibat: 'tanya',
      tanya: ['What is "kucing" in English?', 'It\'s a cat!'],
      penutup: 'Thank you, Ms. Wulan!', balasan: 'You\'re welcome, Soki!', kancing: 15,
      varian: { cerita: 'Look at the sky. It is blue...', tanya: ['What is "burung" in English?', 'It\'s a bird!'] }
    }
  ], kartuSopan: [0, 1, 2] },

  /* L2 Pinjam, Ya? (Ruang Prakarya): borrow + your, pemilik yang tidak sedang memakai, mengembalikan, Can I dengan teman, jebakan lend */
  { id: 'L2', kancing: 80, adegan: [
    {
      id: 'l2a1', judul: 'Krayon Nia', latar: 'prakarya', kebutuhan: 'krayon', gag: 'caplok',
      tokoh: { nia: 380, soki: 680 }, pegang: { nia: 'krayon' },
      properti: [{ jenis: 'meja', x: 250, w: 260, isi: [{ nama: 'kotakPensil', dx: 70 }, { nama: 'krayon', dx: 180, warna: '#E66A9A' }] }],
      lawan: 'nia', dewasa: false, panggil: 'Yes, Soki?', modal: 'Can',
      aksi: 'borrow your crayon', pecah: ['borrow', 'your crayon'], aksiSalah: ['borrow your ruler'], bentukSalah: 'borrowing', lend: true,
      reaksi: { 'borrow your ruler': 'My ruler? I don\'t have a ruler.' },
      jawaban: { teks: 'Sure, here you are.', dorong: 'Take it, Soki!' }, tindakan: 'pilih', akibat: 'terima', benda: 'krayon',
      penutup: 'Thank you!', balasan: 'You\'re welcome!', kancing: 10,
      varian: { tokoh: { rara: 380, soki: 680 }, pegang: { rara: 'krayon' }, gag: null, lawan: 'rara', jawaban: { teks: 'Of course!', dorong: 'Take it, Soki!' } }
    },
    {
      id: 'l2a2', judul: 'Gunting Siapa?', latar: 'prakarya', kebutuhan: 'gunting',
      tokoh: { bimo: 330, soki: 620, nia: 930 }, pegang: { bimo: 'gunting' },
      properti: [{ jenis: 'meja', x: 820, w: 240, isi: [{ nama: 'gunting', dx: 70, warna: '#E66A9A' }, { nama: 'kotakPensil', dx: 170 }] }],
      pilih: { benar: 'nia', calon: ['bimo', 'nia'], arahan: { bimo: 'Sorry, I\'m using it.' } },
      lawan: 'nia', dewasa: false, panggil: 'Yes, Soki?', modal: 'Can',
      aksi: 'borrow your scissors', pecah: ['borrow', 'your scissors'], aksiSalah: ['borrow your crayon'], bentukSalah: 'borrowing', lend: true,
      reaksi: { 'borrow your crayon': 'My crayon? You have a crayon, Soki.' },
      jawaban: { teks: 'Sure. Here you are. Be careful!', dorong: 'Take it, Soki!' }, tindakan: 'pilih', akibat: 'terima', benda: 'gunting',
      penutup: 'Thank you!', balasan: 'You\'re welcome!', kancing: 10,
      varian: { tokoh: { nia: 330, soki: 620, rara: 930 }, pegang: { nia: 'gunting' }, pilih: { benar: 'rara', calon: ['nia', 'rara'], arahan: { nia: 'Sorry, I\'m using it.' } }, lawan: 'rara' }
    },
    {
      id: 'l2a3', judul: 'Lem Kelas', latar: 'prakarya', kebutuhan: 'lem',
      tokoh: { wulan: 330, soki: 640, bimo: 930 }, panggilSibuk: true,
      properti: [{ jenis: 'meja', x: 200, w: 260, isi: [{ nama: 'lem', dx: 200 }, { nama: 'kotakPensil', dx: 80 }] }],
      pilih: { benar: 'wulan', calon: ['bimo', 'wulan'], netral: ['bimo'], arahan: { bimo: 'Sorry, I don\'t have glue. Ask Ms. Wulan.' } },
      lawan: 'wulan', dewasa: true, panggil: 'Yes, Soki?',
      aksi: 'use the glue', aksiJuga: ['borrow the glue'], pecah: ['use', 'the glue'], aksiSalah: ['borrow your scissors'], bentukSalah: 'using',
      reaksi: { 'borrow your scissors': 'Scissors? I think you need glue.' },
      jawaban: { teks: 'Of course.', dorong: 'Here, take it.' }, tindakan: 'pilih', akibat: 'terima', benda: 'lem',
      penutup: 'Thank you!', balasan: 'You\'re welcome!', kancing: 12,
      varian: { pilih: { benar: 'wulan', calon: ['rara', 'wulan'], netral: ['rara'], arahan: { rara: 'Sorry, I don\'t have glue. Ask Ms. Wulan.' } }, tokoh: { wulan: 330, soki: 640, rara: 930 },
        aksi: 'borrow the glue', aksiJuga: ['use the glue'], pecah: ['borrow', 'the glue'], bentukSalah: 'borrowing' }
    },
    {
      id: 'l2a4', judul: 'Dua Penggaris', latar: 'prakarya', kebutuhan: 'penggaris',
      tokoh: { soki: 560, rara: 860 }, pegang: { rara: 'penggaris' },
      properti: [{ jenis: 'meja', x: 760, w: 240, isi: [{ nama: 'penggaris', dx: 120 }] }],
      lawan: 'rara', dewasa: false, panggil: 'Hi, Soki!', modal: 'Can',
      aksi: 'borrow your ruler', pecah: ['borrow', 'your ruler'], aksiSalah: ['borrow your scissors'], bentukSalah: 'borrowing', lend: true,
      reaksi: { 'borrow your scissors': 'My scissors? I don\'t have scissors.' },
      jawaban: { teks: 'Sure!', dorong: 'I have two. Take one!' }, tindakan: 'pilih', akibat: 'terima', benda: 'penggaris',
      penutup: 'Thank you!', balasan: 'You\'re welcome!', kancing: 10,
      varian: { tokoh: { soki: 560, bimo: 860 }, pegang: { bimo: 'penggaris' }, lawan: 'bimo', panggil: 'Yes, Soki?', jawaban: { teks: 'Of course!', dorong: 'Take it, Soki!' } }
    },
    {
      id: 'l2a5', judul: 'Kembalikan Gunting', latar: 'prakarya',
      tokoh: { soki: 560, nia: 860 }, pegang: { soki: 'gunting' }, butuhDi: 'nia', kebutuhan: 'gunting',
      kembalikan: { kepada: 'nia', benda: 'gunting', kartu: ['Here you are.', 'Thank you!'] },
      lawan: 'nia', balasan: 'You\'re welcome!', kancing: 12,
      varian: { tokoh: { soki: 560, rara: 860 }, pegang: { soki: 'penggaris' }, butuhDi: 'rara', kebutuhan: 'penggaris', kembalikan: { kepada: 'rara', benda: 'penggaris', kartu: ['Here you are.', 'Thank you!'] }, lawan: 'rara' }
    },
    {
      id: 'l2a6', judul: 'Penghapus', latar: 'prakarya', kebutuhan: 'penghapus',
      tokoh: { soki: 560, bimo: 860 }, pegang: { bimo: 'penghapus' },
      lawan: 'bimo', dewasa: false, panggil: 'Yes, Soki?', modal: 'Can',
      aksi: 'borrow your eraser', pecah: ['borrow', 'your eraser'], aksiSalah: ['borrow your ruler'], bentukSalah: 'borrowing', lend: true, pengecoh1: 'lend your eraser',
      reaksi: { 'borrow your ruler': 'My ruler? I don\'t have one.' },
      jawaban: { teks: 'Sure.', dorong: 'Take it, Soki!' }, tindakan: 'pilih', akibat: 'terima', benda: 'penghapus',
      penutup: 'Thank you!', balasan: 'You\'re welcome!', kancing: 12,
      varian: { tokoh: { soki: 560, nia: 860 }, pegang: { nia: 'krayon' }, kebutuhan: 'krayon', lawan: 'nia', aksi: 'borrow your crayon', pecah: ['borrow', 'your crayon'], pengecoh1: 'lend your crayon',
        aksiSalah: ['borrow your scissors'], reaksi: { 'borrow your scissors': 'My scissors? I don\'t have any.' }, benda: 'krayon' }
    },
    {
      id: 'l2a7', judul: 'Pensil Patah', latar: 'prakarya', kebutuhan: 'pensil',
      tokoh: { wulan: 330, soki: 640, bimo: 930 }, pegang: { bimo: 'pensil', soki: 'pensilPatah' },
      lawan: 'bimo', dewasa: false, panggil: 'Yes, Soki?', modal: 'Can',
      aksi: 'borrow your pencil', pecah: ['borrow', 'your pencil'], aksiSalah: ['borrow your scissors'], bentukSalah: 'borrowing', lend: true,
      reaksi: { 'borrow your scissors': 'My scissors? Your pencil is broken, right?' },
      jawaban: { teks: 'Sorry, I have only one.' }, tindakan: 'pilih', penutup: 'Okay. Thank you.', balasan: 'Sorry, Soki.',
      ronde: [{
        arahanRonde: 'rondeLain', lawan: 'wulan', dewasa: true, panggil: 'Yes, Soki?', modal: 'May',
        aksi: 'borrow a pencil', pecah: ['borrow', 'a pencil'], aksiSalah: ['borrow your crayon'], bentukSalah: 'borrowing', lend: true,
        reaksi: { 'borrow your crayon': 'A crayon? You need a pencil, right?' },
        jawaban: { teks: 'Sure, here you are.', dorong: 'Take it, Soki.' }, akibat: 'terima', benda: 'pensil', penutup: 'Thank you!', balasan: 'You\'re welcome!'
      }],
      kancing: 14
    }
  ], kartuSopan: [3, 4, 5] },

  /* L3 Kelas Gerah: aksi sesuai keadaan panggung (pemecah situasi Izin.situasi), pasangan open/close dan turn on/turn off */
  { id: 'L3', kancing: 80, adegan: [
    {
      id: 'l3a1', judul: 'Gerah!', latar: 'kelas', kebutuhan: 'panas',
      tokoh: { wulan: 360, soki: 680, bimo: 940 }, keadaan: { cuaca: 'cerah', panas: true, jendela: 'tutup', kipas: false, lampu: false },
      lawan: 'wulan', dewasa: true, panggil: 'Yes, Soki?',
      aksi: 'open the window', pecah: ['open', 'the window'], aksiSalah: ['close the window'], bentukSalah: 'opening',
      reaksi: { 'close the window': 'Close the window? But it\'s so hot!' },
      jawaban: { teks: 'Yes, you may.', dorong: 'Go ahead, Soki.' }, tindakan: 'pilih', akibat: 'keadaan', sesudah: { jendela: 'buka', panas: false }, kancing: 10,
      varian: { tokoh: { wulan: 360, soki: 680, rara: 940 }, jawaban: { teks: 'Of course.', dorong: 'Go ahead, Soki.' } }
    },
    {
      id: 'l3a2', judul: 'Hujan Masuk', latar: 'kelas', kebutuhan: 'hujan',
      tokoh: { wulan: 360, soki: 680, bimo: 940 }, keadaan: { cuaca: 'hujan', panas: false, jendela: 'buka', kipas: false, lampu: false },
      lawan: 'wulan', dewasa: true, panggil: 'Oh no! Yes, Soki?',
      aksi: 'close the window', pecah: ['close', 'the window'], aksiSalah: ['open the window'], bentukSalah: 'closing',
      reaksi: { 'open the window': 'Open the window? It is already open!' },
      jawaban: { teks: 'Of course. Thank you, Soki!', dorong: 'Quick, Soki!' }, tindakan: 'pilih', akibat: 'keadaan', sesudah: { jendela: 'tutup' }, kancing: 10,
      varian: { tokoh: { wulan: 360, soki: 680, nia: 940 }, jawaban: { teks: 'Yes, please.', dorong: 'Quick, Soki!' } }
    },
    {
      id: 'l3a3', judul: 'Masih Gerah', latar: 'kelas', kebutuhan: 'kipas',
      tokoh: { wulan: 360, soki: 680, bimo: 940 }, keadaan: { cuaca: 'hujan', panas: true, jendela: 'tutup', kipas: false, lampu: false },
      lawan: 'wulan', dewasa: true, panggil: 'Yes, Soki?',
      aksi: 'turn on the fan', pecah: ['turn on', 'the fan'], aksiSalah: ['open the window'], bentukSalah: 'turning on',
      reaksi: { 'open the window': 'Sorry, you can\'t. It\'s raining.' },
      jawaban: { teks: 'Sure.', dorong: 'Go ahead, Soki.' }, tindakan: 'pilih', akibat: 'keadaan', sesudah: { kipas: true, panas: false }, kancing: 12,
      varian: { keadaan: { cuaca: 'hujan', panas: true, jendela: 'tutup', kipas: false, lampu: true }, jawaban: { teks: 'Yes, you may.', dorong: 'Go ahead, Soki.' } }
    },
    {
      id: 'l3a4', judul: 'Kelas Gelap', latar: 'kelas', kebutuhan: 'gelap',
      tokoh: { wulan: 360, soki: 680, bimo: 940 }, keadaan: { cuaca: 'mendung', panas: false, jendela: 'tutup', kipas: true, lampu: false, gelap: true },
      lawan: 'wulan', dewasa: true, panggil: 'Yes, Soki?',
      aksi: 'turn on the light', pecah: ['turn on', 'the light'], aksiSalah: ['turn off the light'], bentukSalah: 'turning on',
      reaksi: { 'turn off the light': 'Turn off the light? But it\'s so dark!' },
      jawaban: { teks: 'Yes, please.', dorong: 'Go ahead, Soki.' }, tindakan: 'pilih', akibat: 'keadaan', sesudah: { lampu: true, gelap: false }, kancing: 10,
      varian: { keadaan: { cuaca: 'hujan', panas: false, jendela: 'tutup', kipas: false, lampu: false, gelap: true }, jawaban: { teks: 'Of course.', dorong: 'Go ahead, Soki.' } }
    },
    {
      id: 'l3a5', judul: 'Haus', latar: 'kelas', kebutuhan: 'gelas',
      tokoh: { wulan: 360, soki: 680, bimo: 940 }, keadaan: { cuaca: 'cerah', panas: false, jendela: 'buka', kipas: false, lampu: false, haus: true }, pegang: { soki: 'botol' },
      lawan: 'wulan', dewasa: true, panggil: 'Yes, Soki?',
      aksi: 'drink some water', aksiJuga: ['have some water'], pecah: ['drink', 'some water'], aksiSalah: ['wash my hands'], bentukSalah: 'drinking',
      reaksi: { 'wash my hands': 'Wash your hands? I think you are thirsty.' },
      jawaban: { teks: 'Sure. Go ahead.' }, tindakan: 'pilih', akibat: 'minum', sesudah: { haus: false }, kancing: 12,
      varian: { tokoh: { wulan: 360, soki: 680, tito: 940 }, aksi: 'have some water', aksiJuga: ['drink some water'], pecah: ['have', 'some water'], bentukSalah: 'having', jawaban: { teks: 'Yes, you may.' } }
    },
    {
      id: 'l3a6', judul: 'Tangan Bercat', latar: 'kelas', kebutuhan: 'cuci',
      tokoh: { wulan: 360, soki: 680, bimo: 940 }, keadaan: { cuaca: 'cerah', panas: false, jendela: 'buka', kipas: false, lampu: false, tanganKotor: true },
      lawan: 'wulan', dewasa: true, panggil: 'Yes, Soki?',
      aksi: 'wash my hands', pecah: ['wash', 'my hands'], aksiSalah: ['drink some water'], bentukSalah: 'washing',
      reaksi: { 'drink some water': 'Water? Look at your hands, Soki!' },
      jawaban: { teks: 'Yes, you may.', dorong: 'Go ahead, Soki.' }, tindakan: 'pilih', akibat: 'cuci', sesudah: { tanganKotor: false }, kancing: 12,
      varian: { tokoh: { wulan: 360, soki: 680, nia: 940 }, jawaban: { teks: 'Of course.', dorong: 'Go ahead, Soki.' } }
    },
    {
      id: 'l3a7', judul: 'Waktunya Pulang', latar: 'kelas', kebutuhan: 'lampu',
      tokoh: { wulan: 360, soki: 680 }, keadaan: { cuaca: 'cerah', panas: false, jendela: 'tutup', kipas: true, lampu: true, pulang: true },
      lawan: 'wulan', dewasa: true, panggil: 'Yes, Soki?',
      aksi: 'turn off the light', pecah: ['turn off', 'the light'], aksiSalah: ['turn on the light'], bentukSalah: 'turning off',
      reaksi: { 'turn on the light': 'Turn on the light? It is already on.' },
      jawaban: { teks: 'Good idea! Yes, you may.' }, tindakan: 'pilih', akibat: 'keadaan', sesudah: { lampu: false },
      ronde: [{
        arahanRonde: 'rondeLagi', kebutuhan: 'kipas', aksi: 'turn off the fan', pecah: ['turn off', 'the fan'], aksiSalah: ['turn on the fan'], bentukSalah: 'turning off',
        reaksi: { 'turn on the fan': 'The fan is already on, Soki.' }, jawaban: { teks: 'Good idea! Yes, you may.' }, sesudah: { kipas: false },
        penutup: 'Thank you!', balasan: 'See you tomorrow, Soki!'
      }],
      kancing: 14
    }
  ], kartuSopan: [6] },

  /* L4 Main Bersama (taman sekolah): ikut bermain, giliran, tunggu, tolakan, izin memotret */
  { id: 'L4', kancing: 80, adegan: [
    {
      id: 'l4a1', judul: 'Ikut Main', latar: 'taman', kebutuhan: 'main', gag: 'rebut',
      tokoh: { bimo: 320, nia: 520, soki: 820 }, pegang: { bimo: 'bola' },
      lawan: 'bimo', dewasa: false, panggil: 'Yes, Soki?', modal: 'Can',
      aksi: 'join you', aksiJuga: ['play with you'], pecah: ['join', 'you'], aksiSalah: ['fly your kite'], bentukSalah: 'joining',
      reaksi: { 'fly your kite': 'A kite? We are playing ball, Soki.' },
      jawaban: { teks: 'Sure! Come on!', dorong: 'Come and play!' }, tindakan: 'pilih', akibat: 'gabung', mini: { jenis: 'lempar', n: 3 }, kancing: 12,
      varian: { gag: null, tokoh: { rara: 320, tito: 520, soki: 820 }, pegang: { rara: 'bola' }, lawan: 'rara', aksi: 'play with you', aksiJuga: ['join you'], pecah: ['play', 'with you'], bentukSalah: 'playing',
        jawaban: { teks: 'Of course! Come on!', dorong: 'Come and play!' } }
    },
    {
      id: 'l4a2', judul: 'Antre Ayunan', latar: 'taman', kebutuhan: 'ayunan',
      tokoh: { tito: 330, rara: 600, soki: 900 }, properti: [{ jenis: 'ayunan', x: 600 }],
      lawan: 'rara', dewasa: false, panggil: 'Wheee! Yes, Soki?', modal: 'Can',
      aksi: 'have a turn', pecah: ['have', 'a turn'], aksiSalah: ['take a photo of you'], bentukSalah: 'having',
      reaksi: { 'take a photo of you': 'A photo? Not now, I\'m on the swing!' },
      jawaban: { teks: 'Wait for your turn, please.' }, tindakan: 'pilih', akibat: 'antre', antre: { depan: ['tito'], pemakai: 'rara' }, kancing: 14,
      varian: { jawaban: { teks: 'Wait a minute, please.' } }
    },
    {
      id: 'l4a3', judul: 'Layangan Sobek', latar: 'taman', kebutuhan: 'layang',
      tokoh: { udin: 420, soki: 780 }, pegang: { udin: 'layangSobek' },
      lawan: 'udin', dewasa: true, panggil: 'Hello, Soki.',
      aksi: 'fly your kite', pecah: ['fly', 'your kite'], aksiSalah: ['use your shovel'], bentukSalah: 'flying',
      reaksi: { 'use your shovel': 'A shovel? I only have a kite.' },
      jawaban: { teks: 'Sorry, you can\'t. It\'s broken.' }, tindakan: 'pilih', penutup: 'Okay. Thank you.', balasan: 'Maybe tomorrow, Soki.', kancing: 12,
      varian: { tokoh: { bimo: 420, soki: 780 }, pegang: { bimo: 'layangSobek' }, lawan: 'bimo', dewasa: false, panggil: 'Hi, Soki.', jawaban: { teks: 'Sorry, it\'s broken.' } }
    },
    {
      id: 'l4a4', judul: 'Bak Pasir', latar: 'taman', kebutuhan: 'sekop',
      tokoh: { nia: 440, soki: 820 }, pegang: { nia: 'sekop' }, properti: [{ jenis: 'pasir', x: 470, w: 300 }, { jenis: 'benda', nama: 'sekop', x: 690, y: 400, warna: '#E66A9A' }],
      lawan: 'nia', dewasa: false, panggil: 'Hi, Soki!', modal: 'Can',
      aksi: 'use your shovel', pecah: ['use', 'your shovel'], aksiSalah: ['fly your kite'], bentukSalah: 'using',
      reaksi: { 'fly your kite': 'My kite? I don\'t have a kite.' },
      jawaban: { teks: 'Sure! Let\'s build a castle.', dorong: 'Take it, Soki!' }, tindakan: 'pilih', akibat: 'terima', benda: 'sekop', mini: { jenis: 'pasir', n: 3 }, kancing: 14,
      varian: { tokoh: { tito: 440, soki: 820 }, pegang: { tito: 'sekop' }, lawan: 'tito', panggil: 'Hi, Soki!', jawaban: { teks: 'Of course!', dorong: 'Take it, Soki!' } }
    },
    {
      id: 'l4a5', judul: 'Tim Penuh', latar: 'taman', kebutuhan: 'main',
      tokoh: { bimo: 300, tito: 480, rara: 660, soki: 940 }, pegang: { bimo: 'bola' },
      lawan: 'bimo', dewasa: false, panggil: 'Yes, Soki?', modal: 'Can',
      aksi: 'play with you', aksiJuga: ['join you'], pecah: ['play', 'with you'], aksiSalah: ['have a turn'], bentukSalah: 'playing',
      reaksi: { 'have a turn': 'A turn? We are playing a team game.' },
      jawaban: { teks: 'Sorry, the team is full. Maybe next game!' }, tindakan: 'pilih', lanjut: 'Now you can play!', akibat: 'gabung', kancing: 14,
      varian: { jawaban: { teks: 'Maybe later.' }, lanjut: 'Okay, Soki. Now you can play!' }
    },
    {
      id: 'l4a6', judul: 'Kamera Flanel', latar: 'taman', kebutuhan: 'kamera',
      tokoh: { soki: 560, nia: 860 }, pegang: { soki: 'kamera' },
      lawan: 'nia', dewasa: false, panggil: 'Hi, Soki! Nice camera!', modal: 'Can',
      aksi: 'take a photo of you', pecah: ['take', 'a photo of you'], aksiSalah: ['use your shovel'], bentukSalah: 'taking',
      reaksi: { 'use your shovel': 'My shovel? It\'s in the sandbox.' },
      jawaban: { teks: 'Sure!', dorong: 'Take a photo, Soki!' }, tindakan: 'pilih', akibat: 'foto', penutup: 'Thank you!', balasan: 'You\'re welcome!', outro: 'antreComot', kancing: 14,
      varian: { tokoh: { soki: 560, rara: 860 }, lawan: 'rara', panggil: 'Hi, Soki!', jawaban: { teks: 'Of course!', dorong: 'Take a photo, Soki!' }, outro: null }
    }
  ], kartuSopan: [7, 8] },

  /* L5 Rumah Nia: kesopanan kepada orang dewasa (Excuse me), izin sebelum menyentuh hewan dan barang orang */
  { id: 'L5', kancing: 80, adegan: [
    {
      id: 'l5a1', judul: 'Rumah Nia', latar: 'teras', ketuk: true, pintu: true,
      tokoh: { soki: 590 }, lawan: 'dewi', dewasa: true, panggil: 'Yes? Oh, hello, Soki!', excuse: true,
      aksi: 'come in', pecah: ['come in'], aksiSalah: ['go home now'], bentukSalah: 'coming in',
      reaksi: { 'go home now': 'Go home? But you just arrived!' },
      jawaban: { teks: 'Yes, come in, please.', dorong: 'Come in, Soki!' }, tindakan: 'pilih', akibat: 'masuk', kancing: 10,
      varian: { panggil: 'Who is it? Oh, Soki!', jawaban: { teks: 'Of course! Come in.', dorong: 'Come in, Soki!' } }
    },
    {
      id: 'l5a2', judul: 'Oyen Makan', latar: 'rumah', kebutuhan: 'kucing',
      tokoh: { oyen: 380, soki: 640, nia: 920 }, properti: [{ jenis: 'mangkuk', x: 470, isi: true }],
      pilih: { benar: 'nia', calon: ['oyen', 'nia'], arahan: { oyen: 'Meow?' } },
      lawan: 'nia', dewasa: false, panggil: 'Yes, Soki?', modal: 'Can',
      aksi: 'pet your cat', pecah: ['pet', 'your cat'], aksiSalah: ['watch TV'], bentukSalah: 'petting',
      reaksi: { 'watch TV': 'TV? You want to pet Oyen, right?' },
      jawaban: { teks: 'Not now. He\'s eating.' }, tindakan: 'pilih', lanjut: 'Now you can pet him.', sesudahTunggu: 'kenyang', akibat: 'elus', kancing: 10,
      varian: { jawaban: { teks: 'Wait a minute, please.' }, lanjut: 'Okay. Now you can pet him.' }
    },
    {
      id: 'l5a3', judul: 'Oyen Berbaring', latar: 'rumah', kebutuhan: 'kucing',
      tokoh: { oyen: 380, soki: 640, nia: 920 }, properti: [{ jenis: 'mangkuk', x: 470 }],
      pilih: { benar: 'nia', calon: ['oyen', 'nia'], arahan: { oyen: 'Meow?' } },
      lawan: 'nia', dewasa: false, panggil: 'Yes, Soki?', modal: 'Can',
      aksi: 'pet your cat', pecah: ['pet', 'your cat'], aksiSalah: ['play with your blocks'], bentukSalah: 'petting',
      reaksi: { 'play with your blocks': 'My blocks? Later. Look, Oyen is here.' },
      jawaban: { teks: 'Sure! Oyen likes it.', dorong: 'Go ahead, Soki!' }, tindakan: 'pilih', akibat: 'elus', kancing: 12,
      varian: { jawaban: { teks: 'Of course!', dorong: 'Go ahead, Soki!' } }
    },
    {
      id: 'l5a4', judul: 'Segelas Air', latar: 'rumah', kebutuhan: 'gelas',
      tokoh: { soki: 560, dewi: 900 }, panggilSibuk: true,
      lawan: 'dewi', dewasa: true, panggil: 'Yes, Soki?',
      aksi: 'have some water', aksiJuga: ['drink some water'], pecah: ['have', 'some water'], aksiSalah: ['watch TV'], bentukSalah: 'having',
      reaksi: { 'watch TV': 'TV? Are you thirsty, Soki?' },
      jawaban: { teks: 'Of course. Here you are.', dorong: 'Here, take it.' }, tindakan: 'pilih', akibat: 'terima', benda: 'botol',
      penutup: 'Thank you!', balasan: 'You\'re welcome!', kancing: 12,
      varian: { aksi: 'drink some water', aksiJuga: ['have some water'], pecah: ['drink', 'some water'], bentukSalah: 'drinking', jawaban: { teks: 'Sure, here you are.', dorong: 'Here, take it.' } }
    },
    {
      id: 'l5a5', judul: 'Balok Nia', latar: 'rumah', kebutuhan: 'balok',
      tokoh: { soki: 560, nia: 860 }, properti: [{ jenis: 'benda', nama: 'balok', x: 700, y: 410 }],
      lawan: 'nia', dewasa: false, panggil: 'Hi, Soki!', modal: 'Can',
      aksi: 'play with your blocks', pecah: ['play with', 'your blocks'], aksiSalah: ['pet your cat'], bentukSalah: 'playing with',
      reaksi: { 'pet your cat': 'Oyen is sleeping now, Soki.' },
      jawaban: { teks: 'Sure!', dorong: 'Let\'s play, Soki!' }, tindakan: 'pilih', akibat: 'gabung', mini: { jenis: 'balok', n: 3 }, kancing: 12,
      varian: { jawaban: { teks: 'Of course! Let\'s play.', dorong: 'Let\'s play, Soki!' } }
    },
    {
      id: 'l5a6', judul: 'Nonton TV?', latar: 'rumah', kebutuhan: 'tv',
      tokoh: { soki: 500, nia: 700, dewi: 940 }, properti: [{ jenis: 'tv', x: 250 }],
      pilih: { benar: 'dewi', calon: ['nia', 'dewi'], arahan: { nia: 'Ask my mom, please.' } },
      lawan: 'dewi', dewasa: true, panggil: 'Yes, Soki?',
      aksi: 'watch TV', pecah: ['watch', 'TV'], aksiSalah: ['go home now'], bentukSalah: 'watching',
      reaksi: { 'go home now': 'Go home? It\'s still early, Soki.' },
      jawaban: { teks: 'Sorry, you can\'t. It\'s homework time.' }, tindakan: 'pilih', akibat: 'pr', penutup: 'Okay. Thank you.', balasan: 'Good kids!', kancing: 12,
      varian: { jawaban: { teks: 'No, you may not. It\'s homework time.' } }
    },
    {
      id: 'l5a7', judul: 'Waktunya Pulang', latar: 'rumah', kebutuhan: 'rumah',
      tokoh: { soki: 560, dewi: 860 }, lawan: 'dewi', dewasa: true, panggil: 'Yes, Soki?',
      aksi: 'go home now', pecah: ['go home', 'now'], aksiSalah: ['come in'], bentukSalah: 'going home',
      reaksi: { 'come in': 'Come in? You are already inside, Soki.' },
      jawaban: { teks: 'Of course. Be careful!', dorong: 'Yes, go ahead.' }, tindakan: 'pilih', akibat: 'keluar',
      penutup: 'Thank you, Mrs. Dewi. Goodbye!', balasan: 'Goodbye, Soki!', kancing: 12,
      varian: { jawaban: { teks: 'Yes, you may. Be careful!', dorong: 'Yes, go ahead.' } }
    }
  ], kartuSopan: [9, 10] },

  /* L6 Pentas Besar (aula): Soki Jadi Guru (6), Betulkan Naskah Comot (4), Adeganku (1), finale. Isi di config/naskah.js. */
  { id: 'L6', kancing: 120, besar: true, adegan: [
    { id: 'l6g1', judul: 'Soki Jadi Guru', jenis: 'guru', minta: 'toilet', kancing: 8 },
    { id: 'l6g2', judul: 'Soki Jadi Guru', jenis: 'guru', minta: 'keluar', kancing: 8 },
    { id: 'l6g3', judul: 'Soki Jadi Guru', jenis: 'guru', minta: 'jendelaHujan', kancing: 8 },
    { id: 'l6g4', judul: 'Soki Jadi Guru', jenis: 'guru', minta: 'pensil', kancing: 8 },
    { id: 'l6g5', judul: 'Soki Jadi Guru', jenis: 'guru', minta: 'kursi', kancing: 8 },
    { id: 'l6g6', judul: 'Soki Jadi Guru', jenis: 'guru', minta: 'krayonPatah', kancing: 8 },
    { id: 'l6b1', judul: 'Betulkan Naskah', jenis: 'betulkan', naskah: 'borrowing', kancing: 8 },
    { id: 'l6b2', judul: 'Betulkan Naskah', jenis: 'betulkan', naskah: 'lend', kancing: 8 },
    { id: 'l6b3', judul: 'Betulkan Naskah', jenis: 'betulkan', naskah: 'iMay', kancing: 8 },
    { id: 'l6b4', judul: 'Betulkan Naskah', jenis: 'betulkan', naskah: 'yesIMay', kancing: 8 },
    { id: 'l6c', judul: 'Adeganku', jenis: 'adeganku', kancing: 25 },
    { id: 'l6f', judul: 'Pentas Besar', jenis: 'finale', kancing: 15 }
  ], kartuSopan: [11] },

  /* L7 Panggung Bebas (TAMBAHAN, brief bagian 11): dibuka sesudah L6; tiga Adeganku bebas (semua tempat, kebutuhan, dan lawan bicara),
     tiap adegan disimpan sebagai data (Save.data.album) dan ikut di ekspor Catatan untuk Guru */
  { id: 'L7', kancing: 30, bebas: true, adegan: [
    { id: 'l7a1', judul: 'Panggung Bebas', jenis: 'adeganku', kancing: 10 },
    { id: 'l7a2', judul: 'Panggung Bebas', jenis: 'adeganku', kancing: 10 },
    { id: 'l7a3', judul: 'Panggung Bebas', jenis: 'adeganku', kancing: 10 }
  ] }
];

/* Ungkapan Buku Naskah (brief bagian 5a): [teks, arti] per kelompok */
window.UNGKAPAN = {
  minta: [['May I come in?', 'bolehkah aku masuk?'], ['May I sit here?', 'bolehkah aku duduk di sini?'], ['May I go to the toilet?', 'bolehkah aku ke toilet?'], ['May I go out?', 'bolehkah aku keluar?'],
    ['May I ask a question?', 'bolehkah aku bertanya?'], ['Can I borrow your eraser?', 'bolehkah aku pinjam penghapusmu?'], ['May I open the window?', 'bolehkah aku buka jendela?'],
    ['Can I join you?', 'bolehkah aku ikut main?'], ['Excuse me, Mrs. Dewi.', 'permisi, Bu Dewi'], ['Could I have some water, please?', 'bolehkah aku minta air? (lebih sopan)']],
  boleh: [['Yes, you may.', 'ya, boleh'], ['Sure!', 'tentu'], ['Of course!', 'tentu saja'], ['Go ahead.', 'silakan'], ['Sure, here you are.', 'tentu, ini dia'], ['Yes, come in, please!', 'ya, silakan masuk']],
  tunggu: [['Not now, please.', 'jangan sekarang'], ['Wait a minute, please.', 'tunggu sebentar'], ['Wait for your turn, please.', 'tunggu giliranmu'], ['Maybe later.', 'mungkin nanti']],
  tidak: [['Sorry, you can\'t.', 'maaf, tidak boleh'], ['Sorry, I\'m using it.', 'maaf, sedang kupakai'], ['It\'s raining.', 'sedang hujan'], ['It\'s broken.', 'rusak']],
  tutup: [['Thank you!', 'terima kasih'], ['Okay. Thank you.', 'baik, terima kasih'], ['Here you are. Thank you!', 'ini dia, terima kasih'], ['You\'re welcome!', 'sama-sama']]
};

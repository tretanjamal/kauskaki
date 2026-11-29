/* Bank jawaban (brief bagian 5c, 7): teks dan kelompok yang diharapkan (boleh | tunggu | tidak | arahan).
   Kelompok di sini adalah daftar emas untuk uji: Izin.tafsir(teks) harus menghasilkan kelompok yang sama (test/logic/izin.js). */
window.JAWABAN = [
  ['Yes, you may.', 'boleh'], ['Yes, you can.', 'boleh'], ['Sure.', 'boleh'], ['Sure!', 'boleh'], ['Sure, here you are.', 'boleh'],
  ['Sure. Here you are. Be careful!', 'boleh'], ['Of course.', 'boleh'], ['Of course!', 'boleh'], ['Go ahead.', 'boleh'], ['Yes, come in, please!', 'boleh'],
  ['Yes, come in.', 'boleh'], ['Yes, please.', 'boleh'], ['Good idea! Yes, you may.', 'boleh'], ['Of course. Thank you, Soki!', 'boleh'],
  ['Sure. Go ahead.', 'boleh'], ['Sure! Come on!', 'boleh'], ['Sure! Let\'s build a castle.', 'boleh'], ['Sure! Oyen likes it.', 'boleh'],
  ['Of course. Here you are.', 'boleh'], ['Of course. Be careful!', 'boleh'], ['Yes, come in, please.', 'boleh'],
  ['Not now, please. It\'s time to study.', 'tunggu'], ['Not now, please.', 'tunggu'], ['Wait a minute, please.', 'tunggu'], ['Wait for your turn, please.', 'tunggu'],
  ['Maybe later.', 'tunggu'], ['Not now. He\'s eating.', 'tunggu'], ['Sorry, the team is full. Maybe next game!', 'tunggu'],
  ['Sorry, you can\'t. It\'s raining.', 'tidak'], ['Sorry, I\'m using it.', 'tidak'], ['Sorry, I have only one.', 'tidak'], ['Sorry, you can\'t. It\'s broken.', 'tidak'],
  ['Sorry, you can\'t. It\'s homework time.', 'tidak'], ['No, you may not.', 'tidak'], ['Sorry, it\'s broken.', 'tidak'],
  ['It\'s not my ruler. Ask Bimo.', 'arahan'], ['Sorry, I don\'t have glue. Ask Ms. Wulan.', 'arahan'], ['Ask Ms. Wulan, please.', 'arahan'],
  ['It\'s Bimo\'s bag. Ask Bimo, please.', 'arahan'], ['It\'s not mine. Ask Nia.', 'arahan'], ['Meow?', 'arahan']
];

/* alasan pendek untuk tolakan (dipakai L6a Soki Jadi Guru dan Adeganku) */
window.ALASAN = ['It\'s raining.', 'It\'s broken.', 'I\'m using it.', 'It\'s time to study.', 'It\'s homework time.', 'The team is full.',
  'I have only one.', 'He\'s eating.', 'It\'s too late.', 'The class is starting.'];

/* arahan ke orang lain bila yang ditanya bukan orang yang tepat (brief 5d, 6b B) */
window.ARAHAN = {
  'guru': 'Ask Ms. Wulan, please.', 'bimo': 'It\'s not mine. Ask Bimo.', 'nia': 'It\'s not mine. Ask Nia.', 'rara': 'It\'s not mine. Ask Rara.',
  'pakUdin': 'It\'s not mine. Ask Pak Udin.', 'dewi': 'Ask my mom, please.', 'tasBimo': 'It\'s Bimo\'s bag. Ask Bimo, please.', 'oyen': 'Meow?',
  'lem': 'Sorry, I don\'t have glue. Ask Ms. Wulan.', 'penggaris': 'It\'s not my ruler. Ask Bimo.', 'main': 'Ask Bimo. It\'s his team.', 'kakAyu': 'Ask Kak Ayu, please.'
};

/* reaksi lawan bicara pada kalimat perintah (brief 6b C) */
window.REAKSI_PERINTAH = 'Hmm... Ask nicely, please.';

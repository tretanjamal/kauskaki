# Kredit: Teater Kaus Kaki: Ask First, Please! (ID 478)

Pengembang: Jamaluddin (UPTD SMPN 2 Robatal) dan Sari Rakhmawati (SDN Pasarenan 2 Kecamatan Kedungdung). Dibuat untuk Ruang Murid.

## Huruf (dibundel di assets/fonts)
- **DynaPuff** oleh The DynaPuff Project Authors, SIL Open Font License 1.1 (`assets/fonts/OFL-DynaPuff.txt`).
- **Andika** oleh SIL International, SIL Open Font License 1.1 (`assets/fonts/OFL-Andika.txt`).

## Gambar
- Boneka kaus kaki (Soki, Comot, dan tokoh lain), Kak Ayu, panggung kardus, tirai, Lampu Izin, Papan Flanel, kartu, penonton, ikon, dan tombol digambar dengan kode SVG oleh pengembang (`js/engine/seni.js`).
- Latar panggung lukisan (kelas, lorong, ruang prakarya, taman, teras dan rumah Nia; `assets/img/latar-*.webp`) dibuat kreator dengan ChatGPT (prompt di `docs/ASET-PROMPT.md` bagian A), dipotong tanpa tirai dan bunting oleh `tools/proses-latar.py`. Benda interaktif di atasnya (pintu, jendela, kipas, lampu, TV, meja) digambar kode.
- Tangan penunjuk dan ikon Instagram dari kreator. Foto pengembang dari pengembang sendiri.

## Video
- Video pembuka "Tirai Dibuka" (`assets/video/pembuka.mp4`, 8 detik) dibuat kreator dengan Google Flow (prompt di `docs/ASET-PROMPT.md` bagian E), diperkecil menjadi 1280x720 dengan suara mono 64 kbps. Narasi Kak Ayu di atas video memakai TTS perangkat.

## Musik dan suara
- Musik latar (Judul, Panggung, Pentas, Rumah, Taman) dan jingle Tirai dan Final dibuat kreator dengan Suno (prompt di `docs/ASET-PROMPT.md`), diolah menjadi putaran mono 80 kbps oleh `tools/proses-aset.py`.
- Efek suara dibuat dengan sintesis WebAudio di peramban. Bila berkas musik tidak termuat, musik sintesis dipakai sebagai cadangan.
- Suara tokoh dan arahan memakai suara perangkat (speechSynthesis/TTS), bila tersedia. Tidak ada rekaman suara orang.
- Mikrofon Boneka (opsional, bawaan mati) hanya mengukur keras-pelan suara untuk menggerakkan mulut boneka. Tidak ada rekaman, simpanan, atau pengiriman suara.

## Kecerdasan artifisial
Pengembang memakai kecerdasan artifisial (KA) sebagai alat bantu menulis kode dan teks (Claude, Anthropic) serta membuat gambar latar panggung (ChatGPT), musik (Suno), dan video pembuka (Google Flow). Suara tokoh memakai TTS perangkat. Semua isi ditinjau guru.

## Rujukan
- Badan Standar, Kurikulum, dan Asesmen Pendidikan. (2025). *Keputusan Kepala BSKAP Nomor 046/H/KR/2025 tentang Capaian Pembelajaran*. Kemendikdasmen.
- Emilia, E., Wijayanti, M.A., dkk. (2025). *Panduan Mata Pelajaran Bahasa Inggris Fase B-F dan Fase F Tingkat Lanjut*. BSKAP, Kemendikdasmen.
- Purwarianti, A., dkk. (2025). *Panduan Pemanfaatan Kecerdasan Artifisial untuk Guru PAUD, Pendidikan Dasar, dan Pendidikan Menengah*. Jakarta: Pusat Kurikulum dan Pembelajaran & Pusat Standar dan Kebijakan Pendidikan.

# 🌴 Rimba Bertahan: Dokumentasi Fitur

> **Terdampar · Bertahan · Ungkap rahasia pulau**

Game survival 2D bergaya pixel, berbahasa Indonesia, dimainkan di browser. Pemain terdampar di Pulau Rimba, bertahan dari zombie dan hewan liar, membangun markas dan desa, lalu mengungkap asal wabah **Lumut Merah**.

**File game:** `index.html` (struktur halaman), `style.css` (tampilan), `script.js` (logika game).

> ⚠️ Bagian **Cerita** berisi spoiler.

---

## 1. Fitur Utama

- Memberi nama karakter, narasi pembuka, dialog, dan adegan sinematik
- Mengumpulkan bahan, crafting, dan membangun markas
- Siklus siang-malam, musim, dan berbagai bioma
- Bertarung melawan zombie, hewan liar, dan boss
- Menara pertahanan yang bisa di-upgrade dan berevolusi
- Berkebun, memancing, memasak, memasang perangkap, dan berdagang
- Menyelamatkan penyintas dan mengembangkan desa
- Eksplorasi gua, bunker, reruntuhan, dan kamp
- Naik rakit ke pulau kedua
- Skill, prestasi, blueprint, reputasi, dan misi
- Simpan otomatis, ekspor, dan impor progres
- Musik dan efek suara yang dibuat langsung dari kode

## 2. Kontrol

| Tombol | Fungsi |
|---|---|
| WASD / Panah | Bergerak |
| Shift | Lari (boros energi) |
| Spasi / Klik | Menyerang, memanen, memancing |
| E | Interaksi: bicara, pintu, sumur, tidur, memasak, menara, rakit |
| R | Makan |
| 1–6 | Slot cepat (1–3 alat dan senjata, 4–6 barang apa saja) |
| Tab / I | Tas |
| B | Bangun |
| X | Bongkar bangunan |
| M | Menu |
| H | Panduan |
| K | Skill |
| T | Prestasi |
| N | Blueprint |
| P | Reputasi |
| U | Desa |
| F | Simpan & muat |
| L | Jurnal penjelajah |
| Q | Peta besar (bisa diperbesar dan digeser) |
| G | Penunjuk arah misi |
| J | Tampilkan / sembunyikan pelacak misi |
| Z | Tampilan HUD ringkas |
| O | Pengaturan suara |
| V | Bisukan suara |
| Esc | Tutup panel / jeda |

Crafting hanya bisa dilakukan di **Workbench**: hadap meja lalu tekan **E**.

## 3. Bertahan Hidup

Karakter punya **Nyawa**, **Energi**, **Kenyang**, dan **Minum**, ditambah level dan pengalaman (XP).

- Makan untuk mengisi rasa kenyang. Daging, ikan, kentang, dan gandum perlu diolah dulu (daging mentah bisa dimakan tetapi mengurangi nyawa).
- Minum di **sumur**.
- Tidur di kasur untuk melewati malam.
- **Siang-malam:** satu hari berlangsung sekitar 10 menit. Malam dimulai pukul 18.00 sampai 06.00, dan zombie menyerang.
- **Efek status:** racun, kedinginan, melambat, haus, dan lelah.
- **Kalau mati:** separuh barang (selain senjata dan alat utama) jatuh di lokasi kematian, lalu kamu bangun lagi di rumah.

## 4. Dunia

### Bioma
| Bioma | Lokasi / ciri |
|---|---|
| 🌲 Hutan | Wilayah markas, relatif aman |
| ❄️ Hutan Salju | Utara. Dingin, butuh api atau Mantel Serigala |
| 🏜️ Gurun Pasir | Timur. Cepat haus, ada Getah Kaktus |
| 🐊 Rawa Beracun | Barat. Zombie Racun dan buaya |
| 🌑 Hutan Gelap | Selatan. Zombie langka, bahkan siang hari |
| 🍂 Hutan Musim Gugur | Pulau Seberang. Sumber Daun Emas |
| 🌸 Padang Musim Semi | Pulau Seberang. Memulihkan tubuh, sumber Kelopak Semi |
| 🍄 Rawa Jamur Cahaya | Pulau Seberang. Tenaga cepat terkuras, sumber Spora Cahaya |
| 🔴 Padang Lumut Merah | Sumber wabah, ada Inti Merah |
| 🏭 Zona Stasiun | Stasiun Wanara |

### Musim
Musim berganti tiap 2 hari: **Semi, Panas, Gugur, Dingin**. Perilaku hewan ikut berubah.

### Rintangan alam
- **Sungai:** harus dijembatani (menu Bangun › Jembatan Kayu).
- **Semak berduri:** tebas dengan kapak atau pedang.
- **Batang tumbang:** potong dengan kapak, menghasilkan kayu.
- **Lumpur rawa:** memperlambat pemain dan zombie.

## 5. Musuh

### Zombie
- **Dasar:** zombie biasa, zombie pelari, dan **Brute** (raksasa).
- **Bioma:** Zombie Beku, Zombie Racun, Mumi Gurun, Bayangan, Penjagal Kelam.
- **Pulau Seberang:** Zombie Gugur, Zombie Kelopak, Zombie Jamur, Zombie Lumut, Penjaga Wanara.
- **Boss:** 🔴 **Inang Lumut** (1300 HP). Api membuatnya lemah, jadi gunakan Pedang Bara atau menara api.

### Hewan liar
| Hewan | Perilaku | Hasil buruan |
|---|---|---|
| 🐺 Serigala | Berburu berkelompok dan mengepung | Daging, kulit, taring |
| 🐻 Beruang | Lambat tapi kuat, menyeruduk | Daging, kulit, taring & cakar |
| 🐊 Buaya Rawa | Mengintai di air lalu menerkam | Daging, kulit, taring |
| 🦂 Kalajengking | Muncul dari pasir, beracun | Sengat |
| 🐗 Babi Hutan | Menyeruduk lalu kelelahan | Daging, kulit, kadang taring |

## 6. Bahan, Senjata, dan Pakaian

**Bahan dasar:** kayu, batu, besi, serat, daging, buah beri.
**Bahan khusus:** Kristal Es, Getah Kaktus, Lendir Racun, Lumut Rawa, Kayu Gelap, Inti Bayangan, Spora Cahaya, Kelopak Semi, Daun Emas, Inti Merah, Kristal Gua, Chip Elektronik, Relik Kuno, Lensa Teropong, kulit, taring, sengat.

### Alat dan senjata
| Item | Bahan |
|---|---|
| Kapak Kayu | 5 kayu, 2 batu |
| Pedang Batu | 8 batu, 3 kayu |
| Pedang Besi | 10 besi, 5 kayu |
| Pedang Besi II | 15 besi, 5 batu |
| Kapak Besi | 12 besi, 6 kayu, 4 batu |
| Pedang Baja | 25 besi, 10 batu |
| Pedang Bayangan | 6 Kayu Gelap, 3 Inti Bayangan, 10 besi |
| Pedang Bara | 20 besi, 10 batu, 6 Inti Merah |
| Pancing | 4 kayu, 3 serat |
| Ember | 3 kayu, 1 besi |
| Kompas Penjelajah | 2 Kristal Gua, 1 chip, 1 lensa, 4 besi |
| Rakit | 60 kayu, 40 serat, 12 besi (butuh Benteng) |

Kapak dan pedang punya **daya tahan**. Kalau habis, senjata hilang dan harus dibuat lagi. Upgrade mengisi ulang daya tahannya.

### Obat
- **Perban** (4 serat, 2 beri): memulihkan nyawa.
- **Penawar Racun** (2 Lumut Rawa, 2 serat).
- **Penawar Lumut** (4 spora, 4 kelopak, 4 daun emas, 4 serat): pulih penuh.

### Pakaian (slot Jubah di Tas)
| Pakaian | Efek | Bahan |
|---|---|---|
| Mantel Serigala | Kebal dingin | 28 kulit, 40 serat, 12 kayu, 4 Kristal Es |
| Zirah Kulit | Kerusakan -22% | 60 kulit, 45 serat, 65 kayu, 10 besi |
| Zirah Taring | Kerusakan -40% (butuh Zirah Kulit) | 75 kulit, 50 serat, 80 kayu, 14 taring, 4 Kristal Gua, 4 sengat, 20 besi |
| Jubah Rimba | Hewan buas tidak menyerang kecuali diganggu | 60 serat, 40 kayu, 6 lumut, 4 daun emas, 6 spora, 6 kelopak, 12 Kayu Gelap, 4 Inti Bayangan |

## 7. Membangun

Bangunan: lantai, dinding kayu, dinding batu, dinding besi, pintu, pagar, pagar runcing, peti, api unggun, tungku masak, kasur, workbench, obor, sumur, jembatan, pondok warga, petak kebun, perangkap hewan, sprinkler, jebakan duri, jebakan beruang, dan menara.

- **Upgrade rumah:** Rumah Kayu → **Rumah Batu** (70 batu) → **Benteng** (110 batu, 60 besi).
- Pagar menyambung otomatis.
- Bangunan bisa rusak oleh serangan dan bisa dibongkar.

## 8. Menara Pertahanan

Hadap menara lalu tekan **E** untuk upgrade. Semua statistik harus **Lv 10** sebelum naik jenis, lalu statistik mulai dari 0 lagi.

| Menara | Urutan evolusi | Syarat |
|---|---|---|
| Menara Jaga | Archer → Crossbow → Fire → Cannon | Tersedia sejak awal |
| Menara Balista | Berat → Penembus → Kembar → Naga | 3 misi cerita |
| Flame Turret | Inferno → Naga Api Biru | Blueprint Balista + 5 Getah Kaktus |
| Tesla Tower | Menyambar berantai sampai 4 musuh | Blueprint Balista + Chip Elektronik + Rumah Batu |

## 9. Kebun, Memancing, Memasak, dan Pasar

- **Tanaman:** wortel (cepat), kentang (hasil banyak), gandum (untuk roti), jagung (lama, mahal). Disiram dengan ember atau sprinkler.
- **Memancing:** ikan Umum, Langka, Epik, dan Legendaris. Jenisnya beda antara laut dan danau.
- **Memasak:** daging masak, ikan bakar, hidangan ikan istimewa, sup wortel, kentang bakar, jagung bakar, roti gandum.
- **Perangkap:** beri umpan, tunggu hewan lewat, ambil dagingnya.
- **Pasar:** jual hasil kepada **Bu Sari** atau **Dimas**, beli bibit dan bahan dengan koin. Reputasi tinggi memberi harga lebih baik.

## 10. Karakter dan Desa

### Tokoh utama
- **Pak Tarno:** penolong pertama.
- **Bu Sari:** misi, cerita, dan perdagangan.
- **Dimas:** misi, cerita, dan perdagangan.
- **Laras** dan **Dr. Wira:** tokoh di Pulau Seberang.

### Penyintas yang bisa diselamatkan
| Nama | Syarat menolong | Tugas awal |
|---|---|---|
| Budi | Punya kapak | Penebang |
| Wulan | 1 masakan atau 4 beri | Juru Masak |
| Ayu | 1 Perban | Petani |
| Bima | 2 Getah Kaktus | Penjaga |
| Joko | 10 kayu | Nelayan |
| Lestari | 1 Penawar Racun | Juru Masak |
| Rahmat | Kalahkan zombie penjaga | Penjaga |
| Siti | Kalahkan zombie penjaga | Petani |

Tugas warga bisa diubah (tombol **U**): Bebas, Penebang, Juru Masak, Penjaga, Petani, Nelayan. Desa berkembang dari **Markas → Pondok → Dusun → Desa → Pemukiman**.

## 11. Eksplorasi

Ada **12 lokasi tersembunyi** berisi harta, catatan cerita, dan bahaya.

| Jenis | Bahaya | Barang langka |
|---|---|---|
| Gua | Gelap dan hewan buas | Kristal Gua |
| Bunker | Udara beracun dan alarm zombie | Chip Elektronik |
| Reruntuhan | Lantai rapuh | Relik Kuno |
| Kamp | Jerat tersembunyi | Lensa Teropong |

- **Pulau Rimba:** Gua Beruang Sunyi, Gua Es Berbisik, Bunker Argantara 7, Reruntuhan Kuil Penjaga, Reruntuhan Menara Radio Tua, Kamp Pemburu Hendra, Kamp Survei Kirana, Kamp Karavan Gurun.
- **Pulau Seberang:** Gua Kristal Wanara, Bunker Karantina B-2, Reruntuhan Dermaga Lama, Kamp Penyintas Pulau.

## 12. Progres

- **Skill** (maks. Lv 10, memakai poin skill dan koin): Kekuatan, Kelincahan, Ketahanan, Pengumpul.
- **Prestasi:** menebang, bertarung, membangun, berburu, menjelajah, dan lainnya, dengan hadiah.
- **Blueprint:** membuka resep baru lewat level, cerita, reputasi, atau pencapaian.
- **Reputasi:** Asing → Kenalan → Teman → Sahabat.
- **Misi:** latihan awal, misi tutorial fitur, misi harian, dan misi cerita.

## 13. Cerita (Spoiler)

Kapal riset **Kirana** berlayar untuk mencari tahu mengapa Pulau Rimba berhenti memberi kabar, lalu karam. Hujan merah selama tiga hari membuat warga yang meminumnya sakit dan menyerang. Penyebabnya adalah jamur purba yang bangkit akibat pengeboran perusahaan **Argantara** di **Stasiun Wanara**.

Total ada **4 bab dengan 34 misi cerita**:

1. **Hujan Merah:** Hujan Merah, Darah Berlumut, Peti dari Kirana, Sang Brute, Benteng Terakhir, Penawar.
2. **Seberang Lautan:** Mata di Utara, Perbekalan Jauh, Peta Laut, Rakit Penyeberangan, Malam Sebelum Berlayar, Menyeberang, Bangkai Kapal, Kemah Pantai Barat.
3. **Gerbang Wanara:** Kartu Akses, Masuk Stasiun, Dr. Wira, Jejak Argantara, Tiga Musim, Jaga Laboratorium, Racik Penawar, Uji Penawar.
4. **Lubang Bor:** Inti Merah, Tempa Pedang Bara, Pasukan Terakhir, Menuju Lubang Bor, Pengepungan Lubang Bor, Inang Lumut, Abu Merah, Segel Lubang Bor, Rekaman Bor, Malam Pemulihan, Hujan Terakhir, Pulang ke Pulau Rimba.

Setelah tamat, kedua pulau masih bisa dijelajahi.

## 14. Simpan dan Muat

- Otomatis tersimpan tiap 30 detik di browser.
- Bisa simpan manual, muat, hapus, **ekspor ke file**, dan **impor dari file**.
- Ekspor secara berkala, karena simpanan browser bisa hilang kalau data situs dibersihkan.

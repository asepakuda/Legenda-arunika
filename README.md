# Langkah Senja

RPG pertarungan 3D bergaya anime di lima dunia tanpa batas. Kamu mencabut pedang legenda di Kuil Pedang, melawan monster yang levelnya selalu di atasmu, lalu memakai poin misi untuk membangkitkan kekuatan pedang itu.

Game ini berjalan langsung di browser HP dan komputer. Semua kode dan gambarnya ada di satu file, `index.html`, tanpa library tambahan dan tanpa proses build. Empat file kecil lainnya hanya dipakai supaya game bisa dipasang sebagai aplikasi.

## Memasang di GitHub Pages

1. Buat repository baru di [github.com](https://github.com). Pilih **Public**.
2. Tekan **Add file > Upload files**, unggah `index.html`, `manifest.json`, `sw.js`, `ikon-192.png`, dan `ikon-512.png`, lalu tekan **Commit changes**. `README.md` boleh ikut, boleh tidak.
3. Buka **Settings > Pages**.
4. Di bagian **Build and deployment**, pilih **Deploy from a branch**, branch **main**, folder **/ (root)**, lalu **Save**.
5. Tunggu beberapa menit. Game bisa dibuka di `https://NAMA-AKUN.github.io/NAMA-REPOSITORY/`.

Kalau versi lama sudah terpasang, cukup unggah file baru ke repository yang sama. File lama akan tertimpa. Nama file tidak boleh diubah, dan semuanya harus sejajar, tidak di dalam folder.

## Memasang sebagai aplikasi di HP

1. Buka alamat game di Chrome.
2. Tekan titik tiga di kanan atas, lalu pilih **Tambahkan ke layar utama** atau **Instal aplikasi**. Bisa juga lewat **Menu > Aplikasi** di dalam game.
3. Buka game dari ikonnya. Game tampil penuh tanpa bar Chrome, dan bisa dibuka tanpa internet setelah pernah dimuat sekali.

Untuk membuat file APK, buka [pwabuilder.com](https://www.pwabuilder.com), tempel alamat game, lalu pilih paket Android. Bar alamat bisa terlihat di atas APK selama alamat situsnya belum diverifikasi lewat `assetlinks.json`.

## Cara bermain

1. Ikuti panah ke Kuil Pedang, lalu tekan **Cabut pedang**.
2. Ikuti panah misi. Setelah satu misi selesai, misi berikutnya datang sendiri. Tombol tiga garis di dekat peta berisi **Misi**, **Toko**, dan **Menu**.
3. Selesaikan 5 misi di satu dunia. Portal ke dunia berikutnya muncul di dekatmu. Dekati portalnya, lalu tekan tombol kuning.
4. Buka **Toko** untuk membeli karakter, meningkatkan dan menempa senjata, memasang permata, serta membeli minyak, artefak, sayap, dan pakaian.

## Menggambar di layar

Tekan tombol **kuas**. Waktu melambat, lalu tarik satu jari di layar dan lepaskan. Bentuk yang kamu gambar langsung jadi serangan di tempat itu. Tombolnya muncul setelah kamu punya pedang.

| Bentuk | Serangan | Kerusakan | Gaya layar | Tinta |
|---|---|---|---|---|
| Garis | Belah Langit | rumah, menara, pohon, dan gunung terbelah tepat di garismu, lalu bagian atasnya meluncur jatuh | dua warna, layar ikut terbelah | 26 |
| Lingkaran | Matahari Jatuh | matahari membesar di langit lalu jatuh, meninggalkan kawah lava | garis manga hitam dan krem | 62 |
| Segitiga | Gunung Bangkit | puncak batu menembus tanah dan melempar rumah | cetakan bertitik | 46 |
| Kotak | Kubus Hampa | rumah dan pohon terangkat ke dalam kubus, lalu meledak | piksel biru dan merah muda | 50 |
| Zigzag | Badai Petir | petir menyambar mengikuti bentuk gambarmu | warna terbalik | 42 |
| Spiral | Pusaran Raya | tornado berjalan maju dan menerbangkan rumah | layar berputar | 50 |
| Bintang | Hujan Bintang | bintang jatuh satu per satu lalu yang terbesar di tengah | malam ungu berkelip | 54 |
| Huruf V | Zaman Es | kristal es tumbuh, membekukan monster, lalu pecah | layar membeku | 42 |

- Garis mendatar memotong mendatar, garis miring memotong miring, garis tegak membelah bangunan dan tanah.
- Jangkauannya sampai sejauh yang terlihat: rumah dan monster sampai sekitar 300 meter, gedung dan gunung di ujung pandangan sampai sekitar 900 meter. Makin jauh sasarannya, makin besar ledakannya, dan kamera mendekat sebentar supaya hasilnya terlihat.
- Saat menggambar, semua tombol hilang dan seluruh layar bisa dipakai. Contoh bentuk di pinggir atas juga hilang begitu jarimu menyentuh layar.
- Tinta penuh 100 dan terisi lagi sekitar 6 setiap detik. Sisanya terlihat di tombol kuas.
- Kalau ada monster di dalam gambar, serangannya mengarah ke monster itu. Kalau tidak ada, ke rumah atau tanah di bawah gambarmu.
- Raja ikut terluka. Di tingkat Galaxy, gambar tidak memecahkan zirah raja, hanya mempersingkatnya.
- Di luar angkasa, garis yang mengenai planet membuat planet itu hancur.
- Bangunan dan gunung kembali utuh setelah kamu pindah dunia atau membuka ulang game.

## Kota dan pegunungan

Kelima dunia punya perumahan dengan gaya masing-masing. Empat dunia selain Kota Baja juga punya pegunungan yang bisa didaki, setinggi sampai sekitar 150 meter. Kota Baja tetap berupa kota gedung tinggi, sekarang dengan blok perumahan di antaranya.

## Lima dunia

| Dunia | Suasana | Monster kecil dan sedang | Raja monster |
| --- | --- | --- | --- |
| 1. Hutan Senja | hutan, desa, kuil | Mata Satu, Arwah, Si Jangkung, Genderuwo, Iblis Akar | Raja Naga Purba dan enam raja lain |
| 2. Kota Baja | kota modern, gedung, jalan raya | Serigala Bayangan, Kalajengking Baja, Iblis Ekor Sabit, Naga Tulang, Naga Zirah, Naga Lahar, Naga Tiga Kepala, Penjaga Menara | Raja Api Biru, tingginya 50 kali kamu |
| 3. Gurun Kuno | bukit pasir, oase, piramida | Hantu Pasir, Kalajengking Pasir, Buas Duri, Cacing Gurun, Prajurit Sengat, Tudung Mata, Arwah Badai, Singa Sengat, Pejalan Tulang | Penelan Gurun, Surai Badai, dan Kaisar Pasir, masing-masing 100 kali tinggimu |
| 4. Lembah Beku | salju, danau beku, kristal es | Sulur Bermata, Rahang Retak, Capit Malam, Algojo Beku, Sabit Jurang, Naga Rawa | Cakar Guntur, Gajah Benteng, Bayang Merah, Raja Naga Safir, Naga Petir Putih, dan Naga Kristal, masing-masing 100 kali tinggimu |
| 5. Kawah Api | tanah hitam, sungai lava | Ksatria Bara, Iblis Bara Emas, Singa Lahar, Golem Lelehan, Kera Magma | Rangka Membara, Titan Arang, Titan Rubi, Iblis Kawah, Raja Pedang Lahar, Raksasa Ungu, Penyihir Api, Titan Mahkota, dan Cakar Merah, masing-masing 100 kali tinggimu |

Hadiah misi 15% lebih besar di tiap dunia berikutnya. Dunia yang sudah terbuka bisa dikunjungi kapan saja: ketuk peta kecil, pilih dunianya, lalu tekan **Panggil portal**. Portal tetap juga berdiri di gerbang tiap dunia.

### Raja Api Biru

Raja Kota Baja lebih tinggi dari semua gedung. Serang kakinya. Lingkaran merah menunjukkan tempat yang akan diserang, jadi segera pindah. Saat tanah bergetar, lompat atau hindar sebelum gelombangnya sampai. Gedung yang terinjak akan runtuh. Ukurannya bisa diubah lewat `raksasa` di `CONFIG`.

### Tiga raja Gurun Kuno

Penelan Gurun, Surai Badai, dan Kaisar Pasir muncul bergantian tiap misi raja. Badan Penelan Gurun terkubur di pasir, jadi serang tepi badannya. Dua raja lainnya diserang di kakinya. Mereka juga memanggil puting beliung pasir yang mengejarmu beberapa detik. Lari ke samping untuk lolos. Ukurannya bisa diubah lewat `raksasaGurun` di `CONFIG`.

### Enam raja Lembah Beku

Raja muncul bergantian tiap misi raja. Panel **Misi** selalu menawarkan satu raja lain, jadi kamu bisa memilih lawan. Beberapa raja memanggil petir yang menyambar berderet, dan para naga menyemburkan napas es dari satu sisi ke sisi lain. Lingkaran merah menunjukkan tempat yang akan kena. Pohon dan batu yang terinjak ikut rebah. Ukurannya bisa diubah lewat `raksasaBeku` di `CONFIG`.

### Sembilan raja Kawah Api

Di dunia ini tanda serangan berwarna biru supaya terlihat di atas lava. Beberapa raja merekahkan tanah, lalu lahar menyembur dari retakannya. Raja Pedang Lahar menyatu dengan gunung batunya, jadi serang tepi gunung itu dan lompat saat pedangnya menyapu. Penyihir Api melayang. Serang ujung jubahnya yang hampir menyentuh tanah. Ukurannya bisa diubah lewat `raksasaApi` di `CONFIG`.

## Waktu mengikuti jam sungguhan

Suasana di game sama dengan jam di tempatmu: fajar, pagi, siang, sore, senja, dan malam. Saat pertama kali bermain, game bertanya **Kamu orang mana?** Jawab dengan nama pulau, provinsi, kota, atau suku, misalnya `Jawa`, `Sulawesi`, `Medan`, atau `orang Sunda`.

| Daerah | Waktu | Contoh |
| --- | --- | --- |
| Sumatra, Jawa, Madura, Kalimantan Barat, Kalimantan Tengah | WIB | 15.00 |
| Bali, Nusa Tenggara, Sulawesi, Kalimantan Selatan, Timur, dan Utara | WITA | 16.00 |
| Maluku dan Papua | WIT | 17.00 |

- Salah ketik sedikit masih dikenali.
- Kalau jawabannya Kalimantan, game bertanya lagi bagian mana, karena Kalimantan punya dua waktu.
- Nama yang tidak ada di daftar dijawab jujur, dan waktunya tidak diubah.
- Kalau tidak mau menyebutkan, tekan **Pakai WIB saja**.
- Jam matahari terbit dan terbenam juga menyesuaikan daerahnya. Di Aceh hari gelap lebih lambat daripada di Jakarta, walaupun sama-sama WIB.

Jawabannya bisa diganti lewat **Menu > Waktu**. Di sana ada juga pilihan **Berputar cepat** dan suasana yang tetap, misalnya selalu malam. Jam diambil dari jam HP, jadi pastikan jam HP benar.

## Pertempuran Terakhir

Penutup cerita. Terbuka setelah **5 misi selesai di setiap dunia** (jadi 25 misi). Tekan tombol **Misi**, lalu **Mulai** di kartu paling atas.

1. **Di bumi.** Ke-26 raja dari lima dunia bangkit bersamaan. Kedelapan pendekar, termasuk yang belum dibeli, dan para warga bertarung di sampingmu.
2. **Pindah ke luar angkasa.** Begitu 3 raja kalah, seorang raja memindahkan semua orang ke pecahan bulan yang melayang di luar angkasa. Raja yang tersisa ikut bertarung di sana. Gravitasinya rendah, jadi lompatanmu lebih tinggi.
3. **Planet hancur.** Setiap 3 raja yang kalah, dan setiap kali tombol petir dipakai, satu planet retak lalu meledak. Pecahannya jatuh ke medan pertempuran, jadi jauhi lingkaran jingga. Ada tujuh planet.
4. **Penutup.** Saat raja terakhir kalah, semua orang pulang ke bumi dan fajar terbit.

Teman yang terjatuh bisa dibantu berdiri: dekati, lalu tekan tombol yang muncul. Tombol **Mundur** ada di panel Misi. Hadiahnya 10.000 poin dan pedang **Fajar Abadi**. Pertempuran ini boleh diulang, hadiah berikutnya 4.000 poin.

## Mahkota Gerhana dan Skala Mutlak

Kekuatan semua pedang di toko sekarang menyatu di **Mahkota Gerhana** (Toko, tab Pedang, 4.000 poin), dan pedang ini bisa dipakai semua karakter: serangan +90%, tebasannya membakar, membekukan, dan memanggil petir. Tiap beberapa detik semua pedang lain jatuh dari langit ke musuh. Kalau Fajar Abadi sudah kamu punya, kekuatannya ikut menyatu.

Kalau yang memakainya **Kala**, terbuka **Skala Mutlak**: serangan +60%, semua jurus +40%, dan level atau zirah monster hampir tidak mengurangi lukanya. Kala memegang Mahkota Gerhana, sedangkan Sabit Gerhana melayang di punggungnya.

Pertarungan Kala merusak alam di sekitarnya: pohon tumbang dan terlempar, tanah berlubang, hangus, dan retakannya menyala. Kerusakannya hilang saat kamu pindah dunia atau membuka ulang game.

## Tingkat kesulitan

Bawaannya **Very Hard Ekstrem Galaxy**. Bisa diganti di Menu, bagian **Tingkat kesulitan**.

| | Biasa | Very Hard Ekstrem Galaxy |
|---|---|---|
| Nyawa monster kecil dan sedang | normal | dua kali lipat, dan naik mengikuti seranganmu |
| Nyawa raja | normal | tiga sampai sebelas kali lipat, tergantung kekuatanmu |
| Luka yang kamu terima | normal | hampir dua kali lipat |
| Serangan monster | dua monster bergantian | empat monster sekaligus, lebih cepat |
| Zirah raja | muncul dua kali | muncul empat kali |
| Tambahan | tidak ada | raja menjatuhkan hujan meteor dan membuka lubang hitam |
| Poin dari monster | normal | dua kali lipat |

## Melawan raja monster

Raja monster punya nyawa yang sangat banyak, jadi pertarungannya panjang.

Sebelum raja muncul, dunia menggelap dulu selama 3 sampai 5 detik. Matahari berubah jadi gerhana, awan hitam bergulung, kabut menebal, dan mata merah menyala di kejauhan. Musik biasa berhenti, diganti dengung rendah, detak jantung, bisikan, dan guntur. Detak jantungnya makin cepat saat raja murka atau nyawamu hampir habis. Tiap dunia punya warna gelapnya sendiri. Setelah raja kalah, langit terang lagi sesuai jam di daerahmu. Kerasnya musik diatur lewat **Menu > Suara > Musik**.

1. **Semua serangan selalu sampai ke raja.** Kalau tebasan atau jurusmu tidak mengenai tubuhnya, sayatan cahaya tetap terbang ke raja dan mengurangi nyawanya. Lukanya sekitar setengah dari serangan yang kena langsung, jadi mendekat tetap lebih baik. Sisa nyawa raja ditulis dalam persen di bawah barnya.
2. **Tombol petir** adalah serangan terdahsyat semua karakter. Kilat menyambar raja berkali-kali, lalu senjata raksasa jatuh dari langit. Di tingkat Biasa raja kehilangan sekitar 20% nyawanya atau lebih, di tingkat Galaxy sekitar setengahnya, zirahnya hancur, lalu ia roboh beberapa detik. Selama badai petir kamu tidak bisa dilukai. Tombolnya terbuka di senjata level 15 dan bisa dipakai saat bar tenaga penuh. Bar itu terisi setiap kali seranganmu mengenai musuh.
3. **Jurus 3** memanggil senjata raksasa dari langit. Raja kehilangan sekitar 5% nyawanya dan limbung sebentar.
4. **Zirah raja** muncul dua kali di tingkat Biasa (saat nyawanya sekitar 72% dan 36%) dan empat kali di tingkat Galaxy. Selama zirahnya aktif, lukanya tinggal setengah. Tombol petir dan jurus 3 langsung memecahkannya. Kalau dibiarkan, zirahnya pudar sendiri.
5. **Murka** terjadi di bawah 36%. Raja menyerang beruntun.
6. Kalau kamu terjatuh, raja memulihkan 4% nyawanya.

Kekuatannya bisa diubah di `CONFIG`: `nyawaRaja` (panjang pertarungan), `biasaRaja` (serangan biasa), `jurusRaja` (jurus), `sayatanRaja` (serangan yang tidak mengenai tubuh), dan `petirRaja` (tombol petir).

## Misi

Ada 17 jenis misi: membasmi monster, duel, melindungi desa, menyelamatkan warga, menghancurkan kristal, mengumpulkan benda, mengantar surat, mengalahkan raja, menghadang pasukan, bertahan di lingkaran, melawan jawara, menghancurkan sarang, menyalakan obor, mengejar pencuri, mencari harta, mengawal warga, dan berlomba lewat gerbang cahaya.

Tiap dunia juga punya **12 kisah** yang berurutan, jadi semuanya ada 60. Hadiahnya 35% lebih besar. Kisah muncul sendiri di antara misi biasa dan bisa diambil dari panel **Misi**. Menamatkan semua kisah di satu dunia memberi bonus 800 sampai 1.600 poin.

## Peta besar

Ketuk peta kecil di pojok kanan atas. Geser untuk melihat sekeliling, cubit atau tekan + dan − untuk memperbesar. Peta menunjukkan desa, tempat istimewa, misi, portal, dan posisimu. Nama dunia di atas peta bisa ditekan untuk melihat peta dunia lain.

## Monster

Level kamu naik ke level monster yang kamu kalahkan. Setelah itu monster lain ikut menguat.

| Monster | Levelnya di atas kamu |
| --- | --- |
| Kecil | sekitar 3 sampai 8% |
| Sedang | sekitar 18 sampai 40% |
| Raja monster | sekitar 80 sampai 110% |

Angka itu naik sedikit seiring level pedang. Kalau nyawamu hampir habis, aura kebangkitan muncul dan seranganmu menjadi dua kali lipat selama beberapa detik. Kalau tetap kalah, kamu bangun lagi di tempat yang sama tanpa kehilangan apa pun.

### Jurus pedang

| Level pedang | Terbuka |
| --- | --- |
| 1 | tiga tebasan beruntun |
| 3 | Gelombang Cahaya |
| 6 | Tarian Pusaran |
| 10 | Hujan Bintang |
| 15 | kekuatan dahsyat, dipakai saat tenaga penuh |

Pedang bisa terus ditingkatkan setelah level 15.

## Barang untuk senjata

Semua barang ini bekerja untuk senjata karakter mana pun.

| Tab di Toko | Isi |
| --- | --- |
| Tempa | tujuh tempaan bertingkat: Mata Senjata, Gagang Kokoh, Ujung Panjang, Keseimbangan, Inti Aura, Pemecah Raja, Sarung Pelindung |
| Tempa, bagian Roh senjata | Roh Lentera, Roh Pedang, Roh Perisai, Roh Naga Kecil. Satu roh menemanimu bertarung |
| Permata | 12 permata. Tiga lubang di senjata terbuka di level 3, 8, dan 15 |
| Ramuan | Batu Asah, Minyak Api, Minyak Beku, Minyak Petir, Minyak Suci, Gulungan Jurus, Jimat Pemecah, dan ramuan biasa |
| Pedang | empat wujud baru untuk Senja: Taring Beku, Guntur Senja, Lidah Kawah, Mahkota Gerhana |
| Artefak | empat artefak baru: Sarung Tangan Pendekar, Kalung Taring Raja, Jam Pasir Kuno, Cermin Pusaka |

Waktu minyak berhenti selama toko atau menu terbuka. Minyak yang masih aktif hilang kalau game ditutup.

## Karakter

Buka **Toko > Karakter**. Tekan **Lihat jurus** untuk mencoba tampilannya sebelum membeli. Karakter yang sudah dibeli bisa diganti kapan saja. Level senjata berlaku untuk semua karakter.

| Karakter | Tingkat | Harga | Senjata | Keunggulan |
| --- | --- | --- | --- | --- |
| Banyu, Penjaga Hutan | Lumayan | 2.500 | Kapak Rimba | serangan +18%, nyawa pulih 2x lebih cepat |
| Sekar, Penari Kelopak | Lumayan | 3.000 | Payung Baja | serangan +20%, lebih sering menghindar |
| Wira, Pandai Besi | Lumayan | 3.800 | Palu Gunung | serangan +26%, luka berkurang 28% |
| Kirana, Pemburu Bulan | Lumayan | 4.500 | Tombak Sabit Bulan | serangan +30%, lebih sering serangan telak |
| Rangga, Nakhoda Badai | Paling mahal | 7.000 | Trisula Samudra | serangan +55%, lari 12% lebih cepat |
| Lintang, Peramal Bintang | Paling mahal | 8.500 | Tongkat Rasi | serangan +65%, jurus siap 24% lebih cepat |
| Agni, Ksatria Kawah | Paling mahal | 11.000 | Pedang Kawah | serangan +85%, luka berkurang 20% |
| Kala, Penjaga Gerhana | Paling mahal | 13.000 | Sabit Gerhana | serangan +100%, serangan memulihkan nyawa |

Tiap karakter punya tiga jurus (level senjata 3, 6, dan 10) dan satu jurus puncak (level 15). Pakaian, rambut, dan wujud pedang di toko hanya untuk Senja, karakter awalmu, kecuali Mahkota Gerhana yang bisa dipakai semua karakter. Tebal aura bisa diatur di **Menu > Tebal aura**.

## Mengatur tombol

Supaya layar lega, tombol jurus meredup kalau tidak ada musuh. Tombol petir muncul saat tenaganya penuh, dan tombol ramuan muncul saat nyawamu di bawah 80%.

Buka **Menu > Tombol**. Geser **Ukuran** dan **Opacity** untuk mengubah semua tombol. Ketuk satu tombol untuk mengatur ukurannya sendiri, atau geser untuk memindahkannya. Letak untuk HP tegak dan mendatar disimpan terpisah. **Kembalikan awal** mengembalikan semuanya.

## Suara

Tiap jurus punya bunyi sendiri, dan karakter menyebut nama jurusnya. Tiap jenis monster juga punya suara sendiri. NPC mengobrol satu sama lain. Suaranya makin pelan saat kamu menjauh dan hilang di jarak sekitar 14 meter, dan teksnya tampil di bawah layar. Musik, pertarungan, karakter, dan obrolan bisa diatur terpisah di **Menu > Suara**.

Obrolan dan suara karakter memakai suara bahasa Indonesia bawaan HP. Kalau HP belum punya, NPC bergumam saja dan karakter diam. Langkah memasangnya ada di **Menu > Suara > Cara memasang suara Indonesia**. Tombol **Coba suara obrolan** di sana menunjukkan apakah suaranya sudah siap.

## Kontrol

| Aksi | HP | Keyboard dan mouse |
| --- | --- | --- |
| Bergerak (melayang) | geser jari di sisi kiri | W A S D |
| Melaju cepat | dorong stik sampai penuh | tahan Shift |
| Lihat sekeliling | geser jari di sisi kanan | geser mouse |
| Serang | tombol merah | klik kiri atau J |
| Hindar | tombol panah bergaris | klik kanan atau K |
| Lompat, melayang | tombol panah atas, dua kali lalu tahan | Spasi, dua kali lalu tahan |
| Jurus | tiga tombol di atas tombol serang | 1, 2, 3 |
| Kekuatan dahsyat | tombol petir | R |
| Ramuan | tombol botol | Q |
| Menggambar di layar | tombol kuas, lalu tarik jari | G, lalu tarik mouse |
| Ambil, serahkan, sapa | tombol kuning yang muncul | E |
| Misi, Toko, Menu | tombol tiga garis di dekat peta | M, B, Esc |
| Peta besar | ketuk peta kecil | P |

Hindar tepat sebelum serangan mengenai kamu memberi gerak lambat dan tambahan tenaga.

## Simpanan

Game menyimpan sendiri di browser pemain, tanpa database dan tanpa akun: setiap beberapa detik, setiap mengalahkan monster, setiap belanja, dan saat browser ditutup. Yang tersimpan adalah level, poin, pedang, tempaan, permata, kisah, barang, gaya karakter, letak tombol, dunia yang terbuka, dan posisi terakhir. Misi yang sedang berjalan dimulai ulang.

Simpanan hanya ada di browser dan alamat yang sama. Simpanan hilang kalau data browser dihapus, dan tidak bertahan di mode penyamaran. Untuk berjaga-jaga atau pindah HP, buka **Menu > Simpanan > Salin kode cadangan**, lalu di HP baru tempel kodenya dan tekan **Muat dari kode**.

## Layar penuh

Di Android, game masuk layar penuh saat tombol mulai ditekan. Kalau keluar, tekan ikon kotak di dekat tombol Menu. Di iPhone, tekan **Bagikan > Tambah ke Layar Utama**, lalu buka game dari ikonnya.

## Mengubah game

Buka `index.html` dengan editor teks, lalu cari `const CONFIG`:

```js
const CONFIG = {
  jalan: 2.4,            // kecepatan jalan (meter/detik)
  lari: 7.4,             // kecepatan lari
  lompat: 6.6,           // tenaga lompatan
  gravitasi: 15,
  jarakTempat: 240,      // jarak rata-rata antar desa, reruntuhan, altar (meter)
  jarakPandang: 5,       // berapa petak hutan yang dimuat ke tiap arah
  monsterLiar: 9,        // jumlah monster yang berkeliaran di sekitar pemain
  poinMisi: 130,         // dasar hadiah poin tiap misi
  raksasa: 50,           // raja Kota Baja: berapa kali tinggi pemain
  raksasaGurun: 100,     // tiga raja Gurun Kuno: berapa kali tinggi pemain
  raksasaBeku: 100,      // enam raja Lembah Beku: berapa kali tinggi pemain
  raksasaApi: 100,       // sembilan raja Kawah Api: berapa kali tinggi pemain
  misiDunia: 5,          // berapa misi untuk membuka portal ke dunia berikutnya
  sulit: 1.0,            // 0.7 lebih mudah, 1.3 lebih sulit
  nyawaRaja: 5.0,        // nyawa raja monster; makin besar makin lama dikalahkan
  biasaRaja: 3.1,        // berapa kali lebih kuat serangan biasa saat mengenai raja
  jurusRaja: 1.5,        // berapa kali lebih kuat jurus saat mengenai raja
  sayatanRaja: 0.5,      // luka serangan yang tidak mengenai tubuh raja (0.5 = setengahnya)
  petirRaja: 0.20,       // bagian nyawa raja yang hilang sekali tombol petir ditekan
  lamaHari: 540,         // detik untuk satu hari penuh, hanya untuk pilihan waktu Berputar cepat
  benih: 20261223        // ganti angka ini untuk dunia yang berbeda
};
```

Bagian lain yang mudah diubah:

- `PENDEKAR`: nama, harga, warna, senjata, dan keunggulan karakter yang dijual
- `JURUS_P`: isi jurus tiap karakter
- `HIASAN`: pakaian dan perlengkapan tiap karakter
- `TEBAL_AURA`: pilihan tebal aura
- `WUJUD`: tampilan dan warna aura pedang
- `ARTEFAK`, `SAYAP`: barang, efek, harga, dan warna aura
- `TEMPA`, `PERMATA`, `ROH`, `MINYAK`: barang untuk senjata
- `HARGA_BAJU`, `HARGA_TUBUH`, `hargaPedang`: harga di toko
- `RAGAM`, `RAGAM_D`: nama, ukuran, dan warna monster di tiap dunia
- `BENTUK`: bentuk tiap jenis monster
- `HP_KELAS`, `LUKA_KELAS`, `RASIO`: nyawa, serangan, dan selisih level tiap ukuran monster
- `buatMisi`: jenis dan isi misi
- `CERITA_M`: kisah tiap dunia
- `OBROLAN`, `UCAPAN`, `UCAPAN_D`: kalimat NPC
- `DUNIA_DATA`: nama, warna, dan isi tiap dunia
- `RESEP`: suara tebasan dan monster
- `JURUS_S`: bunyi tiap jurus
- `SERUAN`: kata-kata pendek tiap karakter saat bertarung
- `TATA`: ukuran dan letak bawaan tombol

## Kebutuhan

Browser yang mendukung WebGL2, misalnya Chrome, Edge, Firefox, atau Safari versi terbaru. Di HP, game mengatur ketajaman dan efek sendiri supaya tetap lancar, terutama saat melawan raja raksasa. Kalau HP tetap kewalahan, gambar dibatasi 30 kali per detik supaya geraknya rata. Untuk hasil paling lancar, buka **Menu > Kualitas gambar**, lalu pilih **Paling ringan**.

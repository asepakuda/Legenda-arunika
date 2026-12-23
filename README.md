# Langkah Senja

RPG pertarungan 3D bergaya anime di hutan tanpa batas. Kamu mencabut pedang legenda di Kuil Pedang, melawan monster yang levelnya selalu di atasmu, lalu memakai poin misi untuk membangkitkan kekuatan pedang itu.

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
2. Ikuti panah misi. Setelah satu misi selesai, misi berikutnya datang sendiri. Tombol **Misi** berisi pilihan lain.
3. Buka **Toko** untuk membeli karakter, meningkatkan senjata, serta membeli pakaian, wujud pedang, artefak, sayap, dan ramuan.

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

Tiap karakter punya tiga jurus (level senjata 3, 6, dan 10) dan satu jurus puncak (level 15). Pakaian, rambut, dan wujud pedang di toko hanya untuk Senja, karakter awalmu. Tebal aura bisa diatur di **Menu > Tebal aura**.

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
| Ambil, serahkan, sapa | tombol kuning yang muncul | E |
| Misi, Toko, Menu | tombol di bawah peta | M, B, Esc |

Hindar tepat sebelum serangan mengenai kamu memberi gerak lambat dan tambahan tenaga.

## Simpanan

Game menyimpan sendiri di browser pemain, tanpa database dan tanpa akun: setiap beberapa detik, setiap mengalahkan monster, setiap belanja, dan saat browser ditutup. Yang tersimpan adalah level, poin, pedang, barang, gaya karakter, dan posisi terakhir. Misi yang sedang berjalan dimulai ulang.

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
  poinMisi: 90,          // dasar hadiah poin tiap misi
  sulit: 1.0,            // 0.7 lebih mudah, 1.3 lebih sulit
  lamaHari: 540,         // detik untuk satu putaran siang > senja > malam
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
- `HARGA_BAJU`, `HARGA_TUBUH`, `hargaPedang`: harga di toko
- `RAGAM`: nama, ukuran, dan warna monster
- `BENTUK`: bentuk tiap jenis monster
- `HP_KELAS`, `LUKA_KELAS`, `RASIO`: nyawa, serangan, dan selisih level tiap ukuran monster
- `buatMisi`: jenis dan isi misi
- `UCAPAN`: kalimat NPC
- `BIOMA`: warna dan jenis pohon tiap hutan

## Kebutuhan

Browser yang mendukung WebGL2, misalnya Chrome, Edge, Firefox, atau Safari versi terbaru. Kalau terasa berat, buka **Menu > Kualitas gambar** lalu turunkan. Ketajaman gambar juga turun sendiri sedikit saat HP kewalahan.

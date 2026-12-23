# Langkah Senja

RPG pertarungan 3D bergaya anime di hutan tanpa batas. Kamu mencabut pedang legenda di Kuil Pedang, melawan monster yang levelnya selalu di atasmu, lalu memakai poin misi untuk membangkitkan kekuatan pedang itu.

Game ini berjalan langsung di browser HP dan komputer. Semua kode dan gambarnya ada di satu file, `index.html`, tanpa library tambahan dan tanpa proses build.

## Memasang di GitHub Pages

1. Buat repository baru di [github.com](https://github.com). Pilih **Public**.
2. Tekan **Add file > Upload files**, unggah `index.html` dan `README.md`, lalu tekan **Commit changes**.
3. Buka **Settings > Pages**.
4. Di bagian **Build and deployment**, pilih **Deploy from a branch**, branch **main**, folder **/ (root)**, lalu **Save**.
5. Tunggu beberapa menit. Game bisa dibuka di `https://NAMA-AKUN.github.io/NAMA-REPOSITORY/`.

Kalau versi lama sudah terpasang, cukup unggah kedua file ini ke repository yang sama. File lama akan tertimpa. Nama file harus tetap `index.html`.

## Cara bermain

1. Ikuti panah ke Kuil Pedang, lalu tekan **Cabut pedang**.
2. Ikuti panah misi. Setelah satu misi selesai, misi berikutnya datang sendiri. Tombol **Misi** berisi pilihan lain.
3. Buka **Toko** untuk meningkatkan pedang serta membeli pakaian, wujud pedang, artefak, sayap, dan ramuan.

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

## Kontrol

| Aksi | HP | Keyboard dan mouse |
| --- | --- | --- |
| Jalan | geser jari di sisi kiri | W A S D |
| Lari | dorong stik sampai penuh | tahan Shift |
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

- `WUJUD`: tampilan dan warna aura pedang
- `ARTEFAK`, `SAYAP`: barang, efek, harga, dan warna aura
- `HARGA_BAJU`, `HARGA_TUBUH`, `hargaPedang`: harga di toko
- `RAGAM`, `KSATRIA`: nama, ukuran, dan warna monster
- `HP_KELAS`, `LUKA_KELAS`, `RASIO`: nyawa, serangan, dan selisih level tiap ukuran monster
- `buatMisi`: jenis dan isi misi
- `UCAPAN`: kalimat NPC
- `BIOMA`: warna dan jenis pohon tiap hutan

## Kebutuhan

Browser yang mendukung WebGL2, misalnya Chrome, Edge, Firefox, atau Safari versi terbaru. Kalau terasa berat, buka **Menu > Kualitas gambar** lalu turunkan. Ketajaman gambar juga turun sendiri sedikit saat HP kewalahan.

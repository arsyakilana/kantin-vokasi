# Kantin-Vokasi

Aplikasi manajemen data menu dan stok kantin vokasi berbasis console (terminal), dibuat dengan TypeScript. Mendukung operasi Create, Read, Update, Delete, dan Search untuk data produk kantin. Data disimpan di memori (array) selama program berjalan.

*Tugas:* UAS Pemrograman Dasar
*Kelas / Kelompok:* T1D / Kelompok 10

## Anggota Kelompok

| No | Nama | NIM | GitHub |
|----|------|-----|--------|
| 1 | Moh Firras Ghiyats Adji Fadawkaz | 263140701111042 | [@firrasmencarimakna](https://github.com/firrasmencarimakna) |
| 2 | Rezel Nuh Alfachri | 263140701111063 | [@rezelnuhalfa](https://github.com/rezelnuhalfa) |
| 3 | M Arsya Qilana | 263140701111064 | [@arsyakilana](https://github.com/arsyakilana) |

## Tabel Kontribusi

| Nama | NIM | Akun GitHub | Fitur / Bagian Kode yang Dikerjakan | Pull Request Utama |
|------|-----|-------------|--------------------------------------|--------------------|
| Moh Firras Ghiyats Adji Fadawkaz | 263140701111042 | @firrasmencarimakna | Menu utama, fitur Create, validasi input, laporan | [#2](https://github.com/arsyakilana/kantin-vokasi/pull/2), [#5](https://github.com/arsyakilana/kantin-vokasi/pull/5) |
| Rezel Nuh Alfachri | 263140701111063 | @rezelnuhalfa | Fitur Read All, Read by ID, dan Search | [#3](https://github.com/arsyakilana/kantin-vokasi/pull/7) |
| M Arsya Qilana | 263140701111064 | @arsyakilana | Setup repository, struktur data, fitur Update dan Delete, flowchart | [#4](https://github.com/arsyakilana/kantin-vokasi/pull/4), [#9](https://github.com/arsyakilana/kantin-vokasi/pull/9) |

## Analisis Masalah (Bagian A)

| Komponen | Uraian |
|----------|--------|
| Latar Belakang | Pencatatan menu, harga, dan stok kantin masih manual sehingga rawan data hilang, salah catat, dan pencarian lambat. Dibutuhkan aplikasi console sederhana untuk mengelola data produk secara terstruktur. |
| Pengguna | Admin kantin dan kasir/petugas kantin |
| Data Input | id, nama, kategori, harga, stok, kata kunci pencarian, pilihan filter, pilihan menu, konfirmasi hapus (y/n). Status tersedia ditentukan otomatis dari stok. |
| Data Output | Menu utama, daftar produk, detail produk, hasil pencarian beserta jumlahnya, hasil kalkulasi (total produk, total nilai stok, ringkasan stok), pesan sukses dan error |

Detail lengkap (decomposition, pattern recognition, abstraction, algoritma, flowchart) ada di folder docs/.

## Entitas Data: Produk

| Properti | Tipe | Keterangan |
|----------|------|------------|
| id | string | Kode unik produk (contoh: "P001") |
| nama | string | Nama produk |
| kategori | string | Makanan / Minuman |
| harga | number | Harga satuan (rupiah) |
| stok | number | Jumlah persediaan |
| tersedia | boolean | true jika stok > 0, false jika habis (otomatis) |

## Fitur

1. *Tambah Produk* — input dengan validasi (tidak kosong, angka valid, ID unik).
2. *Lihat Semua Produk* — daftar bernomor beserta ringkasan (total produk, total nilai stok, ringkasan stok).
3. *Lihat Produk by ID* — detail satu produk.
4. *Ubah Produk* — nilai lama ditampilkan, tekan Enter untuk melewati kolom.
5. *Hapus Produk* — dengan konfirmasi Y/N.
6. *Cari Produk* — kata kunci (ID/nama/kategori, tidak sensitif huruf besar/kecil) dengan filter tambahan (semua, tersedia, Makanan, Minuman).
7. *Keluar*

## Cara Menjalankan

Prasyarat: Node.js dan Git sudah terinstall.

bash
git clone https://github.com/arsyakilana/kantin-vokasi.git
cd kantin-vokasi
npm install
npx ts-node src/index.ts


Alternatif: npm start.

## Screenshot

| Fitur | Tampilan |
|-------|----------|
| Menu utama | ![Menu utama](docs/screenshots/menu.png) |
| Create | ![Create](docs/screenshots/create.png) |
| Read | ![Read](docs/screenshots/read.png) |
| Update | ![Update](docs/screenshots/update.png) |
| Delete | ![Delete](docs/screenshots/delete.png) |
| Search | ![Search](docs/screenshots/search.png) |

## Struktur Folder


kantin-vokasi/
├── src/
│   └── index.ts
├── docs/
├── .gitignore
├── package.json
├── tsconfig.json
└── README.md


## Status Progres

- [x] Progress 1: Setup repository, pembagian tugas, dan analisis awal
- [x] Progress 2: Flowchart, struktur data dan fungsi, kerangka menu
- [x] Progress 3: Fitur Create dan validasi input
- [x] Progress 4: Fitur Read (semua data dan by ID)
- [x] Progress 5: Fitur Update dan Delete
- [x] Progress 6: Fitur Search
- [x] Progress 7: Finalisasi program, laporan, dan README
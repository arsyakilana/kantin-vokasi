# Kantin-Vokasi

Aplikasi manajemen data menu dan stok kantin vokasi berbasis console (terminal), dibuat dengan TypeScript. Mendukung operasi Create, Read, Update, Delete, dan Search untuk data produk kantin.

**Tugas:** UAS Pemrograman Dasar
**Kelas / Kelompok:** T1D / Kelompok 10
**Repository Public:** [https://github.com/arsyakilana/kantin-vokasi](https://github.com/arsyakilana/kantin-vokasi)

## Anggota Kelompok

| No | Nama | NIM | GitHub |
|----|------|-----|--------|
| 1 | Moh Firras Ghiyats Adji Fadawkaz | 263140701111042 | [@firrasmencarimakna](https://github.com/firrasmencarimakna) |
| 2 | Rezel Nuh Alfachri | 263140701111063 | [@rezelnuhalfa](https://github.com/rezelnuhalfa) |
| 3 | M Arsya Qilana | 263140701111064 | [@arsyakilana](https://github.com/arsyakilana) |

## Pembagian Tugas dan Kontribusi

| Anggota | Kontribusi Kode & Fitur | Kontribusi Laporan & Dokumentasi | Referensi PR | Status |
|---------|-------------------------|----------------------------------|--------------|--------|
| Moh Firras Ghiyats Adji Fadawkaz | Struktur data `Produk`, menu utama, fitur **Create** (`tambahProduk`), validasi input dasar | BAB I (1.1 Deskripsi Masalah, 1.5 Algoritma Create), BAB II (Flowchart), BAB III (Pemetaan Materi & Screenshot) | [#2](https://github.com/arsyakilana/kantin-vokasi/pull/2), [#5](https://github.com/arsyakilana/kantin-vokasi/pull/5), [#10](https://github.com/arsyakilana/kantin-vokasi/pull/10) | Selesai |
| Rezel Nuh Alfachri | Fitur **Read All** (`tampilSemuaProduk`), **Read by ID** (`tampilProdukById`), **Search** (`cariProduk`), helper format & ringkasan stok | BAB I (1.2–1.5 Algoritma Read & Search), BAB II (Flowchart), BAB III (Pemetaan Materi & Screenshot) | [#3](https://github.com/arsyakilana/kantin-vokasi/pull/3), [#6](https://github.com/arsyakilana/kantin-vokasi/pull/6), [#8](https://github.com/arsyakilana/kantin-vokasi/pull/8), [#11](https://github.com/arsyakilana/kantin-vokasi/pull/11) | Selesai |
| M Arsya Qilana | Setup repository, fitur **Update** (`ubahProduk`), fitur **Delete** (`hapusProduk`), helper `ambilProdukDariInput` & `inputOpsional` | BAB I (1.5 Algoritma Update & Delete), BAB III (3.2 Kontribusi, Screenshot 4, 5, 7), finalisasi laporan & arsip | [#4](https://github.com/arsyakilana/kantin-vokasi/pull/4), [#7](https://github.com/arsyakilana/kantin-vokasi/pull/7), [#9](https://github.com/arsyakilana/kantin-vokasi/pull/9) | Selesai |


## Analisis Masalah (Bagian A)

| Komponen | Uraian |
|----------|--------|
| Latar Belakang | Pencatatan menu, harga, dan stok kantin masih manual sehingga rawan data hilang, salah catat, dan pencarian lambat. Dibutuhkan aplikasi console sederhana untuk mengelola data produk secara terstruktur. |
| Pengguna | Admin kantin dan kasir/petugas kantin |
| Data Input | id, nama, kategori, harga, stok, tersedia, kata kunci pencarian, filter pencarian, pilihan menu, konfirmasi hapus (y/n) |
| Data Output | Menu utama, daftar produk, detail produk, hasil pencarian, hasil kalkulasi (total produk, total nilai stok, ringkasan stok), pesan sukses dan error |

Detail lengkap ada di folder `docs/`.

## Entitas Data: Produk

| Properti | Tipe | Keterangan |
|----------|------|------------|
| id | string | Kode unik produk (contoh: "P001") |
| nama | string | Nama produk |
| kategori | string | Makanan / Minuman |
| harga | number | Harga satuan (rupiah) |
| stok | number | Jumlah persediaan |
| tersedia | boolean | true jika stok > 0, false jika habis |

## Fitur

1. **Tambah Produk (`tambahProduk`):** Menambah produk baru dengan validasi ID unik, nama, kategori, harga, dan stok.
2. **Lihat Semua Produk (`tampilSemuaProduk`):** Menampilkan seluruh daftar produk beserta total nilai stok dan ringkasan statistik.
3. **Lihat Produk by ID (`tampilProdukById`):** Menampilkan detail lengkap satu produk berdasarkan ID.
4. **Ubah Produk (`ubahProduk`):** Mengubah data produk berdasarkan ID (mendukung melewati kolom dengan `Enter` dan validasi input baru).
5. **Hapus Produk (`hapusProduk`):** Menghapus produk berdasarkan ID dengan konfirmasi keamanan `(Y/N)`.
6. **Cari Produk (`cariProduk`):** Mencari produk berdasarkan kata kunci (ID/nama/kategori) dengan 4 opsi filter tambahan.
7. **Keluar (`menuUtama`):** Keluar dari program dengan aman.

## Cara Menjalankan

Prasyarat: Node.js dan Git sudah terinstall.

```bash
git clone [https://github.com/arsyakilana/kantin-vokasi.git](https://github.com/arsyakilana/kantin-vokasi.git)
cd kantin-vokasi
npm install
npx ts-node src/index.ts
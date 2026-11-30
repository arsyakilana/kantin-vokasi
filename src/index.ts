
import * as readlineSync from "readline-sync";

// ---------- 1. STRUKTUR DATA ----------
interface Produk {
  id: string; // kode unik, contoh: "P001"
  nama: string; // nama produk
  kategori: string; // "Makanan" / "Minuman"
  harga: number; // harga satuan (rupiah)
  stok: number; // jumlah persediaan
  tersedia: boolean; // true jika ada, false jika habis
}

// Data awal (disimpan di memori selama program berjalan)
const daftarProduk: Produk[] = [
  { id: "P001", nama: "Nasi Goreng", kategori: "Makanan", harga: 15000, stok: 20, tersedia: true },
  { id: "P002", nama: "Mie Ayam", kategori: "Makanan", harga: 12000, stok: 15, tersedia: true },
  { id: "P003", nama: "Es Teh", kategori: "Minuman", harga: 4000, stok: 30, tersedia: true },
  { id: "P004", nama: "Jus Alpukat", kategori: "Minuman", harga: 10000, stok: 0, tersedia: false },
];

// ---------- 2. FUNGSI BANTU (dipakai banyak fitur) ----------

// Menampilkan menu utama ke terminal (void)
function tampilMenu(): void {
  console.log("\n==============================");
  console.log("      KANTIN-VOKASI");
  console.log("==============================");
  console.log("1. Tambah Produk");
  console.log("2. Lihat Semua Produk");
  console.log("3. Lihat Produk by ID");
  console.log("4. Ubah Produk");
  console.log("5. Hapus Produk");
  console.log("6. Cari Produk");
  console.log("7. Keluar");
  console.log("==============================");
}

// Mengecek apakah input menu berupa angka 1-7 (return boolean)
function validasiPilihanMenu(input: string): boolean {
  if (input.trim() === "") {
    return false;
  }
  const angka: number = Number(input);
  return Number.isInteger(angka) && angka >= 1 && angka <= 7;
}

// Mencari posisi produk berdasarkan id, -1 jika tidak ada (return number)
function cariIndexById(id: string): number {
  return daftarProduk.findIndex((p) => p.id.toLowerCase() === id.toLowerCase());
}

// Mengecek apakah input berupa angka valid dan tidak negatif (return boolean)
function validasiAngka(input: string): boolean {
  if (input.trim() === "") {
    return false;
  }
  const angka: number = Number(input);
  return !Number.isNaN(angka) && angka >= 0;
}

// Mengubah angka menjadi format rupiah, contoh: 15000 menjadi "Rp 15.000" (return string)
function formatRupiah(angka: number): string {
  return "Rp " + angka.toLocaleString("id-ID");
}

// Menghitung total nilai stok = jumlah (harga x stok) semua produk (return number)
function hitungTotalNilaiStok(): number {
  let total: number = 0;
  for (const p of daftarProduk) {
    total += p.harga * p.stok;
  }
  return total;
}

// ---------- 3. FITUR (kerangka, isi oleh masing-masing anggota) ----------

/// TODO (Firras): Create + validasi input
function tambahProduk(): void {
  console.log("\n=== TAMBAH PRODUK BARU ===");

  // 1. Validasi ID (tidak kosong & tidak duplikat menggunakan cariIndexById)
  let id: string = "";
  while (true) {
    id = readlineSync.question("Masukkan ID Produk (contoh: P005): ").trim().toUpperCase();
    if (id === "") {
      console.log("Error: ID tidak boleh kosong!");
      continue;
    }
    if (cariIndexById(id) !== -1) {
      console.log(`Error: ID "${id}" sudah terdaftar! Gunakan ID lain.`);
      continue;
    }
    break;
  }

  // 2. Validasi Nama Produk (tidak kosong)
  let nama: string = "";
  while (true) {
    nama = readlineSync.question("Masukkan Nama Produk: ").trim();
    if (nama === "") {
      console.log("Error: Nama produk tidak boleh kosong!");
      continue;
    }
    break;
  }

  // 3. Validasi Kategori (tidak kosong, disarankan Makanan / Minuman)
  let kategori: string = "";
  while (true) {
    const inputKategori: string = readlineSync.question("Pilih Kategori (1. Makanan / 2. Minuman): ").trim();
    if (inputKategori === "1" || inputKategori.toLowerCase() === "makanan") {
      kategori = "Makanan";
      break;
    } else if (inputKategori === "2" || inputKategori.toLowerCase() === "minuman") {
      kategori = "Minuman";
      break;
    } else {
      console.log("Error: Kategori tidak valid! Ketik 1 (Makanan) atau 2 (Minuman).");
    }
  }

  // 4. Validasi Harga (tidak kosong, angka valid, tidak negatif menggunakan validasiAngka)
  let harga: number = 0;
  while (true) {
    const inputHarga: string = readlineSync.question("Masukkan Harga Satuan (Rp): ").trim();
    if (!validasiAngka(inputHarga)) {
      console.log("Error: Harga harus berupa angka valid dan tidak boleh negatif!");
      continue;
    }
    harga = Number(inputHarga);
    break;
  }

  // 5. Validasi Stok (tidak kosong, angka valid, bilangan bulat tidak negatif)
  let stok: number = 0;
  while (true) {
    const inputStok: string = readlineSync.question("Masukkan Jumlah Stok: ").trim();
    if (!validasiAngka(inputStok) || !Number.isInteger(Number(inputStok))) {
      console.log("Error: Stok harus berupa angka bulat dan tidak boleh negatif!");
      continue;
    }
    stok = Number(inputStok);
    break;
  }

  // 6. Tentukan status tersedia otomatis berdasarkan stok
  const tersedia: boolean = stok > 0;

  // 7. Simpan ke array daftarProduk via push()
  const produkBaru: Produk = {
    id,
    nama,
    kategori,
    harga,
    stok,
    tersedia,
  };
  daftarProduk.push(produkBaru);

  console.log("\nProduk berhasil ditambahkan:");
  console.log(`- ID       : ${produkBaru.id}`);
  console.log(`- Nama     : ${produkBaru.nama}`);
  console.log(`- Kategori : ${produkBaru.kategori}`);
  console.log(`- Harga    : ${formatRupiah(produkBaru.harga)}`);
  console.log(`- Stok     : ${produkBaru.stok} (${produkBaru.tersedia ? "Tersedia" : "Habis"})`);
}

// TODO (Rezel): Read All + ringkasan (total produk, hitungTotalNilaiStok())
function tampilSemuaProduk(): void {
  console.log("[Lihat Semua Produk] belum diimplementasikan.");
}

// TODO (Rezel): Read by ID (pakai cariIndexById())
function tampilProdukById(): void {
  console.log("[Lihat Produk by ID] belum diimplementasikan.");
}

// TODO (Arsya): Update (pakai cariIndexById())
function ubahProduk(): void {
  console.log("[Ubah Produk] belum diimplementasikan.");
}

// TODO (Arsya): Delete + konfirmasi y/n (pakai cariIndexById() dan splice)
function hapusProduk(): void {
  console.log("[Hapus Produk] belum diimplementasikan.");
}

// TODO (Rezel): Search kata kunci + filter tambahan (pakai filter)
function cariProduk(): void {
  console.log("[Cari Produk] belum diimplementasikan.");
}

// ---------- 4. MENU UTAMA (perulangan + percabangan) ----------
function menuUtama(): void {
  let berjalan: boolean = true;

  while (berjalan) {
    tampilMenu();
    const input: string = readlineSync.question("Pilih menu (1-7): ");

    if (!validasiPilihanMenu(input)) {
      console.log("Pilihan menu tidak valid! Masukkan angka 1-7.");
      continue;
    }

    switch (Number(input)) {
      case 1:
        tambahProduk();
        break;
      case 2:
        tampilSemuaProduk();
        break;
      case 3:
        tampilProdukById();
        break;
      case 4:
        ubahProduk();
        break;
      case 5:
        hapusProduk();
        break;
      case 6:
        cariProduk();
        break;
      case 7:
        berjalan = false;
        break;
      default:
        console.log("Pilihan menu tidak valid!");
    }
  }

  console.log("\nTerima kasih telah menggunakan Kantin-Vokasi. Sampai jumpa!");
}

// ---------- 5. JALANKAN PROGRAM ----------
menuUtama();
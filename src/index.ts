
import * as readlineSync from "readline-sync";

// ---------- 1. STRUKTUR DATA ----------

interface Produk {
  id: string;
  nama: string;
  kategori: string;
  harga: number;
  stok: number;
  tersedia: boolean;
}

// Data awal
const daftarProduk: Produk[] = [
  { id: "P001", nama: "Nasi Goreng", kategori: "Makanan", harga: 15000, stok: 20, tersedia: true },
  { id: "P002", nama: "Mie Ayam", kategori: "Makanan", harga: 12000, stok: 15, tersedia: true },
  { id: "P003", nama: "Es Teh", kategori: "Minuman", harga: 4000, stok: 30, tersedia: true },
  { id: "P004", nama: "Jus Alpukat", kategori: "Minuman", harga: 10000, stok: 0, tersedia: false },
  { id: "P005", nama: "Jus Jeruk", kategori: "Minuman", harga: 8000, stok: 25, tersedia: true },
  { id: "P006", nama: "Roti Bakar", kategori: "Makanan", harga: 10000, stok: 10, tersedia: true },
  { id: "P007", nama: "Kopi Susu", kategori: "Minuman", harga: 5000, stok: 5, tersedia: true },
];

// ---------- 2. FUNGSI BANTU ----------

function tampilMenu(): void {
  console.log("\n==============================");
  console.log("       KANTIN-VOKASI");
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

function validasiPilihanMenu(input: string): boolean {
  if (input.trim() === "") {
    return false;
  }

  const angka: number = Number(input);

  return Number.isInteger(angka) && angka >= 1 && angka <= 7;
}

function cariIndexById(id: string): number {
  return daftarProduk.findIndex(
    (p) => p.id.toLowerCase() === id.toLowerCase()
  );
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

// ---------- 3. FITUR CREATE ----------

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

// ---------- 4. FITUR READ ALL ----------

// TODO (Rezel): Read All + ringkasan
function tampilSemuaProduk(): void {
  console.log("\n========== DAFTAR SEMUA PRODUK ==========");

  if (daftarProduk.length === 0) {
    console.log("Belum ada produk yang tersedia.");
    return;
  }

  for (const p of daftarProduk) {
    console.log("----------------------------------------");
    console.log(`ID       : ${p.id}`);
    console.log(`Nama     : ${p.nama}`);
    console.log(`Kategori : ${p.kategori}`);
    console.log(`Harga    : Rp${p.harga.toLocaleString("id-ID")}`);
    console.log(`Stok     : ${p.stok}`);
    console.log(`Status   : ${p.tersedia ? "Tersedia" : "Habis"}`);
  }

  console.log("----------------------------------------");
  console.log("              RINGKASAN");
  console.log("----------------------------------------");

  console.log(`Total Produk     : ${daftarProduk.length}`);
  console.log(
    `Total Nilai Stok : Rp${hitungTotalNilaiStok().toLocaleString("id-ID")}`
  );

  console.log("========================================");
}

// ---------- 5. FITUR READ BY ID ----------

// TODO (Rezel): Read by ID
function tampilProdukById(): void {
  console.log("\n========== CARI PRODUK BERDASARKAN ID ==========");

  const id: string = readlineSync.question("Masukkan ID produk: ").trim();

  if (id === "") {
    console.log("ID produk tidak boleh kosong.");
    return;
  }

  if (daftarProduk.length === 0) {
    console.log("Belum ada data produk yang tersedia.");
    return;
  }

  const index: number = cariIndexById(id);

  if (index === -1) {
    console.log(`Produk dengan ID ${id} tidak ditemukan.`);
    return;
  }

  const p: Produk | undefined = daftarProduk[index];

  if (p === undefined) {
    console.log("Data produk tidak ditemukan.");
    return;
  }

  console.log("\n========== DETAIL PRODUK ==========");
  console.log(`ID       : ${p.id}`);
  console.log(`Nama     : ${p.nama}`);
  console.log(`Kategori : ${p.kategori}`);
  console.log(`Harga    : Rp${p.harga.toLocaleString("id-ID")}`);
  console.log(`Stok     : ${p.stok}`);
  console.log(`Status   : ${p.tersedia ? "Tersedia" : "Habis"}`);
  console.log("==================================");
}

// ---------- 6. FITUR UPDATE ----------

// TODO (Arsya): Update (pakai cariIndexById())
function ubahProduk(): void {
  console.log("[Ubah Produk] belum diimplementasikan.");
}

// ---------- 7. FITUR DELETE ----------

// TODO (Arsya): Delete + konfirmasi y/n
function hapusProduk(): void {
  console.log("[Hapus Produk] belum diimplementasikan.");
}

// ---------- 8. FITUR SEARCH ----------

// TODO (Rezel): Search kata kunci + filter tambahan
function cariProduk(): void {
  console.log("\n========== PENCARIAN PRODUK ==========");

  if (daftarProduk.length === 0) {
    console.log("Belum ada produk yang dapat dicari.");
    return;
  }

  const kataKunci: string = readlineSync
    .question("Masukkan kata kunci (ID/nama/kategori): ")
    .trim()
    .toLowerCase();

  if (kataKunci === "") {
    console.log("Kata kunci pencarian tidak boleh kosong.");
    return;
  }

  const hasilPencarian: Produk[] = daftarProduk.filter((p) =>
    p.id.toLowerCase().includes(kataKunci) ||
    p.nama.toLowerCase().includes(kataKunci) ||
    p.kategori.toLowerCase().includes(kataKunci)
  );

  if (hasilPencarian.length === 0) {
    console.log(
      `Produk dengan kata kunci "${kataKunci}" tidak ditemukan.`
    );
    return;
  }

  console.log(`\nDitemukan ${hasilPencarian.length} produk:`);

  for (const p of hasilPencarian) {
    console.log("----------------------------------------");
    console.log(`ID       : ${p.id}`);
    console.log(`Nama     : ${p.nama}`);
    console.log(`Kategori : ${p.kategori}`);
    console.log(`Harga    : Rp${p.harga.toLocaleString("id-ID")}`);
    console.log(`Stok     : ${p.stok}`);
    console.log(`Status   : ${p.tersedia ? "Tersedia" : "Habis"}`);
  }

  console.log("========================================");
}

// ---------- 9. MENU UTAMA ----------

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

// ---------- 10. JALANKAN PROGRAM ----------

menuUtama();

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

// Mengecek pilihan menu: harus angka bulat tidak negatif dan berada di rentang 1-7 (return boolean)
function validasiPilihanMenu(input: string): boolean {
  // Tolak input yang bukan digit murni (kosong, huruf, 0x3, 1e0, 3.0, dll)
  if (!validasiAngka(input)) {
    return false;
  }

  const angka: number = Number(input);

  // Pilihan valid hanya 1 sampai 7
  return angka >= 1 && angka <= 7;
}

function cariIndexById(id: string): number {
  return daftarProduk.findIndex(
    (p) => p.id.toLowerCase() === id.toLowerCase()
  );
}

// Mengecek apakah input hanya berisi digit 0-9 (bilangan bulat tidak negatif) (return boolean)
// Regex menolak Infinity, notasi eksponen (1e3), heksadesimal (0x10), dan tanda minus
function validasiAngka(input: string): boolean {
  return /^\d+$/.test(input.trim());
}

// Mengubah angka menjadi format rupiah, contoh: 15000 menjadi "Rp 15.000" (return string)
function formatRupiah(angka: number): string {
  return "Rp " + angka.toLocaleString("id-ID");
}

// Menghitung total nilai stok = jumlah (harga x stok) semua produk (return number)
function hitungTotalNilaiStok(): number {
  let total: number = 0;

  for (const p of daftarProduk) {
    let nilaiProduk: number = p.harga; // nilai awal = harga satuan
    nilaiProduk *= p.stok;             // compound *= : harga dikali stok
    total += nilaiProduk;              // compound += : akumulasi ke total
  }

  return total;
}

// Menghitung ringkasan stok: produk habis, rata-rata harga, dan stok dalam lusin (return string)
function ringkasStok(): string {
  let jumlahTersedia: number = daftarProduk.length; // anggap semua produk tersedia dulu
  let totalHarga: number = 0;
  let totalStok: number = 0;

  for (const p of daftarProduk) {
    if (!p.tersedia) {
      jumlahTersedia -= 1; // compound -= : kurangi untuk setiap produk yang habis
    }
    totalHarga += p.harga;
    totalStok += p.stok;
  }

  const jumlahHabis: number = daftarProduk.length - jumlahTersedia; // aritmatika -
  let rataHarga: number = totalHarga;
  rataHarga /= daftarProduk.length; // compound /= : dibagi jumlah produk
  const lusin: number = Math.floor(totalStok / 12); // aritmatika /
  const sisa: number = totalStok % 12; // aritmatika % (sisa bagi)

  return `Habis: ${jumlahHabis} | Rata-rata harga: ${formatRupiah(Math.round(rataHarga))} | Stok: ${lusin} lusin + ${sisa} pcs`;
}

// Menampilkan detail satu produk (dipakai fitur Update dan Delete) (void)
function tampilDetailProduk(p: Produk): void {
  console.log(`- ID       : ${p.id}`);
  console.log(`- Nama     : ${p.nama}`);
  console.log(`- Kategori : ${p.kategori}`);
  console.log(`- Harga    : ${formatRupiah(p.harga)}`);
  console.log(`- Stok     : ${p.stok} (${p.tersedia ? "Tersedia" : "Habis"})`);
}

// Input opsional untuk Update: Enter = lewati (return null),
// jika diisi maka divalidasi dan diulang sampai benar (return string | null)
function inputOpsional(
  label: string,
  nilaiLama: string,
  validator: (v: string) => boolean,
  pesanError: string
): string | null {
  while (true) {
    const input: string = readlineSync
      .question(`${label} [${nilaiLama}] (Enter = lewati): `)
      .trim();

    if (input === "") {
      return null; // dilewati, nilai lama tetap dipakai
    }
    if (validator(input)) {
      return input;
    }
    console.log(`Error: ${pesanError}`);
  }
}

// ---------- 3. FITUR CREATE ----------

function tambahProduk(): void {
  console.log("\n=== TAMBAH PRODUK BARU ===");

  // 1. Validasi ID (tidak kosong & tidak duplikat menggunakan cariIndexById)
  // Struktur bersarang 3 tingkat: while -> if -> if
  let id: string = "";
  while (true) {
    id = readlineSync.question("Masukkan ID Produk (contoh: P008): ").trim().toUpperCase();
    if (id === "") {
      console.log("Error: ID tidak boleh kosong!");
    } else {
      if (cariIndexById(id) === -1) {
        break; // ID valid dan belum dipakai
      }
      console.log(`Error: ID "${id}" sudah terdaftar! Gunakan ID lain.`);
    }
  }

  // 2. Validasi Nama Produk (tidak kosong) menggunakan do...while:
  // blok do dijalankan minimal sekali, lalu diulang selama nama masih kosong
  let nama: string = "";
  do {
    nama = readlineSync.question("Masukkan Nama Produk: ").trim();
    if (nama === "") {
      console.log("Error: Nama produk tidak boleh kosong!");
    }
  } while (nama === "");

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

function tampilSemuaProduk(): void {
  console.log("\n========== DAFTAR SEMUA PRODUK ==========");

  if (daftarProduk.length === 0) {
    console.log("Belum ada produk yang tersedia.");
    return;
  }

  // for klasik: index dipakai untuk nomor urut
  for (let i: number = 0; i < daftarProduk.length; i++) {
    const p: Produk | undefined = daftarProduk[i];

    if (p === undefined) {
      continue;
    }

    console.log("----------------------------------------");
    console.log(`No       : ${i + 1}`);
    console.log(`ID       : ${p.id}`);
    console.log(`Nama     : ${p.nama}`);
    console.log(`Kategori : ${p.kategori}`);
    console.log(`Harga    : ${formatRupiah(p.harga)}`);
    console.log(`Stok     : ${p.stok}`);
    console.log(`Status   : ${p.tersedia ? "Tersedia" : "Habis"}`);
  }

  console.log("----------------------------------------");
  console.log("              RINGKASAN");
  console.log("----------------------------------------");

  console.log(`Total Produk     : ${daftarProduk.length}`);
  console.log(
    `Total Nilai Stok : ${formatRupiah(hitungTotalNilaiStok())}`
  );
  console.log(`Ringkasan Stok   : ${ringkasStok()}`);

  console.log("========================================");
}

// ---------- 5. FITUR READ BY ID ----------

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
  console.log(`Harga    : ${formatRupiah(p.harga)}`);
  console.log(`Stok     : ${p.stok}`);
  console.log(`Status   : ${p.tersedia ? "Tersedia" : "Habis"}`);
  console.log("==================================");
}

// ---------- 6. FITUR UPDATE ----------

// Update: ubah produk berdasarkan ID (Arsya)
function ubahProduk(): void {
  console.log("\n=== UBAH PRODUK ===");

  // Kasus tepi: data kosong
  if (daftarProduk.length === 0) {
    console.log("Belum ada data produk yang bisa diubah.");
    return;
  }

  // Kasus tepi: ID kosong
  const id: string = readlineSync.question("Masukkan ID produk yang ingin diubah: ").trim();
  if (id === "") {
    console.log("Error: ID tidak boleh kosong!");
    return;
  }

  // Kasus tepi: ID tidak ditemukan
  const index: number = cariIndexById(id);
  if (index === -1) {
    console.log(`Produk dengan ID "${id}" tidak ditemukan.`);
    return;
  }

  const produk: Produk | undefined = daftarProduk[index];
  if (produk === undefined) {
    console.log("Data produk tidak ditemukan.");
    return;
  }

  // Tampilkan data lama
  console.log("\nData saat ini:");
  tampilDetailProduk(produk);
  console.log("\nIsi data baru. Tekan Enter untuk melewati kolom yang tidak diubah.\n");

  // Tiap kolom: Enter = lewati, jika diisi tetap divalidasi (aturan sama seperti Create)
  const namaBaru: string | null = inputOpsional(
    "Nama",
    produk.nama,
    (v) => v.trim() !== "",
    "Nama produk tidak boleh kosong!"
  );

  const kategoriBaru: string | null = inputOpsional(
    "Kategori (1. Makanan / 2. Minuman)",
    produk.kategori,
    (v) => ["1", "2", "makanan", "minuman"].includes(v.toLowerCase()),
    "Kategori tidak valid! Ketik 1 (Makanan) atau 2 (Minuman)."
  );

  const hargaBaru: string | null = inputOpsional(
    "Harga",
    String(produk.harga),
    validasiAngka,
    "Harga harus berupa angka valid dan tidak boleh negatif!"
  );

  const stokBaru: string | null = inputOpsional(
    "Stok",
    String(produk.stok),
    (v) => validasiAngka(v) && Number.isInteger(Number(v)),
    "Stok harus berupa angka bulat dan tidak boleh negatif!"
  );

  // Tidak ada kolom yang diisi
  if (namaBaru === null && kategoriBaru === null && hargaBaru === null && stokBaru === null) {
    console.log("\nTidak ada perubahan. Data tetap seperti semula.");
    return;
  }

  // Terapkan perubahan hanya pada kolom yang diisi
  if (namaBaru !== null) {
    produk.nama = namaBaru;
  }
  if (kategoriBaru !== null) {
    produk.kategori =
      kategoriBaru === "1" || kategoriBaru.toLowerCase() === "makanan" ? "Makanan" : "Minuman";
  }
  if (hargaBaru !== null) {
    produk.harga = Number(hargaBaru);
  }
  if (stokBaru !== null) {
    produk.stok = Number(stokBaru);
  }

  // Status tersedia mengikuti stok agar data tetap konsisten
  produk.tersedia = produk.stok > 0;

  console.log("\nProduk berhasil diubah! Data terbaru:");
  tampilDetailProduk(produk);
}

// ---------- 7. FITUR DELETE ----------

// Delete: hapus produk berdasarkan ID + konfirmasi Y/N (Arsya)
function hapusProduk(): void {
  console.log("\n=== HAPUS PRODUK ===");

  // Kasus tepi: data kosong
  if (daftarProduk.length === 0) {
    console.log("Belum ada data produk yang bisa dihapus.");
    return;
  }

  // Kasus tepi: ID kosong
  const id: string = readlineSync.question("Masukkan ID produk yang ingin dihapus: ").trim();
  if (id === "") {
    console.log("Error: ID tidak boleh kosong!");
    return;
  }

  // Kasus tepi: ID tidak ditemukan
  const index: number = cariIndexById(id);
  if (index === -1) {
    console.log(`Produk dengan ID "${id}" tidak ditemukan.`);
    return;
  }

  const produk: Produk | undefined = daftarProduk[index];
  if (produk === undefined) {
    console.log("Data produk tidak ditemukan.");
    return;
  }

  // Tampilkan data yang akan dihapus
  console.log("\nProduk yang akan dihapus:");
  tampilDetailProduk(produk);

  // Konfirmasi Y/N (diulang sampai input valid)
  let konfirmasi: string = "";
  while (konfirmasi !== "y" && konfirmasi !== "n") {
    konfirmasi = readlineSync
      .question("\nYakin ingin menghapus produk ini? (Y/N): ")
      .trim()
      .toLowerCase();
    if (konfirmasi !== "y" && konfirmasi !== "n") {
      console.log("Error: Masukkan Y atau N saja!");
    }
  }

  if (konfirmasi === "n") {
    console.log("Penghapusan dibatalkan. Data tidak diubah.");
    return;
  }

  // Hapus 1 elemen pada posisi index; array otomatis rapat kembali
  daftarProduk.splice(index, 1);
  console.log(`\nProduk "${produk.nama}" (${produk.id}) berhasil dihapus.`);
  console.log(`Sisa produk: ${daftarProduk.length}`);
}
// ---------- 8. FITUR SEARCH ----------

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

  // Filter tambahan: diulang sampai input valid (1-4)
  console.log("\nFilter tambahan:");
  console.log("1. Semua");
  console.log("2. Hanya yang tersedia");
  console.log("3. Hanya kategori Makanan");
  console.log("4. Hanya kategori Minuman");

  let pilihanFilter: string = "";
  while (!["1", "2", "3", "4"].includes(pilihanFilter)) {
    pilihanFilter = readlineSync.question("Pilih filter (1-4): ").trim();
    if (!["1", "2", "3", "4"].includes(pilihanFilter)) {
      console.log("Pilihan filter tidak valid! Masukkan angka 1-4.");
    }
  }

  const hasilPencarian: Produk[] = daftarProduk.filter((p) => {
    const cocokKataKunci: boolean =
      p.id.toLowerCase().includes(kataKunci) ||
      p.nama.toLowerCase().includes(kataKunci) ||
      p.kategori.toLowerCase().includes(kataKunci);

    if (!cocokKataKunci) {
      return false;
    }

    // Terapkan filter tambahan sesuai pilihan pengguna
    let lolosFilter: boolean = true;
    switch (pilihanFilter) {
      case "2":
        lolosFilter = p.tersedia; // hanya produk yang tersedia
        break;
      case "3":
        lolosFilter = p.kategori === "Makanan"; // hanya kategori Makanan
        break;
      case "4":
        lolosFilter = p.kategori === "Minuman"; // hanya kategori Minuman
        break;
      default:
        lolosFilter = true; // pilihan 1: semua produk lolos
        break;
    }

    return lolosFilter;
  });

  if (hasilPencarian.length === 0) {
    console.log(
      `Produk dengan kata kunci "${kataKunci}" dan filter yang dipilih tidak ditemukan.`
    );
    return;
  }

  console.log(`\nDitemukan ${hasilPencarian.length} produk:`);

  for (const p of hasilPencarian) {
    console.log("----------------------------------------");
    console.log(`ID       : ${p.id}`);
    console.log(`Nama     : ${p.nama}`);
    console.log(`Kategori : ${p.kategori}`);
    console.log(`Harga    : ${formatRupiah(p.harga)}`);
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
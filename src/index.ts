// Mengimpor pustaka readline-sync untuk membaca input dari terminal secara sinkron
import * as readlineSync from "readline-sync";

// ---------- 1. STRUKTUR DATA ----------

// Bentuk data satu produk kantin
interface Produk {
  id: string;        // kode unik produk
  nama: string;      // nama produk
  kategori: string;  // Makanan atau Minuman
  harga: number;     // harga satuan (Rp)
  stok: number;      // jumlah stok
  tersedia: boolean; // true jika stok > 0
}

// Data awal (seed) yang disimpan di memori menggunakan array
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

// Menampilkan daftar pilihan menu utama ke layar (void)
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

// Mencari posisi produk di array berdasarkan ID (tidak sensitif huruf besar/kecil),
// mengembalikan -1 jika tidak ditemukan (return number)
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
  // Penampung hasil penjumlahan seluruh nilai produk
  let total: number = 0;

  // Telusuri setiap produk di array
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

  // Telusuri semua produk untuk menghitung jumlah habis, total harga, dan total stok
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

// Menampilkan detail satu produk; dipakai oleh fitur Create, Read, Update, Delete, dan Search (void)
function tampilDetailProduk(p: Produk): void {
  console.log(`ID       : ${p.id}`);
  console.log(`Nama     : ${p.nama}`);
  console.log(`Kategori : ${p.kategori}`);
  console.log(`Harga    : ${formatRupiah(p.harga)}`);
  console.log(`Stok     : ${p.stok}`);
  console.log(`Nilai    : ${formatRupiah(p.harga * p.stok)}`); // aritmatika *: harga x stok
  console.log(`Status   : ${p.tersedia ? "Tersedia" : "Habis"}`);
}

// Mengubah input kategori (1/2/makanan/minuman) menjadi nama kategori baku,
// mengembalikan string kosong jika input tidak valid (return string)
function normalisasiKategori(input: string): string {
  const nilai: string = input.trim().toLowerCase();

  // Pilihan Makanan: angka 1 atau kata "makanan"
  if (nilai === "1" || nilai === "makanan") {
    return "Makanan";
  }
  // Pilihan Minuman: angka 2 atau kata "minuman"
  if (nilai === "2" || nilai === "minuman") {
    return "Minuman";
  }
  // Selain itu: tidak valid
  return "";
}

// Mengecek apakah input kategori valid (return boolean)
function validasiKategori(input: string): boolean {
  return normalisasiKategori(input) !== "";
}

// Mengecek apakah input stok valid: digit murni dan bilangan bulat (return boolean)
function validasiStok(input: string): boolean {
  return validasiAngka(input) && Number.isInteger(Number(input));
}

// Meminta ID dari pengguna lalu mengembalikan produk yang cocok,
// atau null (disertai pesan error) jika ID kosong / tidak ditemukan (return Produk | null)
function ambilProdukDariInput(pertanyaan: string): Produk | null {
  // Ambil ID dan buang spasi di awal/akhir
  const id: string = readlineSync.question(pertanyaan).trim();

  // Kasus tepi: ID kosong
  if (id === "") {
    console.log("Error: ID tidak boleh kosong!");
    return null;
  }

  // Kasus tepi: ID tidak ditemukan
  const index: number = cariIndexById(id);
  if (index === -1) {
    console.log(`Produk dengan ID "${id}" tidak ditemukan.`);
    return null;
  }

  // Ambil produk dari array; dicek undefined sebagai pengaman tipe
  const produk: Produk | undefined = daftarProduk[index];
  if (produk === undefined) {
    console.log("Data produk tidak ditemukan.");
    return null;
  }

  return produk;
}

// Input opsional untuk Update: Enter = lewati (return null),
// jika diisi maka divalidasi dan diulang sampai benar (return string | null)
function inputOpsional(
  label: string,
  nilaiLama: string,
  validator: (v: string) => boolean,
  pesanError: string
): string | null {
  // Ulangi sampai pengguna menekan Enter atau mengisi nilai yang valid
  while (true) {
    const input: string = readlineSync
      .question(`${label} [${nilaiLama}] (Enter = lewati): `)
      .trim();

    // Kolom dikosongkan: lewati
    if (input === "") {
      return null; // dilewati, nilai lama tetap dipakai
    }
    // Nilai valid: kembalikan ke pemanggil
    if (validator(input)) {
      return input;
    }
    // Nilai tidak valid: tampilkan pesan lalu ulangi
    console.log(`Error: ${pesanError}`);
  }
}

// ---------- 3. FITUR CREATE ----------

// Menambah produk baru dengan validasi setiap input (void)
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
    if (validasiKategori(inputKategori)) {
      kategori = normalisasiKategori(inputKategori);
      break;
    }
    console.log("Error: Kategori tidak valid! Ketik 1 (Makanan) atau 2 (Minuman).");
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
    if (!validasiStok(inputStok)) {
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
  // Tampilkan detail produk yang baru disimpan
  tampilDetailProduk(produkBaru);
}

// ---------- 4. FITUR READ ALL ----------

// Menampilkan seluruh produk beserta peringatan stok dan ringkasan stok (void)
function tampilSemuaProduk(): void {
  console.log("\n========== DAFTAR SEMUA PRODUK ==========");

  // Kasus tepi: data kosong
  if (daftarProduk.length === 0) {
    console.log("Belum ada produk yang tersedia.");
    return;
  }

  // for klasik: index dipakai untuk nomor urut
  for (let i: number = 0; i < daftarProduk.length; i++) {
    const p: Produk | undefined = daftarProduk[i];

    // Pengaman tipe: lewati jika elemen tidak ada
    if (p === undefined) {
      continue;
    }

    console.log("----------------------------------------");
    console.log(`No       : ${i + 1}`);
    // Cetak detail produk lewat fungsi bersama
    tampilDetailProduk(p);

    // Peringatan stok (seleksi kondisi bersarang 3 tingkat: if -> if -> if)
    // Tingkat 1: hanya produk yang masih tersedia
    if (p.tersedia) {
      // Tingkat 2: stok sudah sedikit (5 atau kurang)
      if (p.stok <= 5) {
        // Tingkat 3: bedakan stok tinggal 1 dengan stok menipis biasa
        if (p.stok === 1) {
          console.log("Peringatan: Stok tinggal 1!");
        } else {
          console.log("Peringatan: Stok menipis!");
        }
      }
    }
  }

  // Bagian ringkasan: jumlah produk, nilai stok, dan statistik stok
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

// Menampilkan detail satu produk berdasarkan ID yang dimasukkan pengguna (void)
function tampilProdukById(): void {
  console.log("\n========== CARI PRODUK BERDASARKAN ID ==========");

  // Kasus tepi: data kosong
  if (daftarProduk.length === 0) {
    console.log("Belum ada data produk yang tersedia.");
    return;
  }

  // Ambil produk dari input ID (kasus ID kosong / tidak ditemukan ditangani di helper)
  const p: Produk | null = ambilProdukDariInput("Masukkan ID produk: ");
  if (p === null) {
    return;
  }

  // Tampilkan detail lengkap produk yang ditemukan
  console.log("\n========== DETAIL PRODUK ==========");
  tampilDetailProduk(p);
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

  // Ambil produk dari input ID (kasus ID kosong / tidak ditemukan ditangani di helper)
  const produk: Produk | null = ambilProdukDariInput("Masukkan ID produk yang ingin diubah: ");
  if (produk === null) {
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
    validasiKategori,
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
    validasiStok,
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
    produk.kategori = normalisasiKategori(kategoriBaru);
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

  // Ambil produk dari input ID (kasus ID kosong / tidak ditemukan ditangani di helper)
  const produk: Produk | null = ambilProdukDariInput("Masukkan ID produk yang ingin dihapus: ");
  if (produk === null) {
    return;
  }

  // Posisi produk di array, dipakai untuk splice
  const index: number = cariIndexById(produk.id);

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

  // Pengguna membatalkan: data tidak diubah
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

// Mencari produk berdasarkan kata kunci (ID/nama/kategori) dengan filter tambahan (void)
function cariProduk(): void {
  console.log("\n========== PENCARIAN PRODUK ==========");

  // Kasus tepi: data kosong
  if (daftarProduk.length === 0) {
    console.log("Belum ada produk yang dapat dicari.");
    return;
  }

  // Baca kata kunci, diubah ke huruf kecil agar pencarian tidak sensitif huruf besar/kecil
  const kataKunci: string = readlineSync
    .question("Masukkan kata kunci (ID/nama/kategori): ")
    .trim()
    .toLowerCase();

  // Kasus tepi: kata kunci kosong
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

  // Saring produk: harus cocok kata kunci, lalu lolos filter pilihan pengguna
  const hasilPencarian: Produk[] = daftarProduk.filter((p) => {
    // Cek apakah kata kunci ada di ID, nama, atau kategori
    const cocokKataKunci: boolean =
      p.id.toLowerCase().includes(kataKunci) ||
      p.nama.toLowerCase().includes(kataKunci) ||
      p.kategori.toLowerCase().includes(kataKunci);

    // Tidak cocok kata kunci: langsung dibuang dari hasil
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

  // Kasus tepi: tidak ada hasil yang cocok
  if (hasilPencarian.length === 0) {
    console.log(
      `Produk dengan kata kunci "${kataKunci}" dan filter yang dipilih tidak ditemukan.`
    );
    return;
  }

  // Tampilkan jumlah hasil dan detail tiap produk yang ditemukan
  console.log(`\nDitemukan ${hasilPencarian.length} produk:`);

  for (const p of hasilPencarian) {
    console.log("----------------------------------------");
    // Cetak detail tiap produk hasil pencarian
    tampilDetailProduk(p);
  }

  console.log("========================================");
}

// ---------- 9. MENU UTAMA ----------

// Menjalankan menu utama secara berulang sampai pengguna memilih Keluar (void)
function menuUtama(): void {
  // Penanda loop: false berarti program berhenti
  let berjalan: boolean = true;

  // Ulangi tampilan menu selama program masih berjalan
  while (berjalan) {
    tampilMenu();

    // Baca pilihan menu dari pengguna
    const input: string = readlineSync.question("Pilih menu (1-7): ");

    // Input tidak valid: tampilkan pesan lalu ulangi menu
    if (!validasiPilihanMenu(input)) {
      console.log("Pilihan menu tidak valid! Masukkan angka 1-7.");
      continue;
    }

    // Jalankan fitur sesuai pilihan menu
    switch (Number(input)) {
      case 1:
        tambahProduk(); // Create
        break;

      case 2:
        tampilSemuaProduk(); // Read semua
        break;

      case 3:
        tampilProdukById(); // Read by ID
        break;

      case 4:
        ubahProduk(); // Update
        break;

      case 5:
        hapusProduk(); // Delete
        break;

      case 6:
        cariProduk(); // Search
        break;

      case 7:
        berjalan = false; // Keluar: hentikan loop
        break;

      default:
        console.log("Pilihan menu tidak valid!");
        break;
    }
  }

  console.log("\nTerima kasih telah menggunakan Kantin-Vokasi. Sampai jumpa!");
}

// ---------- 10. JALANKAN PROGRAM ----------

// Titik awal program: panggil menu utama
menuUtama();
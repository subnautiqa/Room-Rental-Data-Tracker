require("dotenv").config();
const db         = require("./src/db");
const Kos        = require("./src/models/Kos");
const Kamar      = require("./src/models/Kamar");
const Penyewa    = require("./src/models/Penyewa");
const Kontrak    = require("./src/models/Kontrak");
const Pembayaran = require("./src/models/Pembayaran");

const seed = async () => {
  await db.connect();

  // Bersihkan data lama
  await Promise.all([
    Kos.deleteMany(),
    Kamar.deleteMany(),
    Penyewa.deleteMany(),
    Kontrak.deleteMany(),
    Pembayaran.deleteMany(),
  ]);
  console.log("Data lama dihapus.");

  // === KOS ===
  const kos = await Kos.create({
    nama_kos: "Kos Melati",
    alamat: "Jl. Mawar No. 10, Bandung",
    deskripsi: "Kos nyaman dekat kampus, ada WiFi dan laundry",
  });
  console.log(`Kos dibuat: ${kos.nama_kos}`);

  // === KAMAR ===
  const [kamar101, kamar102, kamar103] = await Kamar.insertMany([
    { nomor_kamar: "101", tipe: "Standar",  harga: 800000,  status: "terisi",   kosId: kos._id },
    { nomor_kamar: "102", tipe: "Standar",  harga: 800000,  status: "tersedia", kosId: kos._id },
    { nomor_kamar: "103", tipe: "Premium",  harga: 1200000, status: "terisi",   kosId: kos._id },
  ]);
  console.log("Kamar dibuat: 101, 102, 103");

  // === PENYEWA ===
  const [budi, siti] = await Penyewa.insertMany([
    { nama: "Budi Santoso",  no_hp: "081234567890", email: "budi@email.com",  ktpId: "3201010101010001" },
    { nama: "Siti Rahayu",   no_hp: "082345678901", email: "siti@email.com",  ktpId: "3201010101010002" },
  ]);
  console.log("Penyewa dibuat: Budi, Siti");

  // === KONTRAK ===
  const [kontrakBudi, kontrakSiti] = await Kontrak.insertMany([
    {
      penyewaId:  budi._id,
      kamarId:    kamar101._id,
      tgl_masuk:  new Date("2025-01-01"),
      tgl_keluar: new Date("2025-12-31"),
      status:     "aktif",
    },
    {
      penyewaId:  siti._id,
      kamarId:    kamar103._id,
      tgl_masuk:  new Date("2025-03-01"),
      tgl_keluar: new Date("2025-08-31"),
      status:     "aktif",
    },
  ]);
  console.log("Kontrak dibuat: Budi (kamar 101), Siti (kamar 103)");

  // === PEMBAYARAN ===
  await Pembayaran.insertMany([
    // Budi - Januari lunas, Februari lunas, Maret belum
    { kontrakId: kontrakBudi._id, bulan: "Januari 2025",  jumlah: 800000,  status: "lunas", tgl_bayar: new Date("2025-01-05") },
    { kontrakId: kontrakBudi._id, bulan: "Februari 2025", jumlah: 800000,  status: "lunas", tgl_bayar: new Date("2025-02-03") },
    { kontrakId: kontrakBudi._id, bulan: "Maret 2025",    jumlah: 800000,  status: "belum", tgl_bayar: null },
    // Siti - Maret lunas, April belum
    { kontrakId: kontrakSiti._id, bulan: "Maret 2025",    jumlah: 1200000, status: "lunas", tgl_bayar: new Date("2025-03-02") },
    { kontrakId: kontrakSiti._id, bulan: "April 2025",    jumlah: 1200000, status: "belum", tgl_bayar: null },
  ]);
  console.log("Pembayaran dibuat: 5 data (campuran lunas & belum)");

  console.log("\nSeed selesai! Semua data demo berhasil dimasukkan.");
  await db.disconnect();
};

seed().catch((err) => {
  console.error("Seed gagal:", err.message);
  process.exit(1);
});

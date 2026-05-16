const kontrakRepo  = require("../repositories/kontrakRepository");
const penyewaRepo  = require("../repositories/penyewaRepository");
const kamarRepo    = require("../repositories/kamarRepository");
const { prompt }   = require("../helpers/prompt");

const lihatSemuaKontrak = async () => {
  const data = await kontrakRepo.getAll();
  if (data.length === 0) return console.log("Belum ada data kontrak.");
  data.forEach((k) => {
    console.log(`\nKontrak ID: ${k._id}`);
    console.log(`  Penyewa    : ${k.penyewaId?.nama || "-"}`);
    console.log(`  Kamar      : ${k.kamarId?.nomor_kamar || "-"} (${k.kamarId?.tipe || "-"})`);
    console.log(`  Tgl Masuk  : ${k.tgl_masuk.toLocaleDateString("id-ID")}`);
    console.log(`  Tgl Keluar : ${k.tgl_keluar.toLocaleDateString("id-ID")}`);
    console.log(`  Status     : ${k.status}`);
  });
};

const tambahKontrak = async () => {
  const penyewa = await penyewaRepo.getAll();
  const kamar   = await kamarRepo.getAll();

  if (penyewa.length === 0) return console.log("Belum ada penyewa. Tambah penyewa dulu.");
  if (kamar.length === 0)   return console.log("Belum ada kamar. Tambah kamar dulu.");

  console.log("\nDaftar Penyewa:");
  penyewa.forEach((p) => console.log(`  ${p.nama} (${p._id})`));

  console.log("\nDaftar Kamar Tersedia:");
  kamar
    .filter((k) => k.status === "tersedia")
    .forEach((k) => console.log(`  Kamar ${k.nomor_kamar} - ${k.tipe} (${k._id})`));

  const penyewaId  = await prompt("\nMasukkan ID penyewa  : ");
  const kamarId    = await prompt("Masukkan ID kamar    : ");
  const tgl_masuk  = await prompt("Tanggal masuk (YYYY-MM-DD)  : ");
  const tgl_keluar = await prompt("Tanggal keluar (YYYY-MM-DD) : ");

  const kontrak = await kontrakRepo.create({ penyewaId, kamarId, tgl_masuk, tgl_keluar });

  // Update status kamar menjadi terisi
  await kamarRepo.update(kamarId, { status: "terisi" });

  console.log(`\nKontrak berhasil dibuat. ID: ${kontrak._id}`);
};

const updateKontrak = async () => {
  await lihatSemuaKontrak();
  const id     = await prompt("\nMasukkan ID kontrak yang ingin diupdate: ");
  const status = await prompt("Status baru (aktif/selesai, kosongkan jika tidak diubah): ");

  const payload = {};
  if (status) payload.status = status;

  const updated = await kontrakRepo.update(id, payload);
  if (!updated) return console.log("Kontrak tidak ditemukan.");

  // Jika kontrak selesai, bebaskan kamar
  if (status === "selesai") {
    await kamarRepo.update(updated.kamarId, { status: "tersedia" });
    console.log("Status kamar diubah kembali menjadi tersedia.");
  }

  console.log(`Kontrak berhasil diupdate.`);
};

const hapusKontrak = async () => {
  await lihatSemuaKontrak();
  const id = await prompt("\nMasukkan ID kontrak yang ingin dihapus: ");
  const deleted = await kontrakRepo.remove(id);
  if (!deleted) return console.log("Kontrak tidak ditemukan.");
  console.log(`Kontrak berhasil dihapus.`);
};

const menuKontrak = async () => {
  let lanjut = true;
  while (lanjut) {
    console.log("\n===== MENU KONTRAK =====");
    console.log("1. Lihat semua kontrak");
    console.log("2. Buat kontrak baru");
    console.log("3. Update kontrak");
    console.log("4. Hapus kontrak");
    console.log("0. Kembali");

    const pilihan = await prompt("Pilih menu: ");
    switch (pilihan.trim()) {
      case "1": await lihatSemuaKontrak(); break;
      case "2": await tambahKontrak();     break;
      case "3": await updateKontrak();     break;
      case "4": await hapusKontrak();      break;
      case "0": lanjut = false;            break;
      default:  console.log("Pilihan tidak valid.");
    }
  }
};

module.exports = { menuKontrak };

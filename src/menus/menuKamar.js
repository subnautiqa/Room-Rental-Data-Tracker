const kamarRepo = require("../repositories/kamarRepository");
const kosRepo   = require("../repositories/kosRepository");
const { prompt } = require("../helpers/prompt");

const lihatSemuaKamar = async () => {
  const data = await kamarRepo.getAll();
  if (data.length === 0) return console.log("Belum ada data kamar.");
  data.forEach((k) => {
    console.log(`\nKamar ${k.nomor_kamar} - ${k.tipe}`);
    console.log(`  Harga  : Rp ${k.harga.toLocaleString("id-ID")}`);
    console.log(`  Status : ${k.status}`);
    console.log(`  Kos    : ${k.kosId?.nama_kos || "-"}`);
    console.log(`  ID     : ${k._id}`);
  });
};

const tambahKamar = async () => {
  const kos = await kosRepo.getAll();
  if (kos.length === 0) return console.log("Belum ada kos. Tambah kos dulu.");

  console.log("\nDaftar Kos:");
  kos.forEach((k, i) => console.log(`  [${i + 1}] ${k.nama_kos} (${k._id})`));

  const kosId       = await prompt("Masukkan ID kos       : ");
  const nomor_kamar = await prompt("Nomor kamar           : ");
  const tipe        = await prompt("Tipe kamar            : ");
  const harga       = await prompt("Harga per bulan (Rp)  : ");

  const kamar = await kamarRepo.create({ kosId, nomor_kamar, tipe, harga: Number(harga) });
  console.log(`\nKamar ${kamar.nomor_kamar} berhasil ditambahkan. ID: ${kamar._id}`);
};

const updateKamar = async () => {
  await lihatSemuaKamar();
  const id     = await prompt("\nMasukkan ID kamar yang ingin diupdate: ");
  const status = await prompt("Status baru (tersedia/terisi, kosongkan jika tidak diubah): ");
  const harga  = await prompt("Harga baru (kosongkan jika tidak diubah): ");

  const payload = {};
  if (status) payload.status = status;
  if (harga)  payload.harga  = Number(harga);

  const updated = await kamarRepo.update(id, payload);
  if (!updated) return console.log("Kamar tidak ditemukan.");
  console.log(`Kamar ${updated.nomor_kamar} berhasil diupdate.`);
};

const hapusKamar = async () => {
  await lihatSemuaKamar();
  const id = await prompt("\nMasukkan ID kamar yang ingin dihapus: ");
  const deleted = await kamarRepo.remove(id);
  if (!deleted) return console.log("Kamar tidak ditemukan.");
  console.log(`Kamar ${deleted.nomor_kamar} berhasil dihapus.`);
};

const menuKamar = async () => {
  let lanjut = true;
  while (lanjut) {
    console.log("\n===== MENU KAMAR =====");
    console.log("1. Lihat semua kamar");
    console.log("2. Tambah kamar");
    console.log("3. Update kamar");
    console.log("4. Hapus kamar");
    console.log("0. Kembali");

    const pilihan = await prompt("Pilih menu: ");
    switch (pilihan.trim()) {
      case "1": await lihatSemuaKamar(); break;
      case "2": await tambahKamar();     break;
      case "3": await updateKamar();     break;
      case "4": await hapusKamar();      break;
      case "0": lanjut = false;          break;
      default:  console.log("Pilihan tidak valid.");
    }
  }
};

module.exports = { menuKamar };

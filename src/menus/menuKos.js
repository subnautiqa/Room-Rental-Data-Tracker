const kosRepo = require("../repositories/kosRepository");
const { prompt } = require("../helpers/prompt");

const lihatSemuaKos = async () => {
  const data = await kosRepo.getAll();
  if (data.length === 0) return console.log("Belum ada data kos.");
  data.forEach((k, i) => {
    console.log(`\n[${i + 1}] ${k.nama_kos}`);
    console.log(`    Alamat : ${k.alamat}`);
    console.log(`    Desk.  : ${k.deskripsi || "-"}`);
    console.log(`    ID     : ${k._id}`);
  });
};

const tambahKos = async () => {
  const nama_kos  = await prompt("Nama kos     : ");
  const alamat    = await prompt("Alamat       : ");
  const deskripsi = await prompt("Deskripsi    : ");
  const kos = await kosRepo.create({ nama_kos, alamat, deskripsi });
  console.log(`\nKos "${kos.nama_kos}" berhasil ditambahkan. ID: ${kos._id}`);
};

const updateKos = async () => {
  await lihatSemuaKos();
  const id        = await prompt("\nMasukkan ID kos yang ingin diupdate: ");
  const nama_kos  = await prompt("Nama baru (kosongkan jika tidak diubah): ");
  const alamat    = await prompt("Alamat baru (kosongkan jika tidak diubah): ");
  const deskripsi = await prompt("Deskripsi baru (kosongkan jika tidak diubah): ");

  const payload = {};
  if (nama_kos)  payload.nama_kos  = nama_kos;
  if (alamat)    payload.alamat    = alamat;
  if (deskripsi) payload.deskripsi = deskripsi;

  const updated = await kosRepo.update(id, payload);
  if (!updated) return console.log("Kos tidak ditemukan.");
  console.log(`Kos berhasil diupdate: ${updated.nama_kos}`);
};

const hapusKos = async () => {
  await lihatSemuaKos();
  const id = await prompt("\nMasukkan ID kos yang ingin dihapus: ");
  const deleted = await kosRepo.remove(id);
  if (!deleted) return console.log("Kos tidak ditemukan.");
  console.log(`Kos "${deleted.nama_kos}" berhasil dihapus.`);
};

const menuKos = async () => {
  let lanjut = true;
  while (lanjut) {
    console.log("\n===== MENU KOS =====");
    console.log("1. Lihat semua kos");
    console.log("2. Tambah kos");
    console.log("3. Update kos");
    console.log("4. Hapus kos");
    console.log("0. Kembali");

    const pilihan = await prompt("Pilih menu: ");
    switch (pilihan.trim()) {
      case "1": await lihatSemuaKos(); break;
      case "2": await tambahKos();     break;
      case "3": await updateKos();     break;
      case "4": await hapusKos();      break;
      case "0": lanjut = false;        break;
      default:  console.log("Pilihan tidak valid.");
    }
  }
};

module.exports = { menuKos };

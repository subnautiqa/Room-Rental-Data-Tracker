const penyewaRepo = require("../repositories/penyewaRepository");
const { prompt }  = require("../helpers/prompt");

const lihatSemuaPenyewa = async () => {
  const data = await penyewaRepo.getAll();
  if (data.length === 0) return console.log("Belum ada data penyewa.");
  data.forEach((p) => {
    console.log(`\n${p.nama}`);
    console.log(`  No HP  : ${p.no_hp}`);
    console.log(`  Email  : ${p.email}`);
    console.log(`  KTP    : ${p.ktpId}`);
    console.log(`  ID     : ${p._id}`);
  });
};

const tambahPenyewa = async () => {
  const nama  = await prompt("Nama lengkap  : ");
  const no_hp = await prompt("No HP         : ");
  const email = await prompt("Email         : ");
  const ktpId = await prompt("No KTP        : ");
  const penyewa = await penyewaRepo.create({ nama, no_hp, email, ktpId });
  console.log(`\nPenyewa "${penyewa.nama}" berhasil ditambahkan. ID: ${penyewa._id}`);
};

const updatePenyewa = async () => {
  await lihatSemuaPenyewa();
  const id    = await prompt("\nMasukkan ID penyewa yang ingin diupdate: ");
  const nama  = await prompt("Nama baru (kosongkan jika tidak diubah): ");
  const no_hp = await prompt("No HP baru (kosongkan jika tidak diubah): ");
  const email = await prompt("Email baru (kosongkan jika tidak diubah): ");

  const payload = {};
  if (nama)  payload.nama  = nama;
  if (no_hp) payload.no_hp = no_hp;
  if (email) payload.email = email;

  const updated = await penyewaRepo.update(id, payload);
  if (!updated) return console.log("Penyewa tidak ditemukan.");
  console.log(`Penyewa "${updated.nama}" berhasil diupdate.`);
};

const hapusPenyewa = async () => {
  await lihatSemuaPenyewa();
  const id = await prompt("\nMasukkan ID penyewa yang ingin dihapus: ");
  const deleted = await penyewaRepo.remove(id);
  if (!deleted) return console.log("Penyewa tidak ditemukan.");
  console.log(`Penyewa "${deleted.nama}" berhasil dihapus.`);
};

const menuPenyewa = async () => {
  let lanjut = true;
  while (lanjut) {
    console.log("\n===== MENU PENYEWA =====");
    console.log("1. Lihat semua penyewa");
    console.log("2. Tambah penyewa");
    console.log("3. Update penyewa");
    console.log("4. Hapus penyewa");
    console.log("0. Kembali");

    const pilihan = await prompt("Pilih menu: ");
    switch (pilihan.trim()) {
      case "1": await lihatSemuaPenyewa(); break;
      case "2": await tambahPenyewa();     break;
      case "3": await updatePenyewa();     break;
      case "4": await hapusPenyewa();      break;
      case "0": lanjut = false;            break;
      default:  console.log("Pilihan tidak valid.");
    }
  }
};

module.exports = { menuPenyewa };

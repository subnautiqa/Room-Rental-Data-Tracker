const pembayaranRepo = require("../repositories/pembayaranRepository");
const kontrakRepo    = require("../repositories/kontrakRepository");
const { prompt }     = require("../helpers/prompt");

const lihatSemuaPembayaran = async () => {
  const data = await pembayaranRepo.getAll();
  if (data.length === 0) return console.log("Belum ada data pembayaran.");
  data.forEach((p) => {
    const penyewa = p.kontrakId?.penyewaId?.nama   || "-";
    const kamar   = p.kontrakId?.kamarId?.nomor_kamar || "-";
    console.log(`\nPembayaran ID: ${p._id}`);
    console.log(`  Penyewa  : ${penyewa} | Kamar ${kamar}`);
    console.log(`  Bulan    : ${p.bulan}`);
    console.log(`  Jumlah   : Rp ${p.jumlah.toLocaleString("id-ID")}`);
    console.log(`  Tgl Bayar: ${p.tgl_bayar ? p.tgl_bayar.toLocaleDateString("id-ID") : "-"}`);
    console.log(`  Status   : ${p.status}`);
  });
};

const tambahPembayaran = async () => {
  const kontraks = await kontrakRepo.getAll();
  if (kontraks.length === 0) return console.log("Belum ada kontrak.");

  console.log("\nDaftar Kontrak Aktif:");
  kontraks
    .filter((k) => k.status === "aktif")
    .forEach((k) =>
      console.log(`  ${k.penyewaId?.nama} - Kamar ${k.kamarId?.nomor_kamar} (${k._id})`)
    );

  const kontrakId = await prompt("\nMasukkan ID kontrak : ");
  const bulan     = await prompt("Bulan (cth: Januari 2025) : ");
  const jumlah    = await prompt("Jumlah (Rp)               : ");

  const pembayaran = await pembayaranRepo.create({
    kontrakId,
    bulan,
    jumlah: Number(jumlah),
  });
  console.log(`\nPembayaran berhasil dibuat. ID: ${pembayaran._id}`);
};

const updatePembayaran = async () => {
  await lihatSemuaPembayaran();
  const id     = await prompt("\nMasukkan ID pembayaran yang ingin diupdate: ");
  const status = await prompt("Status baru (lunas/belum, kosongkan jika tidak diubah): ");

  const payload = {};
  if (status) {
    payload.status    = status;
    payload.tgl_bayar = status === "lunas" ? new Date() : null;
  }

  const updated = await pembayaranRepo.update(id, payload);
  if (!updated) return console.log("Pembayaran tidak ditemukan.");
  console.log(`Pembayaran berhasil diupdate. Status: ${updated.status}`);
};

const hapusPembayaran = async () => {
  await lihatSemuaPembayaran();
  const id = await prompt("\nMasukkan ID pembayaran yang ingin dihapus: ");
  const deleted = await pembayaranRepo.remove(id);
  if (!deleted) return console.log("Pembayaran tidak ditemukan.");
  console.log(`Pembayaran berhasil dihapus.`);
};

const menuPembayaran = async () => {
  let lanjut = true;
  while (lanjut) {
    console.log("\n===== MENU PEMBAYARAN =====");
    console.log("1. Lihat semua pembayaran");
    console.log("2. Tambah pembayaran");
    console.log("3. Update pembayaran (tandai lunas)");
    console.log("4. Hapus pembayaran");
    console.log("0. Kembali");

    const pilihan = await prompt("Pilih menu: ");
    switch (pilihan.trim()) {
      case "1": await lihatSemuaPembayaran(); break;
      case "2": await tambahPembayaran();     break;
      case "3": await updatePembayaran();     break;
      case "4": await hapusPembayaran();      break;
      case "0": lanjut = false;               break;
      default:  console.log("Pilihan tidak valid.");
    }
  }
};

module.exports = { menuPembayaran };

require("dotenv").config();
const db              = require("./src/db");
const { prompt, close } = require("./src/helpers/prompt");
const { menuKos }       = require("./src/menus/menuKos");
const { menuKamar }     = require("./src/menus/menuKamar");
const { menuPenyewa }   = require("./src/menus/menuPenyewa");
const { menuKontrak }   = require("./src/menus/menuKontrak");
const { menuPembayaran }= require("./src/menus/menuPembayaran");

const mainMenu = async () => {
  let lanjut = true;
  while (lanjut) {
    console.log("\n========================================");
    console.log("   SISTEM MANAJEMEN KOS-KOSAN");
    console.log("========================================");
    console.log("1. Kelola Kos");
    console.log("2. Kelola Kamar");
    console.log("3. Kelola Penyewa");
    console.log("4. Kelola Kontrak");
    console.log("5. Kelola Pembayaran");
    console.log("0. Keluar");

    const pilihan = await prompt("Pilih menu: ");
    switch (pilihan.trim()) {
      case "1": await menuKos();        break;
      case "2": await menuKamar();      break;
      case "3": await menuPenyewa();    break;
      case "4": await menuKontrak();    break;
      case "5": await menuPembayaran(); break;
      case "0": lanjut = false;         break;
      default:  console.log("Pilihan tidak valid.");
    }
  }
};

const main = async () => {
  try {
    await db.connect();
    await mainMenu();
  } catch (err) {
    console.error("Error:", err.message);
  } finally {
    close();
    await db.disconnect();
    console.log("\nSampai jumpa!");
  }
};

main();

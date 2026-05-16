const mongoose = require("mongoose");

const pembayaranSchema = new mongoose.Schema(
  {
    kontrakId: { type: mongoose.Schema.Types.ObjectId, ref: "Kontrak", required: true },
    bulan:     { type: String, required: true, trim: true },  // contoh: "Januari 2025"
    jumlah:    { type: Number, required: true, min: 0 },
    tgl_bayar: { type: Date, default: null },
    status:    { type: String, enum: ["lunas", "belum"], default: "belum" },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Pembayaran", pembayaranSchema);

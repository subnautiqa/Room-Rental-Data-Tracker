const mongoose = require("mongoose");

const kamarSchema = new mongoose.Schema(
  {
    nomor_kamar: { type: String, required: true, trim: true },
    tipe:        { type: String, required: true, trim: true },
    harga:       { type: Number, required: true, min: 0 },
    status:      { type: String, enum: ["tersedia", "terisi"], default: "tersedia" },
    kosId:       { type: mongoose.Schema.Types.ObjectId, ref: "Kos", required: true },
  },
  { timestamps: true }
);

kamarSchema.index({ kosId: 1, nomor_kamar: 1 }, { unique: true });

module.exports = mongoose.model("Kamar", kamarSchema);

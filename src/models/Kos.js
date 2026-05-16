const mongoose = require("mongoose");

const kosSchema = new mongoose.Schema(
  {
    nama_kos: { type: String, required: true, trim: true },
    alamat:   { type: String, required: true, trim: true },
    deskripsi:{ type: String, default: "", trim: true },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Kos", kosSchema);

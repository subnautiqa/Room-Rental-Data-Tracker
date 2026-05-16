const mongoose = require("mongoose");

const penyewaSchema = new mongoose.Schema(
  {
    nama:  { type: String, required: true, trim: true },
    no_hp: { type: String, required: true, trim: true },
    email: { type: String, required: true, trim: true, lowercase: true },
    ktpId: { type: String, required: true, trim: true, unique: true },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Penyewa", penyewaSchema);

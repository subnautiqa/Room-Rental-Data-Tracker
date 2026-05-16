const mongoose = require("mongoose");

const kontrakSchema = new mongoose.Schema(
  {
    penyewaId: { type: mongoose.Schema.Types.ObjectId, ref: "Penyewa", required: true },
    kamarId:   { type: mongoose.Schema.Types.ObjectId, ref: "Kamar",   required: true },
    tgl_masuk: { type: Date, required: true },
    tgl_keluar:{ type: Date, required: true },
    status:    { type: String, enum: ["aktif", "selesai"], default: "aktif" },
  },
  { timestamps: true }
);

kontrakSchema.pre("validate", function (next) {
  if (this.tgl_masuk && this.tgl_keluar && this.tgl_keluar <= this.tgl_masuk) {
    next(new Error("Tanggal keluar harus setelah tanggal masuk."));
    return;
  }
  next();
});

module.exports = mongoose.model("Kontrak", kontrakSchema);

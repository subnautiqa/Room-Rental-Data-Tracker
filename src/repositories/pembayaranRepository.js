const Pembayaran = require("../models/Pembayaran");

const getAll  = () =>
  Pembayaran.find()
    .populate({
      path: "kontrakId",
      populate: [
        { path: "penyewaId", select: "nama" },
        { path: "kamarId",   select: "nomor_kamar" },
      ],
    });

const getById = (id) =>
  Pembayaran.findById(id)
    .populate({
      path: "kontrakId",
      populate: [
        { path: "penyewaId", select: "nama" },
        { path: "kamarId",   select: "nomor_kamar" },
      ],
    });

const create  = (data)     => Pembayaran.create(data);
const update  = (id, data) => Pembayaran.findByIdAndUpdate(id, data, { new: true });
const remove  = (id)       => Pembayaran.findByIdAndDelete(id);

module.exports = { getAll, getById, create, update, remove };

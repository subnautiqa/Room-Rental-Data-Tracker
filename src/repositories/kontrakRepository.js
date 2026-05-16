const Kontrak = require("../models/Kontrak");

const getAll  = () =>
  Kontrak.find()
    .populate("penyewaId", "nama")
    .populate("kamarId", "nomor_kamar tipe");

const getById = (id) =>
  Kontrak.findById(id)
    .populate("penyewaId", "nama")
    .populate("kamarId", "nomor_kamar tipe");

const create  = (data)     => Kontrak.create(data);
const update  = (id, data) => Kontrak.findByIdAndUpdate(id, data, { new: true });
const remove  = (id)       => Kontrak.findByIdAndDelete(id);

module.exports = { getAll, getById, create, update, remove };

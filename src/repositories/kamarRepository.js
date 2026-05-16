const Kamar = require("../models/Kamar");

const getAll        = ()           => Kamar.find().populate("kosId", "nama_kos");
const getById       = (id)         => Kamar.findById(id).populate("kosId", "nama_kos");
const getByKos      = (kosId)      => Kamar.find({ kosId }).populate("kosId", "nama_kos");
const create        = (data)       => Kamar.create(data);
const update        = (id, data)   => Kamar.findByIdAndUpdate(id, data, { new: true });
const remove        = (id)         => Kamar.findByIdAndDelete(id);

module.exports = { getAll, getById, getByKos, create, update, remove };

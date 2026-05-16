const Penyewa = require("../models/Penyewa");

const getAll    = ()           => Penyewa.find();
const getById   = (id)         => Penyewa.findById(id);
const create    = (data)       => Penyewa.create(data);
const update    = (id, data)   => Penyewa.findByIdAndUpdate(id, data, { new: true });
const remove    = (id)         => Penyewa.findByIdAndDelete(id);

module.exports = { getAll, getById, create, update, remove };

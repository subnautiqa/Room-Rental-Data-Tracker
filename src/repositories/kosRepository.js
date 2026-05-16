const Kos = require("../models/Kos");

const getAll    = ()           => Kos.find();
const getById   = (id)         => Kos.findById(id);
const create    = (data)       => Kos.create(data);
const update    = (id, data)   => Kos.findByIdAndUpdate(id, data, { new: true });
const remove    = (id)         => Kos.findByIdAndDelete(id);

module.exports = { getAll, getById, create, update, remove };

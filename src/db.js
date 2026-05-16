const mongoose = require("mongoose");

const connect = async () => {
  if (!process.env.MONGO_URI) {
    throw new Error("MONGO_URI belum diisi di file .env");
  }
  await mongoose.connect(process.env.MONGO_URI);
  console.log("Terhubung ke MongoDB");
};

const disconnect = async () => {
  await mongoose.disconnect();
};

module.exports = { connect, disconnect };

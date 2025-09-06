const mongoose = require("mongoose");

const connectDB = async () => {
  await mongoose.connect(
    "mongodb+srv://DevTinder:Abes1%40DevTinder@devtinder.x6d4rot.mongodb.net/devtinder"
  );
};
module.exports = connectDB;

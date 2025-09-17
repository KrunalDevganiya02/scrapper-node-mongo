const mongose = require("mongoose");

const connectDB = async () => {
  try {
    await mongose.connect(process.env.DATABASE_URL);
    console.log("db connected");
  } catch (error) {
    console.log("error while connection db");
  }
};

module.exports = connectDB;

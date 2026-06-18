const mongoose = require("mongoose");


const connectDB = async () => {
  try {
    const dbURI =
      process.env.MONGO_URI || "mongodb://127.0.0.1:27017/campusconnect";

    const conn = await mongoose.connect(dbURI);
    console.log("mongodb Connection successful");
  } catch (error) {
    console.error(`MONGODB CONNECTION ATTEMPT FAILED: ${error.message}`);
    process.exit(1);
  }
};

module.exports = connectDB;

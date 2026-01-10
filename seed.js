const mongoose = require("mongoose");
const Listing = require("./models/listing");
const { data } = require("./init/data");

const MONGO_URL = "mongodb://127.0.0.1:27017/project1";

async function seedDB() {
  await mongoose.connect(MONGO_URL);
  console.log("DB connected");

  await Listing.deleteMany({});
  console.log("Old listings removed");

  await Listing.insertMany(data);
  console.log("New listings inserted");

  mongoose.connection.close();
}

seedDB();

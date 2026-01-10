const mongoose = require("mongoose");
const initData = require("./data.js");
const Listing = require("../models/listing.js");
const User = require("../models/user");
const MONGO_URL = "mongodb://127.0.0.1:27017/project1";

main()
  .then(() =>{
    console.log("connected to DB");    
    })
    .catch((err) => {
        console.log(err);
    });

async function main(){
    await mongoose.connect(MONGO_URL);
}
/*const initDB = async () => {
    await Listing.deleteMany({});
    initData.data = initData.data.map((obj) => ({
        ...obj,
         owner: "6957eec2fc588d05276754fe",
        }));
    await Listing.insertMany(initData.data);
    console.log("data was initialized");
};*/
const initDB = async () => {
  await Listing.deleteMany({});

  const listingsWithGeometry = initData.data.map((obj) => ({
    ...obj,
    owner: "6956f9e6961a53abd3cd1c6d", // keep this if course used it
    geometry: {
      type: "Point",
      coordinates: [77.2090, 28.6139], // TEMP coordinates (Delhi)
    },
  }));

  await Listing.insertMany(listingsWithGeometry);
  console.log("data was initialized");
};

initDB();






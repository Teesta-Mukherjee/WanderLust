const mongoose = require("mongoose");
const Review = require("./reviews.js");

const Schema = mongoose.Schema;

const ListingSchema = new Schema({
    title:{
      type: String,
      required: true,
    },
    description:String,

    image: {
    url: String,
    filename: String,
  },


   images: [
  {
    url: String,
    filename: String,
  }
],

     
    price:Number,

     capacity: {
  type: [Number],
  default:[],
  required: true,
  },
    location:String,
    country:String,

    category: {
  type: String,
  enum: ["healing", "adventure","party", "tradition"],
  required: true,
},
    geometry: {
    type: {
    type: String,
    enum: ["Point"],
    required: true,
  },
  coordinates: {
    type: [Number], // [longitude, latitude]
    required: true,
  },
},
   
visitCount: {
  type: Number,
  default: 0
},
avgRating: {
  type: Number,
  default: 0
},
reviewCount: {
  type: Number,
  default: 0
},

contact: {
  type: String,
  required: true,
},

    reviews:[
      {
        type: Schema.Types.ObjectId,
        ref: "Review",
      },
  ],
  owner:{
    type: Schema.Types.ObjectId,
    ref: "User",
  },
});

ListingSchema.post("findOneAndDelete", async (listing) => {
  if(listing ){
  await Review.deleteMany({_id: { $in: listing.reviews}
});
  }
});


const Listing = mongoose.model("Listing", ListingSchema);
module.exports = Listing;
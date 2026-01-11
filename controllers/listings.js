const isTouristFavourite = (listing) => {
  return listing.visitCount >= 5 && listing.reviewCount >= 10;
};

const isHiddenGem = (listing) => {
  return (
    listing.visitCount <= 2 &&
    listing.avgRating >= 4.5 &&
    listing.reviewCount >= 3
  );
};

const Listing = require("../models/listing");
const { geocodeLocation } = require("../utils/geocode");

 module.exports.index = async (req, res) => {
  const { category, minPrice, maxPrice, capacity, sort, popular, search } = req.query;

  let query = {};
  let sortOption = {};

  // CATEGORY
  if (category) {
    query.category = category;
  }

  // SEARCH
  if (search) {
    query.$or = [
      { location: { $regex: search, $options: "i" } },
      { country: { $regex: search, $options: "i" } },
      { title: { $regex: search, $options: "i" } }
    ];
  }

  // COUNTRY
  if (req.query.country) {
    query.country = {
      $regex: `^${req.query.country}$`,
      $options: "i"
    };
  }

  // PRICE
  if (minPrice || maxPrice) {
    query.price = {};
    if (minPrice) query.price.$gte = Number(minPrice);
    if (maxPrice) query.price.$lte = Number(maxPrice);
  }

  // CAPACITY (multi-capacity)
  if (capacity) {
    if (capacity === "4plus") {
      query.capacity = { $gte: 5 };
    } else {
      query.capacity = { $in: [Number(capacity)] };
    }
  }

  // SORT
  if (sort === "priceLow") sortOption.price = 1;
  if (sort === "priceHigh") sortOption.price = -1;

  // FETCH LISTINGS
  let listings = await Listing.find(query)
    .populate("reviews")
    .sort(sortOption);

  // POPULAR FILTERS (after fetch)
  if (popular === "tourist") {
    listings = listings.filter(isTouristFavourite);
  }

  if (popular === "hidden") {
    listings = listings.filter(isHiddenGem);
  }

  const countries = require("../utils/countries");

  res.render("listings/index", {
    listings,
    countries,
    category,
    minPrice,
    maxPrice,
    capacity,
    popular,
    search,
    query: req.query
  });
};


module.exports.renderNewForm =  (req,res) =>{
        res.render("listings/new.ejs", {
    MAP_API_KEY: process.env.MAP_API_KEY,
  });
    };
      module.exports.showListing = async (req, res) => {
  const { id } = req.params;

  const listing = await Listing.findById(id)
    .populate({
      path: "reviews",
      populate: { path: "author" },
    })
    .populate("owner");

  if (!listing) {
    req.flash("error", "Listing you requested for doesn't exist!");
    return res.redirect("/listings");
  }

  // CROWD SIGNAL: VISIT COUNT
  listing.visitCount += 1;
  await listing.save();

  res.render("listings/show", {
    listing,
    MAP_API_KEY: process.env.MAP_API_KEY,
  });
};

          module.exports.createListing = async (req, res) => {
           const data = req.body.listing;

if (Array.isArray(data.capacity)) {
  data.capacity = data.capacity.map(c => Number(c));
} else if (data.capacity) {
  data.capacity = [Number(data.capacity)];
}

const newListing = new Listing(data);

            newListing.owner = req.user._id;

  if (req.files && req.files.length > 0) {
  newListing.images = req.files.map(file => ({
    url: file.path,
    filename: file.filename,
  }));
}
//  Try map click first
let lat = req.body.listing.lat;
let lng = req.body.listing.lng;

// If user did NOT click map → auto-geocode from address
if (!lat || !lng) {
  const address = `${req.body.listing.location}, ${req.body.listing.country}`;
  const coords = await geocodeLocation(address);

  if (!coords) {
    req.flash("error", "Location not found. Please refine the address.");
    return res.redirect("/listings/new");
  }

  lat = coords.lat;
  lng = coords.lng;
}

// Save geometry (ALWAYS happens now)
newListing.geometry = {
  type: "Point",
  coordinates: [Number(lng), Number(lat)],
};
//  CROWD SCORE
  

  await newListing.save();

  req.flash("success", "New Listing Created!");
  res.redirect("/listings");
};


module.exports.renderEditForm =async (req,res) =>{
        let {id} = req.params;
        const listing = await Listing.findById(id); 
         if(!listing){
        req.flash("error","listing you requested for doesn't exists!");
         return res.redirect("/listings");      
      }
          res.render("listings/edit.ejs", {
  listing,
  MAP_API_KEY: process.env.MAP_API_KEY,
});

    };
      module.exports.updateListing = async (req, res) => {
        let { id } = req.params;
          if (req.body.listing.capacity) {
  if (Array.isArray(req.body.listing.capacity)) {
    req.body.listing.capacity = req.body.listing.capacity.map(c => Number(c));
  } else {
    req.body.listing.capacity = [Number(req.body.listing.capacity)];
  }
}
        let listing = await Listing.findByIdAndUpdate(
    id,
    req.body.listing,
    { new: true }
  );

  // UPDATE GEOMETRY FROM MAP (ADD THIS BLOCK)
  if (req.body.listing.lat && req.body.listing.lng) {
    listing.geometry = {
      type: "Point",
      coordinates: [
        Number(req.body.listing.lng),
        Number(req.body.listing.lat),
      ],
    };
  }

  // IF NEW IMAGES UPLOADED (if you have this)
  if (req.files && req.files.length > 0) {
    listing.images.push(
      ...req.files.map(file => ({
        url: file.path,
        filename: file.filename,
      }))
    );
  }

   if (req.body.deleteImages) {
    await Listing.findByIdAndUpdate(id, {
      $pull: {
        images: { filename: { $in: req.body.deleteImages } }
      }
    });
  }
  await listing.save(); 
    req.flash("success", "Listing Updated!");
    res.redirect(`/listings/${id}`);
};

module.exports.destroyListing = async (req, res) => {
        let { id } = req.params;
        let deletedListing = await Listing.findByIdAndDelete(id);
        console.log(deletedListing);
        req.flash("success", "Listing Deleted!");
        res.redirect("/listings");
    };



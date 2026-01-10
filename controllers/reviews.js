const Listing = require("../models/listing");
const Review = require("../models/reviews");

const updateListingRatings = async (listingId) => {
  const listing = await Listing.findById(listingId).populate("reviews");
  if (!listing) return;

  const reviewCount = listing.reviews.length;

  if (reviewCount === 0) {
    listing.reviewCount = 0;
    listing.avgRating = 0;
  } else {
    const sum = listing.reviews.reduce(
      (acc, r) => acc + r.rating,
      0
    );
    listing.reviewCount = reviewCount;
    listing.avgRating = sum / reviewCount;
  }

  await listing.save();
};

module.exports.createReview = async(req,res) =>{
        let listing =await Listing.findById(req.params.id);
        let newReview = new Review(req.body.review);
        newReview.author = req.user._id; 
        listing.reviews.push(newReview);

        await newReview.save();
await listing.save();

// 🔥 UPDATE CROWD DATA
await updateListingRatings(listing._id);

        req.flash("success", "New Review Created!");
         res.redirect(`/listings/${listing._id}`);
    }
module.exports.destroyReview = async(req, res) => {
        let {id, reviewId}= req.params;
        await Listing.findByIdAndUpdate(id, { $pull: { reviews: reviewId } });
await Review.findByIdAndDelete(reviewId);

// 🔥 UPDATE CROWD DATA
await updateListingRatings(id);

        req.flash("success", "Review Deleted!");
        res.redirect(`/listings/${id}`);
    };
    module.exports.renderEditReview = async (req, res) => {
  const { id, reviewId } = req.params;

  const review = await Review.findById(reviewId);
  if (!review) {
    req.flash("error", "Review not found");
    return res.redirect(`/listings/${id}`);
  }

  res.render("reviews/edit", { review, listingId: id });
};

module.exports.updateReview = async (req, res) => {
  const { id, reviewId } = req.params;

  await Review.findByIdAndUpdate(reviewId, req.body.review, {
    runValidators: true,
  });
       await updateListingRatings(id);
  req.flash("success", "Review updated!");
  res.redirect(`/listings/${id}`);
};

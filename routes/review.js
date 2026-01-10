const express = require("express");
const router = express.Router({mergeParams: true});
const wrapAsync= require("../utils/wrapAsync.js");
const ExpressError= require("../utils/ExpressError.js");
const Review = require("../models/reviews.js");
const Listing = require("../models/listing.js");
const{validateReview, isLoggedIn,isReviewAuthor} = require("../middleware.js");
const reviewController = require("../controllers/reviews.js");
const reviews = require("../controllers/reviews");
 //reviews
    //post route
    router.post(
    "/", 
    isLoggedIn,
    validateReview, 
    wrapAsync(reviewController.createReview)
);
//edit
    router.get(
  "/:reviewId/edit",
  isLoggedIn,
  isReviewAuthor,
  //wrapAsync(reviewController.renderEditForm)
  wrapAsync(reviews.renderEditReview)
);
    // UPDATE
router.put(
  "/:reviewId",
  isLoggedIn,
  isReviewAuthor,
  validateReview,
  //wrapAsync(reviewController.updateReview)
   wrapAsync(reviews.updateReview)
);

   //delete review route
   router.delete(
    "/:reviewId",
    isLoggedIn,
    isReviewAuthor,
    wrapAsync(reviewController.destroyReview)
) ;
 module.exports = router;
    
const express = require("express");
const router = express.Router({ mergeParams: true });//mergeParams-add krta h parent or child ke route ko
const wrapAsync = require("../utils/wrapAsync.js");
const ExpressError = require("../utils/ExpressError.js");
const Review = require("../models/review.js");
const Listing = require("../models/listing.js");//.. mtlb hm parent directory ke andr ja rhe h
const {validateReview,isLoggedIn, isReviewAuthor}=require("../middleware.js");

const reviewController = require("../controllers/reviews.js");

//Reviews ke andr
//Post Review Route
router.post("/",isLoggedIn,validateReview,wrapAsync(reviewController.createReview));

//Delete Review Route
router.delete(
   "/:reviewId",
   isLoggedIn,
   isReviewAuthor,
   wrapAsync(reviewController.destroyReview)
);

module.exports=router;
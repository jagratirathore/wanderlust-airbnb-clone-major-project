// const Listing = require("./models/listing");
// const Review = require("./models/review");
// const ExpressError = require("./utils/ExpressError.js");
// const {listingSchema,reviewSchema}=require("./schema.js");

// module.exports.isLoggedIn = (req, res, next) => {
//  if (!req.isAuthenticated()) {
//         req.session.redirectUrl = req.originalUrl;
//         req.flash("error", "You must be logged in!");
//         return res.redirect("/login");
//     }
//     next();
// };

// module.exports.saveRedirectUrl = (req, res, next) => {
//  if (req.session.redirectUrl) {
//         res.locals.redirectUrl = req.session.redirectUrl;
//     }
//     next();
// };

// module.exports.isOwner = async (req, res, next) => {
//  let { id } = req.params;
//  let listing = await Listing.findById(id);
//  if (!listing) {
//         req.flash("error", "Listing not found");
//         return res.redirect("/listings");
//     }
//  if (!listing.owner) {
//         req.flash("error", "You don't have permission to edit");
//         return res.redirect(`/listings/${id}`);
//     }
//  if (!listing.owner.equals(req.user._id)) {
//         req.flash("error", "You are not the owner of this listing");
//         return res.redirect(`/listings/${id}`);
//     }
//     next();
// };
 
// //joi(server side ke liye schema hota h)- to validate schemas(joi is a tool),joi identify krta h error server side ki kya kya missing h validations me(taaki koi bhi hopscotch/postman se nhi bhej de bina validation vala data)
// module.exports.validateListing = (req, res, next) => {
//   let {error} = listingSchema.validate(req.body);
//      if(error){
//       let errMsg = error.details.map((el)=>el.message).join(",");
//       throw new ExpressError(400,errMsg);
//      }else{
//       next();
//      }
// };


// //joi(server side ke liye schema hota h)- to validate schemas(joi is a tool),joi identify krta h error server side ki kya kya missing h validations me(taaki koi bhi hopscotch/postman se nhi bhej de bina validation vala data)
// module.exports.validateReview = (req, res, next) => {
//   let {error} = reviewSchema.validate(req.body);
//      if(error){
//       let errMsg = error.details.map((el)=>el.message).join(",");
//       throw new ExpressError(400,errMsg);
//      }else{
//       next();
//      }
// };

// module.exports.isReviewAuthor = async (req, res, next) => {
//  let { id,reviewId } = req.params;
//  let review = await Review.findById(reviewId);
//  if (!review) {
//         req.flash("error", "review not found");
//         return res.redirect("/listings");
//     }
//  if (!review.author) {
//         req.flash("error", "You don't have permission");
//         return res.redirect(`/listings/${id}`);
//     }
//  if (!review.author.equals(req.user._id)) {
//         req.flash("error", "You are not the author of this review");
//         return res.redirect(`/listings/${id}`);
//     }
//     next();
// };

const Listing = require("./models/listing");
const Review = require("./models/review");
const ExpressError = require("./utils/ExpressError.js");
const {listingSchema,reviewSchema}=require("./schema.js");

module.exports.isLoggedIn = (req, res, next) => {
 if (!req.isAuthenticated()) {
        req.session.redirectUrl = req.originalUrl;
        req.flash("error", "You must be logged in!");
        return res.redirect("/login");
    }
    next();
};

module.exports.saveRedirectUrl = (req, res, next) => {
 if (req.session.redirectUrl) {
        res.locals.redirectUrl = req.session.redirectUrl;
    }
    next();
};

module.exports.isOwner = async (req, res, next) => {
 let { id } = req.params;
 let listing = await Listing.findById(id);
 if (!listing) {
        req.flash("error", "Listing not found");
        return res.redirect("/listings");
    }
 if (!listing.owner) {
        req.flash("error", "You don't have permission to edit");
        return res.redirect(`/listings/${id}`);
    }
 if (!listing.owner.equals(req.user._id)) {
        req.flash("error", "You are not the owner of this listing");
        return res.redirect(`/listings/${id}`);
    }
    next();
};
 
//joi(server side ke liye schema hota h)- to validate schemas(joi is a tool),joi identify krta h error server side ki kya kya missing h validations me(taaki koi bhi hopscotch/postman se nhi bhej de bina validation vala data)
module.exports.validateListing = (req, res, next) => {
  let {error} = listingSchema.validate(req.body);
     if(error){
      let errMsg = error.details.map((el)=>el.message).join(",");
      throw new ExpressError(400,errMsg);
     }else{
      next();
     }
};


//joi(server side ke liye schema hota h)- to validate schemas(joi is a tool),joi identify krta h error server side ki kya kya missing h validations me(taaki koi bhi hopscotch/postman se nhi bhej de bina validation vala data)
module.exports.validateReview = (req, res, next) => {
  let {error} = reviewSchema.validate(req.body);
     if(error){
      let errMsg = error.details.map((el)=>el.message).join(",");
      throw new ExpressError(400,errMsg);
     }else{
      next();
     }
};

module.exports.isReviewAuthor = async (req, res, next) => {
 let { id,reviewId } = req.params;
 let review = await Review.findById(reviewId);
 if (!review) {
        req.flash("error", "review not found");
        return res.redirect("/listings");
    }
 if (!review.author) {
        req.flash("error", "You don't have permission");
        return res.redirect(`/listings/${id}`);
    }
 if (!review.author.equals(req.user._id)) {
        req.flash("error", "You are not the author of this review");
        return res.redirect(`/listings/${id}`);
    }
    next();
};
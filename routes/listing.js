const express = require("express");
const router = express.Router();
const wrapAsync = require("../utils/wrapAsync.js");
const Listing = require("../models/listing");//.. mtlb hm parent directory ke andr ja rhe h
const {isLoggedIn,isOwner,validateListing} = require("../middleware.js");

const listingController = require("../controllers/listings.js");
const multer = require('multer');//for sending image file
const {storage} = require("../cloudConfig.js");//cloudinary me store hogi files images ki
//const upload = multer({dest: 'uploads/'});//automatic upload folder create kr ke file ko uske andr rakhega multer(abhi folder save krnege baad me ja ke 3rd party cloud me save krnege)
const upload = multer({storage});//ab multer cloudinary me ja ke files save krvayega->kuch second baad listing ka data aayega ku ki parse krne me time lgati h cloudinary

//ab baar baar path("/") define krne ki jarurat nhi get or post dono aa jaaygei request,//Index Route+//Create Route
router.route("/")
.get(wrapAsync(listingController.index))
.post(isLoggedIn,
    upload.single('listing[image]'),
    validateListing,
    wrapAsync(listingController.createListing)
);
// SEARCH ROUTE
router.get("/search", async (req, res) => {

    let { country } = req.query;

    const allListings = await Listing.find({
        $or: [
            { country: { $regex: country, $options: "i" } },
            { location: { $regex: country, $options: "i" } }
        ]
    });

    res.render("listings/index.ejs", { allListings });

});

//filter route
router.get("/filter/:category", async (req, res) => {

    let { category } = req.params;

    const allListings = await Listing.find({ category });

    res.render("listings/index.ejs", { allListings });

});
   // res.send(req.file);//URL/link(file)jo cloudinary se aayega vo req.file ke andr h


//New Route(STATIC h)
router.get("/new",isLoggedIn,listingController.renderNewForm)

//ab baar baar path("/:id"),Show Route(DYNAMIC h)+//Update Route+//Delete Route
router.route("/:id")
.get(wrapAsync(listingController.showListing))
.put(isLoggedIn,
    isOwner,
    upload.single('listing[image]'),
   validateListing,
   wrapAsync(listingController.updateListing))
.delete(isLoggedIn,isOwner,wrapAsync(listingController.destroyListing));


//Edit Route
router.get("/:id/edit",isLoggedIn,isOwner,wrapAsync(listingController.renderEditForm));


module.exports = router; 

//work cloudinary:form(file)-backend(parse)-cloud(store)-URL/link(file),ab eshi link ko hm mongodb ke andr store krvayenge
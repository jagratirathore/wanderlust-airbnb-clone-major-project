const Listing = require("../models/listing");
const mbxGeocoding = require('@mapbox/mapbox-sdk/services/geocoding');
const mapToken = process.env.MAP_TOKEN;
const geocodingClient = mbxGeocoding({accessToken: mapToken});




module.exports.index = async(req,res)=>{
   const allListings = await Listing.find({});
   res.render("listings/index.ejs",{allListings});
}

module.exports.renderNewForm=(req,res)=>{
   res.render("listings/new.ejs");
}

module.exports.showListing = async(req,res)=>{
   let {id} = req.params;
   const listing = await Listing.findById(id)
   .populate({
      path:"reviews",
      populate:{
         path: "author"
      },
   })
   .populate("owner");//populate method hmko data la ke deta h jo  reviews id ke andr h (puri object print ho ke aati serf id nhi)
   if(!listing){//if listing ko delete kr diya to ye mess show hoga
     req.flash("error", "Listing you requested for does not exist!");
     return res.redirect("/listings");
   }
   console.log(listing);
   res.render("listings/show.ejs",{listing});
};

//forward geocoding ka code h
module.exports.createListing = async(req,res,next)=>{
 let response = await  geocodingClient
 .forwardGeocode({
   query: req.body.listing.location,
//   query: 'New Delhi, India',// coordinates: [ 77.252673, 28.548699 ] 
  limit: 1,//1 hi object aayegi es location ki
})
  .send();

  //res.send("done!");
  
   let url = req.file.path;
   let filename = req.file.filename;
   //console.log(url, "..", filename);
     const newListing = new Listing(req.body.listing);
     newListing.owner = req.user._id;
     newListing.image = {url, filename};

     newListing.geometry = response.body.features[0].geometry;//coordinates nikal aayenge(lon,lat) phit hm loaction nikal lenge es se map me

     let savedListing = await newListing.save();
     console.log(savedListing);
     
     req.flash("success", "New Listing Created!");//flash hoga kuch seconds ke liye or chla jayega vaps message redirect ke just bad
     res.redirect("/listings");
};
module.exports.createListing = async (req, res) => {

  const response = await geocodingClient.forwardGeocode({
    query: req.body.listing.location,
    limit: 1
  }).send();

  if (!response.body.features.length) {
    req.flash("error", "Location not found");
    return res.redirect("/listings");
  }

  const geo = response.body.features[0].geometry;

  const newListing = new Listing(req.body.listing);
  newListing.owner = req.user._id;
  newListing.image = {
    url: req.file.path,
    filename: req.file.filename
  };

  newListing.geometry = {
    type: "Point",
    coordinates: geo.coordinates
  };

  await newListing.save();

  req.flash("success", "Created!");
  res.redirect("/listings");
};


module.exports.renderEditForm = async(req,res)=>{
   let {id} = req.params;
   const listing = await Listing.findById(id);
    if(!listing){//if listing ko delete kr diya to ye mess show hoga
     req.flash("error", "Listing you requested for does not exist!");
      return res.redirect("/listings");
   }

   let originalImageUrl = listing.image.url;
   originalImageUrl = originalImageUrl.replace("/upload","/upload/h_300,w_250");//image ki quality gira rhe h hm edit page pe height ,width km kr ke

   res.render("listings/edit.ejs",{listing,originalImageUrl});
};

module.exports.updateListing = async (req,res)=>{
  let {id} = req.params;
  let listing = await Listing.findById(id);
   if (!listing || !listing.owner.equals(res.locals.currUser._id)) {
      req.flash("error", "You don't have permission to edit");
      return res.redirect(`/listings/${id}`);
  }   
   listing = await Listing.findByIdAndUpdate(
      id,
      {...req.body.listing},
      {new: true}
   
   );
   
   if(typeof req.file !== "undefined"){
   let url = req.file.path;
   let filename = req.file.filename;
   listing.image={url, filename};
   await listing.save();
   }
   req.flash("success", "Listing Updated!");//flash hoga kuch seconds ke liye or chla jayega vaps message redirect ke just bad
   res.redirect(`/listings/${id}`);
};


module.exports.destroyListing = async (req,res)=>{
   let {id} = req.params;
   let deletedListing = await Listing.findByIdAndDelete(id);
   console.log(deletedListing);
   req.flash("success", "Listing deleted!");//flash hoga kuch seconds ke liye or chla jayega vaps message redirect ke just bad
   return res.redirect("/listings");
};


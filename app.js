 if(process.env.NODE_ENV != "production"){//hoting/production ke time hm khi or hmari file rakhenge credetital vali .env
   require('dotenv').config();//dotenv file development phase me use krte production me nhi(kabhi github ya khi bhi upload krenge to .env ko nhi krenge esme credientials hote h important hmare,key value pair me) 
 }
 
 console.log(process.env.SECRET);//secret key .env ko access kr paate hm process se

const express = require("express");
const app = express();
const mongoose = require("mongoose");
const path = require("path");
const methodOverride = require("method-override");
const ejsMate = require("ejs-mate");//templates-layouts create krne me help krta h ye hmko,navbr hr page pe same hota h footer en sb ko baar baar bna ne ki jarurat nhi h -includes kr denge hm
const ExpressError = require("./utils/ExpressError.js");
const session = require("express-session");//it is middleware(tempearary store krta h data ) 
const MongoStore = require('connect-mongo').default;//online connect mongo
const flash = require("connect-flash");
const passport = require("passport");
const LocalStrategy = require("passport-local").Strategy;
const User = require("./models/user.js");

const listingRouter = require("./routes/listing.js");
const reviewRouter = require("./routes/review.js");
const userRouter = require("./routes/user.js");

//Mongo db ka url h ye database ka
//const MONGO_URL = "mongodb://127.0.0.1:27017/wanderlust";


//ye atlas-deploy kiya jo online project uske url h
const dbUrl = process.env.ATLASDB_URL;

main()
 .then(()=>{
    console.log("connected to DB");
 })
 .catch((err)=>{
    console.log(err);
 });

 async function main(){
    //await mongoose.connect(MONGO_URL);//mongo db_URL
    await mongoose.connect(dbUrl);//atlas db_URL
 }

 app.set("view engine","ejs");
 app.set("views",path.join(__dirname, "views"));
 app.use(express.urlencoded({extended: true}));
 app.use(methodOverride("_method"));
 app.engine("ejs",ejsMate);
 app.use(express.static(path.join(__dirname, "/public")));

//create for mongo-internet pe project deploy ke liye
const store = MongoStore.create({
   mongoUrl: dbUrl,
   crypto:{
      secret: process.env.SECRET,
   },
   touchAfter: 24 * 3600,//24hours me 3600 seconds hote h
});

store.on("error",(err)=>{
   console.log("ERROR in MONGO SESSION STORE", err);
});


//cookie session
const sessionOptions = {
   store,//mongo related information jo session ke vakt ja rhi h ab atlas me save hogi,(session mongo atlas ke andr 14 day tk expire nhi hoga nito phir login ,signup krna pdega hme)
    secret: process.env.SECRET, 
    resave:false, 
    saveUninitialized:false,
    cookie: {
       expires: Date.now() + 7 * 24 * 60 * 60 * 1000,//expire ho jaayegi ye cookie aaj se 1 week baad expire ho jaaye cookie to(+ 7days * 24hours * 60minutes * 60seconds *everysecond ke andr 1000mili seconds honge)
       maxAge: 7 * 24 * 60 * 60 * 1000,//sath expirey date bhi jaayegi-Session likha aayega,ek bar login kr diya to 7 days tk login krne ki jarurat nhi pdegi cookie borwser me save rhegi
       httpOnly: true,//for security purpose(ye data information ko save nhi rakhti h)
    },
};
// app.get("/",(req,res)=>{
//     res.send("Hi , I am root");
// });



app.use(session(sessionOptions));
app.use(flash());//thode time ke liye popup window open ho ke chle jayegi
app.use(passport.initialize());//passport
app.use(passport.session());//passport

//passport
passport.use(new LocalStrategy(User.authenticate()));//authenticat_user-signup,login
passport.serializeUser(User.serializeUser());//user se related saari information save kr vana session me(bar bar login nhi krna pdega user ko store ho jaayega session)
passport.deserializeUser(User.deserializeUser());//user se related saari information remove kr vana session me(session delete ho jayega)

app.use((req, res, next)=>{//create krenge middleware
  res.locals.success = req.flash("success");
  res.locals.error = req.flash("error");
  res.locals.currUser = req.user;
  //res.locals.currUser = req.user;
  next();//stuck nhi honge es se aage call ho jayenge
});

// //create fakeuser-pbkdf2 hashing algorithm use ki h hmne(passport me=helloworld)or db me hash form me store hota password
// app.get("/demouser",async(req,res)=>{
//    let fakeUser = new User({
//       email: "student@gmail.com",
//       username: "sgsits-student",
//    });

//    let registerUser = await User.register(fakeUser,"helloworld");//helloworld password h
//    res.send(registerUser);
// });
//currentusername,email,password:jagrati,jagrati@gmail.com,jagrati

app.use("/listings", listingRouter);
app.use("/listings/:id/reviews", reviewRouter);
app.use("/", userRouter);

// Error handling in server side using middleware(error handling vala part ye krta h)
app.use((req,res,next)=>{//saare routes jo exist hi nhi krte usme ye error aayegi page not found
   next(new ExpressError(404, "Page Not Found!"));
});

app.use((err, req, res, next)=>{
   let {statusCode=500, message="Something went wrong!"}=err;
   res.status(statusCode).render("error.ejs",{message});
  // res.status(statusCode).send(message);
});

app.listen(8080, ()=>{
    console.log("server is listening to port 8080");
});
// const PORT = process.env.PORT || 8080;

// app.listen(PORT, ()=>{
//     console.log("server is listening on port", PORT);
// });

//note:cookie me 21 days tk (log in) information save rehti h  browser me esliye hmko baar baar login nhi krna pdta allow krta facebook 21 days tk ese hi github ki alag timeperiod rehta or alag alag website ka alag time period rehta jb tk cookie hmare browser me rehti h tb tk on ho jaati website phir automatic jb timeperiod ke baad khtam hoti to nhi chlti website,ese cookie ki koi expirey date nhi hoti but jese 21 days ke liye set krna to kr skte hm ki eske baad cookie expire ho jaayegi
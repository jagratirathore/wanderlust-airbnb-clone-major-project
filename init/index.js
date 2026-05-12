const mongoose = require("mongoose");
const initData = require("./data.js");//initialize data name diya h=initdata
const Listing = require("../models/listing.js");

const MONGO_URL = "mongodb://127.0.0.1:27017/wanderlust";

main()
 .then(()=>{
    console.log("connected to DB");
 })
 .catch((err)=>{
    console.log(err);
 });

 async function main(){
    await mongoose.connect(MONGO_URL);
 }

 const initDB = async()=>{//initDB=initialize kr rhe db ko
   await Listing.deleteMany({});//purana data jitna bhi h db me usko delete kr rhe h hm
  initData.data =  initData.data.map((obj)=>({
    ...obj, 
    owner: "69ff1c6c8f07d22897d64fde",
    }));
   await Listing.insertMany(initData.data);//initData ek object h esme se hm data access kr rhe h
   console.log("data was initialized");
 };

 initDB();//call kr rhe h yaha se
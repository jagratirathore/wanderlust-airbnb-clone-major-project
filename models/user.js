const mongoose = require("mongoose");
const Schema = mongoose.Schema;
const passportLocalMongoose = require("passport-local-mongoose").default || require("passport-local-mongoose");//local-mongoose:username+hashing+salting($%# extra string)khud se add kr deta h hmne krne ki jarurat nhi implement krne ki


const userSchema = new Schema({
    email: {
        type: String,
        requires: true
    }
})

userSchema.plugin(passportLocalMongoose);
module.exports = mongoose.model("User", userSchema);
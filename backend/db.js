const mongoose = require("mongoose");
require('dotenv').config();
const mongo_uri=process.env.MONGO_URI;
const connectToMongoose = async()=>{
    try{
        await mongoose.connect(mongo_uri)
        console.log("DB has connecte0s")
    }catch(err){
        console.log(err);
    }    
};
module.exports = connectToMongoose
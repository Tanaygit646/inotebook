const express = require("express");
const connectToMongoose = require("./db");

connectToMongoose();
const app=express();
app.get("/",(req,res)=>{
    res.send("hello world");
})
app.listen(7000,()=>console.log("kk"));
const express = require("express");
const connectToMongoose = require("./db");

connectToMongoose();
const app=express();

//Available routes...
app.use("/api/auth",require("./routes/auth"))
app.use("/api/notes",require("./routes/notes"))


app.get("/",(req,res)=>{
    res.send("hello world");
})
app.listen(7000,()=>console.log("kk"));
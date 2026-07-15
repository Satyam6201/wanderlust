const express = require("express");
const app = express();
const mangoose = require("mongoose");
const Listing = require("./models/listing.js")

const mango_url = 'mongodb://127.0.0.1:27017/wanderlust';

main().then(()=>{
    console.log("connected to DB");
}).catch(err =>{
    console.log(Error);
});

async function main() {
    await mangoose.connect(mango_url)
};

app.get("/" ,(req,res) =>{
    res.send("Hi i am satyam ")
});

app.get("/testListing" , async (req ,res) =>{
    let sampleListing = new Listing ({
        title: "My New Villa",
        description : "By the beach",
        price: 1200,
        location: "Kamla nagar , Bhopal",
        country: "India",
    });
    await sampleListing.save();
    console.log("sample was saved");
    res.send("Successful testing!")
});

app.listen(8080,() =>{
    console.log("port is working ")
});
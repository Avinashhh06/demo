const mongoose = require("mongoose")

const houseSchema = new mongoose.Schema({

    title:String,

    location:String,

    price:Number,

    description:String,

    image:String,

    owner:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"User"
    }

},{timestamps:true})

module.exports = mongoose.model("House",houseSchema)
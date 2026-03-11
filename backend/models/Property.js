const mongoose = require("mongoose")

const propertySchema = new mongoose.Schema({
    title:String,
    description:String,
    price:Number,
    location:String,
    images:[String],
    owner:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"User"
    }
})

module.exports = mongoose.model("Property",propertySchema)
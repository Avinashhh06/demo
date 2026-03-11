const Property = require("../models/Property")

exports.createProperty = async(req,res)=>{
    try{

        const property = new Property({
            ...req.body,
            owner:req.user.id
        })

        await property.save()

        res.json(property)

    }catch(err){
        res.status(500).json(err)
    }
}

exports.getProperties = async(req,res)=>{
    try{

        const properties = await Property.find().populate("owner","name email")

        res.json(properties)

    }catch(err){
        res.status(500).json(err)
    }
}

exports.getSingleProperty = async(req,res)=>{
    try{

        const property = await Property.findById(req.params.id)

        res.json(property)

    }catch(err){
        res.status(500).json(err)
    }
}
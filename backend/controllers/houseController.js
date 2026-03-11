const House = require("../models/House")

exports.getHouses = async(req,res)=>{

    const houses = await House.find()

    res.json(houses)

}

exports.createHouse = async(req,res)=>{

    const house = await House.create({
        ...req.body,
        owner:req.user.id
    })

    res.json(house)

}
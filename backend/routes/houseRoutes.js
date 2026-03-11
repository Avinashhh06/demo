const express = require("express")
const router = express.Router()

const authMiddleware = require("../middleware/authMiddleware")

const {
    getHouses,
    createHouse
} = require("../controllers/houseController")

router.get("/",getHouses)

router.post("/",authMiddleware,createHouse)

module.exports = router
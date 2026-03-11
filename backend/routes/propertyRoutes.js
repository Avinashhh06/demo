const router = require("express").Router()

const authMiddleware = require("../middleware/authMiddleware")

const {
createProperty,
getProperties,
getSingleProperty
} = require("../controllers/propertyController")

router.post("/",authMiddleware,createProperty)

router.get("/",getProperties)

router.get("/:id",getSingleProperty)

module.exports = router
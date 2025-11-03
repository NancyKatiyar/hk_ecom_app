const express = require("express");
const catogeryRouter = express.Router();

const joiValidate = require("../middleware/joi.validate.middleware");
const {createCatogery, getCatogery, updateCatogery} = require("../controller/catogeryController");
const { catogeryValidation } = require("../validation/catogery.validation");


catogeryRouter.post("/createCatogery",joiValidate(catogeryValidation),createCatogery);
catogeryRouter.get("/getCatogery",getCatogery);
catogeryRouter.put("/updateCatogery/:id",updateCatogery)



module.exports = catogeryRouter
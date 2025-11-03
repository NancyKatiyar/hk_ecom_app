const express = require("express");
const cartRouter = express.Router();
const authMiddleware = require("../middleware/authMiddleware")
const joiValidate = require("../middleware/joi.validate.middleware")

const { addToCart, getCart, deleteCart } = require("../controller/cartController");
const { cartValidation } = require("../validation/cart.validation");

cartRouter.post("/createCart/:product_id",authMiddleware,joiValidate(cartValidation),addToCart);
cartRouter.get("/getCart",authMiddleware,getCart);
cartRouter.post("/getCart/:product_id",authMiddleware,deleteCart)








module.exports = cartRouter;
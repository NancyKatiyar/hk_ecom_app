const express = require("express");
const reviewRouter = express.Router();
const authMiddleware = require("../middleware/authMiddleware")

const {createReview,getReview} = require("../controller/reviewController");

reviewRouter.post("/createReview/:product_id",authMiddleware,createReview);
reviewRouter.get("/getReview/:product_id",getReview)


module.exports = reviewRouter;
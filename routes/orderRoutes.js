const express = require("express");
const orderRouter = express.Router();

const {createOrder, orderSuccess,orderFailed} = require("../controller/orderController");
const authMiddleware = require("../middleware/authMiddleware");

orderRouter.post("/createOrder",authMiddleware,createOrder);
orderRouter.get('/checkOut', (req, res) => {
  console.log(process.env.PUBLISH_KEY, "process.env.PUBLISH_KEYprocess.env.PUBLISH_KEY")
  res.render('payment', {title:'Paymet', STRIPE_PUBLISHABLE_KEY: process.env.PUBLISH_KEY });
});
orderRouter.get('/order-success', orderSuccess);

module.exports = orderRouter;
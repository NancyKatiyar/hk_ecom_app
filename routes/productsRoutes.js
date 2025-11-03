const express = require('express');
const productRouter = express.Router();

const {createProducts, getProductsbyCatogery, updateProducts,getProducts, getProductsById, searchProduct} = require("../controller/productCatogery");
const upload = require("../middleware/multer.middleware");

productRouter.post("/createproducts/:cat_id",upload.single('image'),createProducts)
productRouter.get("/getProducts/:cat_id",getProductsbyCatogery)
productRouter.put("/updateProduct/:cat_id",upload.single('image'),updateProducts)
// productRouter.get("/",(req,res)=>{
//     // res.render("index",{title:"Products"},getProducts)
// })
productRouter.get("/searchProduct",searchProduct)
productRouter.get('/',getProducts)
productRouter.get('/detailProduct/:id',getProductsById)

module.exports = productRouter
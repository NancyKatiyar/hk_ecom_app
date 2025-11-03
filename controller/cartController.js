const { Cart, Products } = require('../models');
const { errorResponseData } = require('../responses/error.response');

const addToCart = async (req, res) => {
  try {
    const { product_id } = req.params;
    const { quantity } = req.body;
    const user_id = req.user.id;

    await Cart.create({
      product_id,
      user_id,
      quantity: parseInt(quantity)
    });

    res.redirect("/getCart");
  } catch (err) {
    console.error("Error adding to cart:", err);
    return errorResponseData(res,message)
  }
};

const getCart = async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 5;
    const offset = (page - 1) * limit;
    const userId = req.user.id;
    const { count, rows: cartItems } = await Cart.findAndCountAll({
      where: { user_id: userId },
      attributes: ['product_id', 'quantity'],
      include: [
        {
          model: Products,
          as: "Product",
          attributes: ["product_name", "price", "quantity", "image", "size", "description"]
        }
      ],
      limit,
      offset,
    });

    const totalPages = Math.ceil(count / limit);
    res.render("cart", {
      title: "My Cart",
      cartItems,
      currentPage: page,
      totalPages,
    });
  } catch (error) {
    console.error('Error fetching cart:', error);
   return errorResponseData(res,message)
  }
};


const deleteCart = async (req, res) => {
  try {
    const { product_id } = req.params;
    const userId = req.user.id;
    console.log("user",userId);
    const data =await Cart.destroy({ where: { user_id: userId, product_id} });
    // res.jso({ message: "Item removed successfully" });
    res.render("cart",{title:"delete Cart",data})
  } catch (error) {
    console.error("Delete cart error:", error);
 return errorResponseData(res,message)
  }
};





module.exports = {addToCart,getCart,deleteCart}


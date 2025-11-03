const Stripe = require('stripe');
const stripe = Stripe(process.env.STRIPE_SECRET_KEY);
const { Cart, Products, Order,sequelize } = require('../models');
const dotenv = require('dotenv');
const { successResponseWithoutData, errorResponseWithoutData, errorResponseData } = require('../responses/error.response');
dotenv.config();

const createOrder = async (req, res) => {
  try {
    const userId = req.user.id;

    const cartItems = await Cart.findAll({
      attributes: ['quantity'],
      where: { user_id: userId },
      include: [
        {
          model: Products,
          as: 'Product',
          attributes: ['id', 'price', 'product_name'],
        },
      ],
    });

    if (!cartItems.length) {
      // return res.status(400).json({ message: 'Cart is empty!' });
      return errorResponseWithoutData(res,'Cart is empty!',400)
      
    }
    const totalResult = await Cart.findOne({
      where: { user_id: userId },
      attributes: [
        [
          sequelize.fn(
            'SUM',
            sequelize.literal('`Cart`.`quantity` * `Product`.`price`')
          ),
          'totalAmount',
        ],
      ],
      include: [
        {
          model: Products,
          as: 'Product',
          attributes: ['id'],
        },
      ],
      raw: true,
    });

    const totalAmount = parseFloat(totalResult.totalAmount || 0);
    if (isNaN(totalAmount) || totalAmount <= 0) {
      // return res.status(400).json({ message: 'Invalid total amount calculated' });
        return errorResponseWithoutData(res,'Invalid total amount calculated',400)
    
    }

    const order = await Order.create({
      user_id: userId,
      total_amount: totalAmount,
      status: 'pending',
    });

  const line_items = cartItems.map((item) => ({
      price_data: {
        currency: 'INR',
        product_data: { name: item.Product.product_name },
        unit_amount: Math.round(item.Product.price * 100), 
      },
      quantity: item.quantity,
    }));

    const session = await stripe.checkout.sessions.create({
      success_url: `${process.env.BASE_URL}/order-success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${process.env.BASE_URL}/order-failed`,
      line_items,
      metadata: {
        user_id: userId.toString(),
        order_id: order.id.toString(),
      },
      payment_method_types: ['card'],
      mode: 'payment',
    });

console.log("Stripe session created:", session.id, session.url);


    return res.redirect(303, session.url);

  } catch (error) {
    console.error('Error creating order:', error);
       return errorResponseData(res,message)
  }
};



const orderSuccess = async (req, res) => {
  try {
    const sessionId = req.query.session_id;
    console.log("hbdchvdbvhs",sessionId)
    if (!sessionId)
      //  return res.status(400).send("Session ID missing");
    return errorResponseWithoutData(res,"Session ID missing",400)

    const session = await stripe.checkout.sessions.retrieve(sessionId);
    const orderId = session.metadata.order_id;

    if (session.payment_status === 'paid') {
      await Order.update({ status: 'paid' }, { where: { id: orderId } });
      await Cart.destroy({ where: { user_id: session.metadata.user_id } });
      return res.render('order-success', {
        title: "Order Success",
        message: "Your payment was successful! Redirecting to home...",
      });
    } else {
      await Order.update({ status: 'Failed' }, { where: { id: orderId } });
     return res.render('order-failed', {
  title: "Order Failed",
  reason: 'Payment not completed.'
});
    }
  } catch (error) {
    console.error('Payment success error:', error);
      return errorResponseData(res,message)
  }
};






module.exports = { createOrder,orderSuccess };



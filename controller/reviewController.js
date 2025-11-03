const {ProductReview} = require('../models');
const { errorResponseData, successResponseData } = require('../responses/error.response');


const createReview = async(req,res) =>{
    try {
        const userId = req.user.id
        console.log(userId);
        const {product_id} = req.params;
        const {title,description} = req.body;
        const data = await ProductReview.create({title,description,product_id});
        // return res.status(200).json({message:"Product Review created Successfully",data});
        return successResponseData(res,"Product Review created Successfully",{data})
    } catch (error) {
         console.error('Error adding to cart:', error);
            return errorResponseData(res,message)
    }
}


const getReview = async(req,res)=>{
    try {
        const {product_id} = req.params;
        const data = await ProductReview.findAll({where:{product_id:product_id}});
        return successResponseData(res," Get Product Review created Successfully",{data})
    } catch (error) {
         console.error('Error Get Reviews:', error);
          return errorResponseData(res,message)
    }
}



module.exports = {createReview,getReview}
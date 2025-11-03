const { where, Op } = require("sequelize");
const {Products} = require("../models");
const { errorResponseData, successResponseData, errorResponseWithoutData } = require("../responses/error.response");

const createProducts = async(req,res) =>{
    try {
      const {cat_id} = req.params;
      const {product_name,description,price,quantity,size} = req.body;
      const image = req.file ? req.file.filename : null;
      const data = await Products.create({product_name,description,price,quantity,image,size,cat_id});
      // return res.status(200).json({message:"Product created successfully",data});
      return successResponseData(res,"Product created successfully",{data})
    } catch (error) {
    console.error("Error creating product:", error);
    // return res.status(500).json({ message: "Internal server error" });
    return errorResponseData(res,message)
    }
}


const getProductsbyCatogery = async(req,res)=>{
    try {
        const {cat_id} = req.params;
        const data = await Products.findAll({where:{cat_id:cat_id}});
 return successResponseData(res," Get Product created successfully",{data})
    } catch (error) {
            console.error("Error fetching product:", error);
       return errorResponseData(res,message)
    }
}

const updateProducts = async (req, res) => {
  try {
    const {cat_id} = req.params; 
     const image = req.file ? req.file.filename : null;
    const {product_name,description,price,quantity,size } = req.body;
    const existingCatogery = await Products.findByPk(cat_id);
    if (!existingCatogery) {
      // return res.status(404).json({ message: "Product not found" });
      return errorResponseWithoutData(res,"Product not found")
    }
    const [updated] = await Products.update(
      { product_name,description,price,quantity,size,image }, 
      { where: {cat_id} }  
    );

    if (updated) {
      const updatedProduct = await Products.findByPk(cat_id);
      return successResponseData(res,"Product updated successfully",{data:updatedProduct})
      // return res.status(200).json({
      //   message: "Product updated successfully",
      //   data: updatedProduct,
      // });
    }

    // return res.status(400).json({ message: "Failed to update category" });
    return errorResponseWithoutData(res, "Failed to update category")
  } catch (error) {
    console.error("Error updating Products:", error);
         return errorResponseData(res,message)
  }
};

const getProducts = async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 3;
    const offset = (page - 1) * limit;

    const { count, rows: data } = await Products.findAndCountAll({
      limit,
      offset,
      order: [["id", "DESC"]],
    });
    const totalPages = Math.ceil(count / limit);
    return res.render("index", {
      title: "Products",
      data,
      currentPage: page,
      totalPages,
    });
  } catch (error) {
    console.error("Error fetching products:", error);
          return errorResponseData(res,message)
  }
};


const getProductsById = async (req, res) => {
  try {
    const { id } = req.params;
    const product = await Products.findOne({ where: { id } });

    if (!product) {
      // return res.status(404).send("Product not found");
      return errorResponseWithoutData(res,"Product not found")
    }
      // return res.status(200).json({message:"Products fetched successfully",product});
    res.render("detailProduct", { title: "Detail Product", product });
  } catch (error) {
    console.error("Error fetching product by ID:", error);
          return errorResponseData(res,message)
  }
};

const searchProduct = async (req, res) => {
  try {
    const { q } = req.query; 

    if (!q || q.trim() === "") {
      return res.redirect("/"); 
    }

    const data = await Products.findAll({
      where: {
        [Op.or]: [
          { product_name: { [Op.like]: `%${q}%` } },
          { description: { [Op.like]: `%${q}%` } },
        ],
      },
      order: [["id", "DESC"]],
    });

    if (data.length === 0) {
      return res.render("index", {
        title: "No Results Found",
        data: [],
        currentPage: 1,
        totalPages: 1,
      });
    }

    res.render("index", {
      title: `Search Results for "${q}"`,
      data,
      currentPage: 1,
      totalPages: 1,
    });
  } catch (error) {
    console.error("Error searching products:", error);
     return errorResponseData(res,message)
  }
};

module.exports = {createProducts,getProductsbyCatogery,updateProducts,getProducts,getProductsById,searchProduct}
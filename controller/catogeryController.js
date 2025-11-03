const {Catogery} = require("../models");
const { successResponseData, errorResponseData, errorResponseWithoutData } = require("../responses/error.response");



const createCatogery = async(req,res) =>{
    try {
        const {catogery_name} = req.body;
        const data = await Catogery.create({catogery_name});
        // return res.status(200).json({message:"Catogery Created Successfully",Catogery:data});
        return successResponseData(res,"Catogery Created Successfully",{Catogery:data})
    } catch (error) {
         console.error("Error Created Catogery:",error);
        // return res.status(500).json({message:"Internal server error"});
        return errorResponseData(res,message)
    }
}


const getCatogery = async(req,res)=>{
    try {
        const data = await Catogery.findAll();
        //  return res.status(200).json({message:"Catogery Created Successfully",data});
         return successResponseData(res,"catogery get Successfully",{data})
        return respons
    } catch (error) {
         console.error("Error getting Catogery:",error);
  return errorResponseData(res,message)
    }
}


const updateCatogery = async (req, res) => {
  try {
    const { id } = req.params; 
    const { catogery_name } = req.body;
    const existingCatogery = await Catogery.findByPk(id);
    if (!existingCatogery) {
      // return res.status(404).json({ message: "Category not found" });
      return errorResponseWithoutData(res,"Category not found")
    }
    const [updated] = await Catogery.update(
      { catogery_name }, 
      { where: { id } }  
    );

    if (updated) {
      const updatedCatogery = await Catogery.findByPk(id);
      // return res.status(200).json({
      //   message: "Category updated successfully",
      //   data: updatedCatogery,
         return successResponseData(res,"catogery Updated Successfully",{data:updateCatogery})
    }

    // return res.status(400).json({ message: "Failed to update category" });
      // return successResponseData(res,"catogery Updated Successfully",{data})
      return errorResponseWithoutData(res,"Failed to update category");
  } catch (error) {
    console.error("Error updating category:", error);
    // return res.status(500).json({ message: "Internal server error" });
           return errorResponseData(res,message)
  }
};



module.exports = {createCatogery,getCatogery,updateCatogery}
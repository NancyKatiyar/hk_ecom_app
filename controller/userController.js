const {User} = require('../models')
const bcrypt = require("bcrypt")
const jwt = require("jsonwebtoken");
const { errorResponseWithoutData, errorResponseData } = require('../responses/error.response');



const registerUser = async (req,res) =>{
try {
    const {name,email,phoneNumber,address,password} = req.body;
    const existingUser = await User.findOne({where:{email:email}})
     if(!existingUser){
            // return res.status(400).json({message:"User already exists"});
            return errorResponseWithoutData(res,"User already exists",400)
        }
    const hasedPassword = await bcrypt.hash(password,10);
    const userData = await User.create({
    name,
    email,
    phoneNumber,
    address,
    password:hasedPassword
    })
    //   return res.status(201).json({message:"User registered successfully",User:userData}); 
    res.render("login", { 
      title: "User register", 
      User: userData 
    }); 
} catch (error) {
        console.error("Error registering user:",error);
        // return res.status(500).json({message:"Internal server error"});
        return errorResponseData(res, "Internal server error", { error: error.message }, 500);
}
}


const userLogin = async(req,res) =>{
    try {
        const {email,password} = req.body;
        const user = await User.findOne({where:{email:email}});
        if(!user){
            // return res.status(404).json({message:"User not found"});
            return errorResponseWithoutData(res,"User not found",404)
        }
        const isPasswordValid = await bcrypt.compare(password,user.password);
        if(!isPasswordValid){
            // return res.status(401).json({message:"Invalid Credentials"});
            return errorResponseWithoutData(res,"Invalid Credentials",401)
        }
         const token = jwt.sign({id:user.id,email:user.email},process.env.JWT_SECRET,{expiresIn:"1h"});
           res.cookie("token", token, {
      httpOnly: true,
      secure: false,  
      maxAge: 3600000 
    });
        const userData = {
      id: user.id,
      name: user.name,
      email: user.email,
      phoneNumber: user.phoneNumber,
      address: user.address
    };
    res.render("index", { 
      title: "Dashboard", 
      token,
      user: userData ,
      isLoggedIn:false
    });   
    
        res.redirect("/"); 
        //  return res.status(201).json({message:"User login successfully",User:userData});  
    } catch (error) {
               console.error("Error during user login:",error);
        // return res.status(500).json({message:"Invalid Credentials"});
        return errorResponseData(res,"Invalid Credentials",500)
    }
}

const logout = async (req, res) => {
  try {
    res.clearCookie("token");
    res.render("login", {
      title: "Login Page",
      message: "Logged out successfully!",
      isLoggedIn:false
    });
  } catch (error) {
    console.error("Error during logout:", error);
  return errorResponseData(res,"Invalid Credentials",500)
  }
};






module.exports ={registerUser,userLogin,logout}
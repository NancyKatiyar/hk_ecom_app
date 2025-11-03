const express = require("express");
const userRouter = express.Router();

const joiValidate = require("../middleware/joi.validate.middleware");
const {registerUser, userLogin, logout} = require("../controller/userController");
const { userSchema, loginSchema } = require("../validation/user.validation");

userRouter.post("/register",joiValidate(userSchema),registerUser)
userRouter.post("/login",joiValidate(loginSchema),userLogin)
// userRouter.get("/", (req, res) => {
//   res.render("index", { title: "Home", isLoggedIn: res.locals.isLoggedIn });
// });

userRouter.get("/logout",logout)

userRouter.get("/login", (req, res) => {
  res.render("login", { title: "User Login",isLoggedIn: false });
});


userRouter.get("/register",(req,res)=>{
    res.render("register",{title:"User Register"})
})


module.exports = userRouter;
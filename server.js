const express = require("express")
const app = express();
const dotenv = require('dotenv')
const path = require("path")
const cookieParser = require("cookie-parser");
const authMiddleware = require("./middleware/authMiddleware");

dotenv.config();
app.use(express.json());
app.use(express.urlencoded({ extended: true }))
app.use(authMiddleware);

app.set('view engine', 'ejs');
app.set('views', './views'); 
app.use(cookieParser());


app.use(express.static(path.join(__dirname, 'public')));
app.use(express.static('uploads'));



const userRouter = require("./routes/userRoutes");
const catogeryRouter = require("./routes/catogeryRoutes");
const productRouter = require('./routes/productsRoutes');
const cartRouter = require("./routes/cartRoutes");
const reviewRouter = require("./routes/reviewRoutes");
const orderRouter = require("./routes/orderRoutes");


app.use('/',userRouter);
app.use('/',catogeryRouter);
app.use('/',productRouter);
app.use("/",cartRouter);
app.use("/",reviewRouter);
app.use("/",orderRouter);








app.listen(process.env.PORT,()=>{
    console.log(`Server is running on ${process.env.PORT}`)
})






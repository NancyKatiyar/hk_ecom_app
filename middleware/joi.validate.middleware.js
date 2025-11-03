const { userSchema } = require("../validation/user.validation");

const joiValidate = (schema)=>{
    return (req,res,next) =>{
        const requestBody = req?.body ? req.body:{};
        console.log(requestBody);
        const {error} = schema.validate(requestBody);
        console.log(error)
        const isValid = error == null;
        if(isValid){
            next();
        }else{
             const {details} = error;
            const message = details.map((i)=>i.message).join(",")
            return res.status(422).json({message:"Details not valid",message});
        }
      
          
        
    }
}


module.exports = joiValidate;
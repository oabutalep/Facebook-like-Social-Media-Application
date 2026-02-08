import JWT from "jsonwebtoken";
import User from"../DB/models/user.model.js"
const Athurization = (req,res,next) => {
  const token = req.headers

  if(!token){
    return res.status(401).json({message:"Unauthorized: No token provided"});
  } 
    
        const decoded = JWT.verify(token, "your_jwt_secret_key");
        if (!decoded){
              return res.status(401).json({message:"Unauthorized: No token provided"});

        }
        const user=User.findById(decoded.id)
   req.user = user;
   return next();
    
}
export default Athurization;
//which user create which order
import  jwt  from "jsonwebtoken";

export default function authMiddleware(req,res,next){
    const token = req.headers.token;

    if(!token) return res.status(403).json({message : "you are not logged in"});

    const decoded = jwt.verify(token as string , "vikash123") as jwt.JwtPayload;
    const userId = decoded.id;

    req.id = userId;
    next();

}
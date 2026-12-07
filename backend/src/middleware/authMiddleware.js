const jwt = require("jsonwebtoken")

function middleware(req, res, next){
    const {authorization} =  req.headers;
    if(!authorization){
        return res.status(401).json({message: "no autherization found"});
    }
    const auth = authorization.split(" ");
    
    if(auth[0] !== "Bearer" || !auth[1]){
        return res.status(401).json({message: "incorrect header"});
    }
    
    try{
        const decoded = jwt.verify(auth[1], process.env.JWT_SECRET); 
        req.user = decoded.userId;
        next()
    }
    catch (error){
        return res.status(401).json({message: "Invalid or expired token"});
    }
}

module.exports = middleware;
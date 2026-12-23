const jwt = require("jsonwebtoken");

const authMiddleware = (req, res, next) => {
    const token = req.cookies.token;

    if(!token){
        return res.status(401).json({
            message: "Please login First."
        });
    }

    try{
        const decode = jwt.verify(token, process.env.JWT_SECRET);
        req.admin = decode;

        next();
    }catch(error){
        return res.status(401).json({
            message: "Invalid or expired Token!"
        });
    }
};

module.exports = authMiddleware;
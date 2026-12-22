const jwt = require("jsonwebtoken");

const authMiddleware = (req, res, next) => {
    const token = req.cookies.token;
    if(!token){
        return res.status(401).json({
            message: "Please login First."
        });
    }
};

module.exports = authMiddleware;
const express = require("express");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const Admin = require("../model/admin");
const authMiddleware = require("../middleware/authMiddleware");

const router = express.Router();

//Admin login
router.post("/login", async (req, res) => {
    try {
        const { email, password } = req.body;

        const admin = await Admin.findOne({ email });
        if (!admin) {
            return res.status(401).json({
                message: "Invalid Email!"
            });
        }

        const isMatch = await bcrypt.compare(password, admin.password);
        if (!isMatch) {
            return res.status(401).json({
                message: "Invalid Password!"
            });
        }

        const token = jwt.sign({ id: admin._id }, process.env.JWT_SECRET, { expiresIn: "1d" });

        res.cookie("token", token, {
            httpOnly: true,
            secure: true,
            sameSite: "lax",
            maxAge: 24 * 60 * 60 * 1000
        });

        res.status(200).json({
            message: "Login succesfull!"
        });
    } catch (error) {
        console.log(error.message);
    }
});

//Admin logout
router.post("/logout",async (req,res)=>{
    try{
        res.clearCookie("token");
        res.json({
            message: "Logout Success!"
        })
    }catch(error){
        console.log(error.message);
    }
});

//Admin
router.get("/me", authMiddleware, async (req, res) => {
    try {
        const admin = await Admin.findById(req.admin.id).select("-password");

        if (!admin) {
            return res.status.json({
                message: "Admin not found!"
            });
        }

        res.json(admin);
    } catch (error) {
        console.log(error.message);
    }
});

module.exports = router;
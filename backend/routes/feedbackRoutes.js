const express = require("express");

const Feedback = require("../model/feedback");
const authMiddleware = require("../middleware/authMiddleware");

const router = express.Router();

//Create Feedback
router.post("/create", async (req, res) => {
    try {
        const { name, email, message, rating } = req.body;

        if (!name || !email || !message || !rating) {
            return res.status(401).json({
                message: "Please!Fill all require fields."
            });
        }

        const feedback = await Feedback.create({ name, email, message, rating });
        res.status(201).json({
            message: "Feedback submitted successfully!"
        });
    } catch (error) {
        console.log(error.message);
    }
});

module.exports = router;
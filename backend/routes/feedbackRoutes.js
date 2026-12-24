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
            message: "Feedback submitted successfully!",
            feedback
        });
    } catch (error) {
        console.log(error.message);
    }
});

//All Feedback
router.get("/", async (req, res) => {
    try{
        const feedback = await Feedback.find()
        .select("name email message rating createdAt")
        .sort({createdAt:-1});

        res.status(201).json(feedback);
    } catch (error) {
        console.log(error.message);
    }
});

//Admin-All Feedback
router.get("/admin/all", authMiddleware, async (req, res) => {
    try{
        const feedback = await Feedback.find()
        .select("name message rating createdAt")
        .sort({createdAt:-1});

        res.status(201).json(feedback);
    } catch (error) {
        console.log(error.message);
    }
});

//Admin-Update feedback
router.put("/admin/:id", authMiddleware, async (req, res) => {
    try{
        const { name, email, message, rating } = req.body;

        const feedback = await Feedback.findByIdAndUpdate(req.params.id,
            {
                name, 
                email, 
                message, 
                rating
            },
            {
                returnDocument: "after"
            }
        );

        if(!feedback){
            return res.status(404).json({
                message: "Feedback not found!"
            });
        }

        res.status(201).json({
            message: "Feedback update success!",
            feedback
        });
    } catch (error) {
        console.log(error.message);
    }
});

//Admin-Delete Feedback
router.delete("/admin/:id", authMiddleware, async (req, res) => {
    try{
        const feedback = await Feedback.findByIdAndDelete(req.params.id);

        if(!feedback){
            return res.status(404).json({
                message: "Feedback not found!"
            });
        }

        res.status(201).json({
            message: "Feedback deleted success!"
        });
    } catch (error) {
        console.log(error.message);
    }
});

module.exports = router;
const express = require("express");

const Result = require("../models/Result");

const auth = require("../middleware/auth");

const router = express.Router();


// ==========================
// GET ALL RESULTS
// ==========================

router.get("/", auth, async (req, res) => {

    try {

        const results = await Result.find()
            .populate("studentId")
            .populate("courseId");

        res.status(200).json(results);

    } catch (error) {

        res.status(500).json({
            message: "Server error",
            error: error.message
        });
    }
});


// ==========================
// CREATE RESULT
// ==========================

router.post("/", auth, async (req, res) => {

    try {

        const {
            studentId,
            courseId,
            marks,
            grade
        } = req.body;

        if (
            !studentId ||
            !courseId ||
            marks === undefined ||
            !grade
        ) {

            return res.status(400).json({
                message: "All fields are required"
            });
        }

        const result = await Result.create({
            studentId,
            courseId,
            marks,
            grade
        });

        const populatedResult = await Result
            .findById(result._id)
            .populate("studentId")
            .populate("courseId");

        res.status(201).json({
            message: "Result created successfully",
            result: populatedResult
        });

    } catch (error) {

        res.status(400).json({
            message: "Invalid student ID or course ID",
            error: error.message
        });
    }
});


module.exports = router;
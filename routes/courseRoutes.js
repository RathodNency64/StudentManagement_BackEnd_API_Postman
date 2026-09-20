const express = require("express");

const Course = require("../models/Course");

const auth = require("../middleware/auth");

const router = express.Router();


// GET ALL COURSES

router.get("/", auth, async (req, res) => {

    try {

        const courses = await Course.find();

        res.status(200).json(courses);

    } catch (error) {

        res.status(500).json({
            message: "Server error",
            error: error.message
        });
    }
});


// CREATE COURSE

router.post("/", auth, async (req, res) => {

    try {

        const {
            name,
            code,
            credits
        } = req.body;

        if (!name || !code || !credits) {

            return res.status(400).json({
                message: "Name, code and credits are required"
            });
        }

        const existingCourse = await Course.findOne({ code });

        if (existingCourse) {

            return res.status(409).json({
                message: "Course code already exists"
            });
        }

        const course = await Course.create({
            name,
            code,
            credits
        });

        res.status(201).json({
            message: "Course created successfully",
            course
        });

    } catch (error) {

        res.status(500).json({
            message: "Server error",
            error: error.message
        });
    }
});


module.exports = router;
const express = require("express");

const Student = require("../models/Student");

const auth = require("../middleware/auth");

const router = express.Router();


// ==========================
// GET ALL STUDENTS
// ==========================

router.get("/", auth, async (req, res) => {

    try {

        const students = await Student.find();

        res.status(200).json(students);

    } catch (error) {

        res.status(500).json({
            message: "Server error",
            error: error.message
        });
    }
});


// ==========================
// GET STUDENT BY ID
// ==========================

router.get("/:id", auth, async (req, res) => {

    try {

        const student = await Student.findById(req.params.id);

        if (!student) {

            return res.status(404).json({
                message: "Student not found"
            });
        }

        res.status(200).json(student);

    } catch (error) {

        res.status(400).json({
            message: "Invalid student ID"
        });
    }
});


// ==========================
// CREATE STUDENT
// ==========================

router.post("/", auth, async (req, res) => {

    try {

        const {
            name,
            email,
            mobile,
            branch,
            semester
        } = req.body;

        if (
            !name ||
            !email ||
            !mobile ||
            !branch ||
            !semester
        ) {

            return res.status(400).json({
                message: "All fields are required"
            });
        }

        const existingStudent = await Student.findOne({ email });

        if (existingStudent) {

            return res.status(409).json({
                message: "Student with this email already exists"
            });
        }

        const student = await Student.create({
            name,
            email,
            mobile,
            branch,
            semester
        });

        res.status(201).json({
            message: "Student created successfully",
            student
        });

    } catch (error) {

        res.status(500).json({
            message: "Server error",
            error: error.message
        });
    }
});


// ==========================
// UPDATE STUDENT
// ==========================

router.put("/:id", auth, async (req, res) => {

    try {

        const student = await Student.findByIdAndUpdate(
            req.params.id,
            req.body,
            {
                new: true,
                runValidators: true
            }
        );

        if (!student) {

            return res.status(404).json({
                message: "Student not found"
            });
        }

        res.status(200).json({
            message: "Student updated successfully",
            student
        });

    } catch (error) {

        res.status(400).json({
            message: "Invalid data or student ID"
        });
    }
});


// ==========================
// DELETE STUDENT
// ==========================

router.delete("/:id", auth, async (req, res) => {

    try {

        const student = await Student.findByIdAndDelete(
            req.params.id
        );

        if (!student) {

            return res.status(404).json({
                message: "Student not found"
            });
        }

        res.status(200).json({
            message: "Student deleted successfully"
        });

    } catch (error) {

        res.status(400).json({
            message: "Invalid student ID"
        });
    }
});


module.exports = router;
const express = require("express");
const router = express.Router();

const Contact = require("../models/Contact");


// CREATE
router.post("/", async (req, res) => {
    try {
        const contact = await Contact.create(req.body);

        res.status(201).json({
            success: true,
            data: contact
        });
    } catch (error) {
        res.status(400).json({
            success: false,
            message: error.message
        });
    }
});


// READ ALL
router.get("/", async (req, res) => {
    try {
        const contacts = await Contact.find();

        res.json({
            success: true,
            data: contacts
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
});


// READ ONE
router.get("/:id", async (req, res) => {
    try {
        const contact = await Contact.findById(req.params.id);

        res.json({
            success: true,
            data: contact
        });
    } catch (error) {
        res.status(404).json({
            success: false,
            message: "Contact not found"
        });
    }
});


// UPDATE
router.put("/:id", async (req, res) => {
    try {
        const updated = await Contact.findByIdAndUpdate(
            req.params.id,
            req.body,
            {
                new: true,
                runValidators: true
            }
        );

        res.json({
            success: true,
            data: updated
        });
    } catch (error) {
        res.status(400).json({
            success: false,
            message: error.message
        });
    }
});


// DELETE
router.delete("/:id", async (req, res) => {
    try {
        await Contact.findByIdAndDelete(req.params.id);

        res.json({
            success: true,
            message: "Contact deleted"
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
});

module.exports = router;
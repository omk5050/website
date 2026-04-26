const express = require("express");
const router = express.Router();
const Contact = require("../models/Contact");
const { sendContactEmail } = require("../services/contactMailer");

router.post("/", async (req, res) => {
    try {
        const payload = {
            fullName: req.body.fullName?.trim(),
            email: req.body.email?.trim(),
            phone: req.body.phone?.trim() || "",
            company: req.body.company?.trim() || "",
            service: req.body.service?.trim() || "",
            message: req.body.message?.trim(),
        };

        if (!payload.fullName || !payload.email || !payload.message) {
            return res.status(400).json({
                message: "Full name, email, and message are required.",
            });
        }

        const contact = new Contact(payload);
        await contact.save();

        await sendContactEmail(payload);

        res.status(201).json({ message: "Message sent successfully." });
    } catch (error) {
        console.error("Contact form submission failed:", error);
        res.status(500).json({
            message: error?.message || "Failed to process contact form request.",
        });
    }
});

module.exports = router;

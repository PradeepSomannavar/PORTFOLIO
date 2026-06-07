const express = require('express');
const router = express.Router();
const Message = require('../models/Message');

// @route   POST /api/contact
// @desc    Submit a contact message
// @access  Public
// @route   POST /api/contact
// @desc    Submit a contact message and send email
// @access  Public
router.post('/', async (req, res) => {
    const { name, email, message } = req.body;

    // 1. Send Email via Nodemailer
    try {
        const nodemailer = require('nodemailer');

        const transporter = nodemailer.createTransport({
            service: 'gmail',
            auth: {
                user: process.env.EMAIL_USER,
                pass: process.env.EMAIL_PASS // App Password
            }
        });

        const mailOptions = {
            from: email, // Sender address (from form)
            to: process.env.EMAIL_USER, // Receiver address (your email)
            replyTo: email,
            subject: `Portfolio Contact: Message from ${name}`,
            text: `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`,
            html: `<h3>New Contact Message</h3>
                   <p><strong>Name:</strong> ${name}</p>
                   <p><strong>Email:</strong> ${email}</p>
                   <p><strong>Message:</strong></p>
                   <p>${message}</p>`
        };

        await transporter.sendMail(mailOptions);
        console.log('Email sent successfully');

    } catch (emailErr) {
        console.error('Email sending failed:', emailErr);
        // We will continue to try saving to DB even if email fails, or return error if critical
        return res.status(500).json({ msg: 'Failed to send email' });
    }

    // 2. Save to Database (Optional: if MongoDB is running)
    try {
        const newMessage = new Message({
            name,
            email,
            message
        });

        await newMessage.save();
        res.json({ msg: 'Message sent and saved' });
    } catch (dbErr) {
        console.error('Database save failed:', dbErr);
        // If email was sent but DB failed, we still count it as a partial success or success
        res.json({ msg: 'Message sent via email (database skipped)' });
    }
});

module.exports = router;

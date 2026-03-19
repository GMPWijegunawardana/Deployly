const express = require('express');
const router = express.Router();
const Contact = require('../models/Contact');
const { Resend } = require('resend');

// Initialize Resend with env key (falls back gracefully if missing)
const resend = new Resend(process.env.RESEND_API_KEY || 're_placeholder');

// @route   POST /api/contact
// @desc    Save contact message
// @access  Public
router.post('/', async (req, res) => {
    try {
        const { name, email, message } = req.body;

        if (!name || !email || !message) {
            return res.status(400).json({ success: false, error: 'Please provide all fields' });
        }

        const contact = await Contact.create({
            name,
            email,
            message
        });

        // Fire off email notification asynchronously
        if (process.env.RESEND_API_KEY) {
            console.log('Attempting to send email via Resend API key...');
            
            // Using async IIFE to prevent blocking the response
            (async () => {
                try {
                    const { data, error } = await resend.emails.send({
                        from: 'Deployly Leads <onboarding@resend.dev>',
                        to: 'manishawijegunawardana@gmail.com',
                        subject: `New Lead: Consultation request from ${name}`,
                        html: `
                            <div style="font-family: sans-serif; color: #333;">
                                <h2>New Contact Form Submission</h2>
                                <p><strong>Name:</strong> ${name}</p>
                                <p><strong>Email:</strong> <a href="mailto:${email}">${email}</a></p>
                                <p><strong>Message:</strong></p>
                                <blockquote style="border-left: 4px solid #3b82f6; padding-left: 15px; font-style: italic;">
                                    ${message}
                                </blockquote>
                            </div>
                        `
                    });

                    if (error) {
                        console.error('RESEND API REJECTED PAYLOAD:', error);
                    } else {
                        console.log('RESEND SUCCESS:', data);
                    }
                } catch (err) {
                    console.error('CRITICAL RESEND EXCEPTION:', err);
                }
            })();
        } else {
            console.error('NO RESEND_API_KEY FOUND IN PROCESS.ENV');
        }

        res.status(201).json({
            success: true,
            data: contact
        });
    } catch (error) {
        res.status(500).json({ success: false, error: 'Server Error' });
    }
});

// @route   GET /api/contact
// @desc    Get all contact messages (Admin purpose)
// @access  Public (Should be protected in prod)
router.get('/', async (req, res) => {
    try {
        const contacts = await Contact.find().sort({ createdAt: -1 });

        res.status(200).json({
            success: true,
            count: contacts.length,
            data: contacts
        });
    } catch (error) {
        res.status(500).json({ success: false, error: 'Server Error' });
    }
});

module.exports = router;

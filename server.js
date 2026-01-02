const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
const nodemailer = require('nodemailer');
const path = require('path');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// Serve static files (HTML, CSS, JS, images)
app.use(express.static(path.join(__dirname)));

// Email configuration
const EMAIL_ENABLED = process.env.EMAIL_ENABLED === 'true';

let transporter;
if (EMAIL_ENABLED) {
    // Configure email transporter based on service
    if (process.env.EMAIL_SERVICE === 'sendgrid') {
        // SendGrid configuration
        transporter = nodemailer.createTransport({
            host: 'smtp.sendgrid.net',
            port: 587,
            auth: {
                user: 'apikey',
                pass: process.env.SENDGRID_API_KEY
            }
        });
    } else if (process.env.SMTP_HOST) {
        // Custom SMTP configuration
        transporter = nodemailer.createTransport({
            host: process.env.SMTP_HOST,
            port: process.env.SMTP_PORT || 587,
            secure: process.env.SMTP_SECURE === 'true',
            auth: {
                user: process.env.EMAIL_USER,
                pass: process.env.EMAIL_PASSWORD
            }
        });
    } else {
        // Default service (Gmail, etc.)
        transporter = nodemailer.createTransport({
            service: process.env.EMAIL_SERVICE,
            auth: {
                user: process.env.EMAIL_USER,
                pass: process.env.EMAIL_PASSWORD
            }
        });
    }
}

// Contact form API endpoint
app.post('/api/contact', async (req, res) => {
    const { name, email, message } = req.body;

    // Validation
    if (!name || !email || !message) {
        return res.status(400).json({
            success: false,
            message: 'Please provide all required fields: name, email, and message.'
        });
    }

    // Basic email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        return res.status(400).json({
            success: false,
            message: 'Please provide a valid email address.'
        });
    }

    // Log the submission
    console.log('\n📬 New Contact Form Submission:');
    console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
    console.log(`👤 Name: ${name}`);
    console.log(`📧 Email: ${email}`);
    console.log(`💬 Message: ${message}`);
    console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n');

    // Send email if enabled
    if (EMAIL_ENABLED && transporter) {
        try {
            const mailOptions = {
                from: process.env.EMAIL_USER,
                to: process.env.RECIPIENT_EMAIL,
                subject: `Portfolio Contact Form: Message from ${name}`,
                html: `
          <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
            <h2 style="color: #333; border-bottom: 3px solid #667eea; padding-bottom: 10px;">
              New Contact Form Submission
            </h2>
            <div style="background-color: #f7f7f7; padding: 20px; border-radius: 5px; margin: 20px 0;">
              <p><strong>Name:</strong> ${name}</p>
              <p><strong>Email:</strong> <a href="mailto:${email}">${email}</a></p>
              <p><strong>Message:</strong></p>
              <p style="background-color: white; padding: 15px; border-radius: 5px;">
                ${message.replace(/\n/g, '<br>')}
              </p>
            </div>
            <p style="color: #666; font-size: 12px; margin-top: 30px;">
              This message was sent from your portfolio contact form.
            </p>
          </div>
        `,
                text: `
New Contact Form Submission

Name: ${name}
Email: ${email}

Message:
${message}
        `
            };

            await transporter.sendMail(mailOptions);
            console.log('✅ Email sent successfully!');

            res.status(200).json({
                success: true,
                message: 'Thank you for your message! I\'ll get back to you soon.'
            });
        } catch (error) {
            console.error('❌ Error sending email:', error);
            res.status(500).json({
                success: false,
                message: 'There was an error sending your message. Please try again later.'
            });
        }
    } else {
        // Email not enabled - just log to console
        console.log('ℹ️  Email sending is disabled. Message logged to console only.');
        res.status(200).json({
            success: true,
            message: 'Thank you for your message! (Note: Email sending is currently disabled - this is a test submission)'
        });
    }
});

// Health check endpoint
app.get('/api/health', (req, res) => {
    res.status(200).json({
        status: 'OK',
        timestamp: new Date().toISOString(),
        emailEnabled: EMAIL_ENABLED
    });
});

// Serve index.html for root route
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

// Start server
app.listen(PORT, () => {
    console.log('\n🚀 Portfolio Server Started!');
    console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
    console.log(`📍 Server running at: http://localhost:${PORT}`);
    console.log(`📧 Email enabled: ${EMAIL_ENABLED ? '✅ Yes' : '❌ No (console logging only)'}`);
    console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n');
    console.log('💡 Press Ctrl+C to stop the server\n');
});

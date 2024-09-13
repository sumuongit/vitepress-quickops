const express = require('express');
const nodemailer = require('nodemailer');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 5002;

// Middleware
app.use(express.json());
//app.use(cors());
app.use(cors({ origin: 'http://localhost:4201' }));

const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
        user: 'your-email@gmail.com',
        pass: 'your-email-password',
    },
});

// Call API
app.post('/api/send-email', (req, res) => {
    const { firstName, lastName, email, phoneNumber, message } = req.body;

    const mailOptions = {
        from: 'your-email@gmail.com',
        to: email,
        subject,
        text: message,
    };

    transporter.sendMail(mailOptions, (error, info) => {
        if (error) {
            return res.status(500).json({ error: 'Error sending email' });
        } else {
            return res.status(200).json({ message: 'Email sent successfully!' });
        }
    });
});

// Start Server
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});

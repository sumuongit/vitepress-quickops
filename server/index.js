const express = require('express');
const cors = require('cors');
require('dotenv').config();
const sendEmail = require("../server/utils/send-email");

const app = express();
const PORT = process.env.PORT;

// const corsOptions = {
//     origin: "*",
//     credentials: true,
//     methods: ["GET", "POST", "PUT", "PATCH", "DELETE"],
//     allowedHeaders: [
//         "Content-Type",
//         "Authorization",
//         "Access-Control-Allow-Credentials",
//     ],
// };

// Middleware
app.use(express.json());
//app.use(cors());
app.use(cors({ origin: 'http://192.168.0.102:4201' }));

// Call API
app.post('/api/send-email', async (req, res) => {
    const { firstName, lastName, email, phoneNumber, message } = req.body;
    try {
        const sent = await sendEmail({ firstName, lastName, email, phoneNumber, message });

        if (sent.error) {
            return res.status(500).json({ error: 'Error sending email' });
        }
        return res.status(200).json({ message: 'Email sent successfully' });
    } catch (error) {
        console.error('Error sending email:', error);
        return res.status(500).json({ error: 'Internal server error' });
    }
});

// Start Server
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});

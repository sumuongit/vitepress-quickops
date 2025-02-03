const express = require('express');
const mongoose = require('mongoose');
const fs = require('fs').promises;
const userRoute = require('./routes/user');
const blogRoute = require('./routes/blog');
const cookieParser = require('cookie-parser');
const sendEmailQuery = require("../server/utils/send-email-query");


const blogServiceLayer = require('./service/blog');
const blogService = new blogServiceLayer();

const cors = require('cors');
const path = require('path');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5004;
const mongoDbString = process.env.DATABASE_CONN;

let ORIGIN = '';
if (process.env.NODE_ENV === 'development') {
    ORIGIN = process.env.DEV_ORIGIN;
} else if (process.env.NODE_ENV === 'production') {
    ORIGIN = process.env.PRO_ORIGIN;
} else {
    console.log('Running server in unknown or development mode');
}

const corsOptions = {
    origin: "*",
    credentials: true,
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE"],
    allowedHeaders: [
        "Content-Type",
        "Authorization",
        "Access-Control-Allow-Credentials",
    ],
};

// Middleware
app.use(express.json());
app.use(cookieParser());
//app.use(cors({ origin: ORIGIN }));
app.use(cors(corsOptions));
app.use('/api', userRoute);
app.use('/api', blogRoute);

// Serve static files from the VitePress `dist` directory
app.use(express.static(path.join(__dirname, 'public/image/blog')));
app.use(express.static(path.join(__dirname, 'public/dist')));

app.post('/api/send-email-query', async (req, res) => {
    const { name, designation, email, phoneNumber, message, companyName, industryName } = req.body;
    try {
        const sent = await sendEmailQuery({ name, designation, email, phoneNumber, message, companyName, industryName });

        if (sent.error) {
            return res.status(500).json({ error: 'Error sending email' });
        }
        return res.status(200).json({ message: 'Email sent successfully' });
    } catch (error) {
        console.error('Error sending email:', error);
        return res.status(500).json({ error: 'Internal server error' });
    }
});

const replaceMetaTags = (html, blog) => {
    const updatedHtml = html
        .replace(/__META_OG_TITLE__/g, blog.title)
        .replace(/__META_OG_DESCRIPTION__/g, blog.description)
        .replace(/__META_OG_IMAGE__/g, `${process.env.PRO_ORIGIN}/${blog.banner}`)
        .replace(/__META_OG_URL__/g, `${process.env.PRO_ORIGIN}/blog-detail?id=${blog.id}`)
        .replace(/__META_OG_TYPE__/g, 'article');

    return updatedHtml;
};

app.get('/blog-detail', async (req, res) => {   
    const userAgent = req.headers['user-agent'];
    const isCrawler = /(googlebot|bot|crawl|slurp|spider|facebookexternalhit|LinkedInBot|Twitterbot)/i.test(userAgent);

    if (isCrawler) {
        const blogResponse = await blogService.read(req.query.id);
        if (!blogResponse || !blogResponse.data) {
            return res.status(404).send('Blog not found');
        }

        const blogDetailFilePath = path.resolve(__dirname, 'public', 'dist', 'blog-detail.html');
        let htmlContent = await fs.readFile(blogDetailFilePath, 'utf-8');
        htmlContent = replaceMetaTags(htmlContent, blogResponse.data);

        res.setHeader('Content-Type', 'text/html');
        return res.send(htmlContent);
    }

    res.sendFile(path.join(__dirname, 'public', 'dist', 'index.html'));
});

// Catch-all route to serve the index.html for any undefined routes (single-page app fallback)
app.get('*', (req, res) => {
    if (req.path === '/solutions') {
        res.sendFile(path.join(__dirname, 'public/dist/solutions.html'));
    } else if (req.path === '/pricing') {
        res.sendFile(path.join(__dirname, 'public/dist/pricing.html'));
    } else if (req.path === '/blog') {
        res.sendFile(path.join(__dirname, 'public/dist/blog.html'));
    } else if (req.path === '/contact-us') {
        res.sendFile(path.join(__dirname, 'public/dist/contact-us.html'));
    } else if (req.path === '/register') {
        res.sendFile(path.join(__dirname, 'public/dist/register.html'));
    } else if (req.path === '/sign-in') {
        res.sendFile(path.join(__dirname, 'public/dist/sign-in.html'));
    } else if (req.path === '/forgot-password') {
        res.sendFile(path.join(__dirname, 'public/dist/forgot-password.html'));
    } else if (req.path === '/reset-password') {
        res.sendFile(path.join(__dirname, 'public/dist/reset-password.html'));
    } else if (req.path === '/create-blog') {
        res.sendFile(path.join(__dirname, 'public/dist/create-blog.html'));
    } else if (req.path === '/update-blog') {
        res.sendFile(path.join(__dirname, 'public/dist/update-blog.html'));
    } else if (req.path === '/blog-detail') {
        res.sendFile(path.join(__dirname, 'public/dist/blog-detail.html'));
    } else {
        res.sendFile(path.join(__dirname, 'public/dist/index.html'));
    }
});

mongoose.connect(mongoDbString);
const database = mongoose.connection;
database.on('error', (error) => {
    console.error('Database connection error:', error);
});

database.once('connected', () => {
    console.log('Database Connected');
})

// Start Server
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT} in ${ORIGIN} mode`);
});
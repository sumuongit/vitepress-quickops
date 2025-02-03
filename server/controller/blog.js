const blogmodel = require('../model/blog');
const blogServiceLayer = require('../service/blog');
const fs = require('fs').promises;
const path = require('path');

const blogService = new blogServiceLayer();

exports.create = async function (req, res) {
    const blog = new blogmodel({
        title: req.body.title,
        author: req.body.author,
        date: new Date(req.body.date),
        category: req.body.category,
        content: req.body.content,
        description: req.body.description,
        banner: req.file ? req.file.filename : ''
    });

    if (!blog.title || !blog.author || !blog.date || !blog.category || !blog.content || !blog.description || !blog.banner) {
        return res.status(400).json({ message: "All fields are required." });
    }

    try {
        const blogToCreate = await blogService.create(blog);
        res.status(200).json(blogToCreate);
    }
    catch (error) {
        console.error("Error creating blog:", error);
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

exports.read = async function (req, res) {
    try {
        const blogResponse = await blogService.read(req.params.id);

        if (!blogResponse || !blogResponse.data) {
            return res.status(404).json({ error: 'Blog not found' });
        } else {
            res.status(200).json(blogResponse);
        }
    }
    catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// const replaceMetaTags = (html, blog) => {
//     const updatedHtml = html
//         .replace(/__META_OG_TITLE__/g, blog.title)
//         .replace(/__META_OG_DESCRIPTION__/g, blog.description)
//         .replace(/__META_OG_IMAGE__/g, `${process.env.PRO_ORIGIN}/${blog.banner}`)
//         .replace(/__META_OG_URL__/g, `${process.env.PRO_ORIGIN}/blog-detail?id=${blog.id}`)
//         .replace(/__META_OG_TYPE__/g, 'article');

//     return updatedHtml;
// };

// exports.read = async function (req, res) {
//     try {
//         const blogResponse = await blogService.read(req.params.id);

//         if (!blogResponse || !blogResponse.data) {
//             return res.status(404).json({ error: 'Blog not found' });
//         }

//         const blogData = blogResponse.data;

//         // Detect if request is from a web crawler (Google, Facebook, Twitter)
//         const userAgent = req.headers['user-agent'];
//         const isCrawler = /bot|crawl|slurp|spider/i.test(userAgent);
//         //const isCrawler = /(crawl|slurp|spider|facebookexternalhit)/i.test(userAgent);

//         console.log("User-Agent:", userAgent);
// console.log("Regex Test:", /(googlebot|bot|crawl|slurp|spider|facebookexternalhit|LinkedInBot|Twitterbot)/i.test(userAgent));


//         if (isCrawler) {
//             // Serve full HTML for SEO crawlers

//             // Read the template HTML file
//             const blogDetailFilePath = path.resolve(__dirname, '..', 'public', 'dist', 'blog-detail.html');
//             let htmlContent = await fs.readFile(blogDetailFilePath, 'utf-8');
//             htmlContent = replaceMetaTags(htmlContent, blogData);

//             res.setHeader('Content-Type', 'text/html');
//             res.setHeader('Cache-Control', 'no-cache, no-store, must-revalidate');
//             res.setHeader('Pragma', 'no-cache');
//             res.setHeader('Expires', '0');
//             return res.send(htmlContent);
//         }

//         res.json(blogResponse);
//     }
//     catch (error) {
//         console.error("Error in read function:", error);
//         res.status(500).json({
//             success: false,
//             message: error.message
//         });
//     }
// };

exports.readAll = async function (req, res) {
    try {
        const blogToReadAll = await blogService.readAll();
        res.status(200).json(blogToReadAll);
    }
    catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        })
    }
};

exports.update = async function (req, res) {
    try {
        if (req.file) {
            req.body.banner = req.file.filename;
        }

        const { title, author, date, category, content, description, banner } = req.body;
        if (!title || !author || !date || !category || !content || !description || !banner) {
            return res.status(400).json({ message: "All fields are required." });
        }

        const options = { new: true };
        const blog = await blogService.update(req.params.id, req.body, options);
        res.status(200).json(blog);
    }
    catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        })
    }
};

exports.delete = async function (req, res) {
    try {
        const blogToDelete = await blogService.delete(req.params.id);
        if (blogToDelete.banner) {
            const bannerPath = `server/public/image/blog/${blogToDelete.banner}`;
            await fs.unlink(bannerPath, (err) => {
                if (err) throw err;
            });
        }
        res.status(200).json({
            success: true,
            message: `The blog - ${blogToDelete.title} has been deleted!`
        })
    }
    catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        })
    }
};
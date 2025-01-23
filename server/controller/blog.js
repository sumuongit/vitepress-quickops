const blogmodel = require('../model/blog');
const blogServiceLayer = require('../service/blog');
const fs = require('fs').promises;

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
        const blogToRead = await blogService.read(req.params.id);
        res.status(200).json(blogToRead);
    }
    catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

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
        // const blogToUpdate = req.body;
        // console.log(req.file)
        // console.log(req.file.filename)
        // console.log(req.body)

        // if (!blogToUpdate.title || !blogToUpdate.author || !blogToUpdate.date || !blogToUpdate.category || !blogToUpdate.content || !blogToUpdate.description || !blogToUpdate.banner) {
        //     return res.status(400).json({ message: "All fields are required." });
        // }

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
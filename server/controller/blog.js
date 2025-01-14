const blogmodel = require('../model/blog');
const blogServiceLayer = require('../service/blog');
const fs = require('fs').promises;

const blogService = new blogServiceLayer();

exports.create = async function (req, res) {
    req.body.banner = req.file.filename;
    const blog = new blogmodel(req.body);

    if (!blog.title) {
        res.status(400).json({ message: "Title must not be empty" });
        return;
    }

    if (!blog.author) {
        res.status(400).json({ message: "Author must not be empty" });
        return;
    }

    if (!blog.date) {
        res.status(400).json({ message: "Date must not be empty" });
        return;
    }

    if (!blog.category) {
        res.status(400).json({ message: "Category must not be empty" });
        return;
    }

    if (!blog.content) {
        res.status(400).json({ message: "Content must not be empty" });
        return;
    }

    if (!blog.slug) {
        res.status(400).json({ message: "Slug must not be empty" });
        return;
    }

    if (!blog.banner) {
        res.status(400).json({ message: "Banner must not be empty" });
        return;
    }

    try {
        const blogToCreate = await blogService.create(blog);
        res.status(200).json(blogToCreate);
    }
    catch (err) {
        res.status(500).json({
            success: false,
            message: err.message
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
            message: err.message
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
            message: err.message
        })
    }
};

exports.update = async function (req, res) {
    try {
        if (req.file) {
            const banner = req.file.filename;
            req.body.banner = banner;
        }
        const blogToUpdate = req.body;
        const options = { new: true };
        const blog = await blogService.update(req.params.id, blogToUpdate, options);
        res.status(200).json(blog);
    }
    catch (error) {
        res.status(500).json({
            success: false,
            message: err.message
        })
    }
};

exports.delete = async function (req, res) {
    try {
        const blogToDelete = await blogService.delete(req.params.id);
        if (blogToDelete.banner) {
            const bannerPath = `client/public/img/blog/${blogToDelete.banner}`;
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
            message: err.message
        })
    }
};
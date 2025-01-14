const blogModel = require('../model/blog');

class blogData {
    async create(blog) {
        try {
            const result = await blog.save();
            return { success: true, data: result };
        } catch (err) {
            return { success: false, message: err.message };
        }
    }

    async read(id) {
        try {
            const result = await blogModel.findById(id);
            return { success: true, data: result };
        } catch (err) {
            return { success: false, message: err.message };
        }
    }

    async readAll() {
        try {
            const result = await blogModel.find().sort({ createdAt: 'desc' });
            return { success: true, data: result };
        } catch (err) {
            return { success: false, message: err.message };
        }
    }

    async update(id, blogToUpdate, options) {
        try {
            const result = await blogModel.findByIdAndUpdate(id, blogToUpdate, options);
            return { success: true, data: result };
        } catch (err) {
            return { success: false, message: err.message };
        }
    }

    async delete(id) {
        try {
            const result = await blogModel.findByIdAndDelete(id);
            return result;
        } catch (err) {
            return { success: false, message: err.message };
        }
    }
}

module.exports = blogData;
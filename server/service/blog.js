const blogDataLayer = require('../data/blog');
const blogData = new blogDataLayer();

class blogService {
    async create(blog) {
        try {
            const result = await blogData.create(blog);
            return result; 
        } catch (err) {
            return { success: false, message: err.message };
        }
    }

    async read(id) {
        try {
            const result = await blogData.read(id);
            return result; 
        } catch (err) {
            return { success: false, message: err.message };
        }
    }

    async readAll() {
        try {
            const result = await blogData.readAll();
            return result; 
        } catch (err) {
            return { success: false, message: err.message };
        }
    }

    async update(id, blogToUpdate, options) {
        try {
            const result = await blogData.update(id, blogToUpdate, options);
            return result; 
        } catch (err) {
            return { success: false, message: err.message };
        }
    }

    async delete(id) {
        try {
            const result = await blogData.delete(id);
            return result; 
        } catch (err) {
            return { success: false, message: err.message };
        }
    }
}

module.exports = blogService;
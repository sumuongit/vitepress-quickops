const mongoose = require('mongoose');
const bCrypt = require('bcryptjs');

const blogSchema = new mongoose.Schema({
    title: {
        rquired: true,   
        unique: true,  
        trim: true,    
        type: String
    },
    author: {
        required: true,   
        trim: true,        
        type: String
    },
    date: {
        required: true,    
        type: Date
    },
    category: {
        required: true,     
        trim: true,        
        type: String
    },
    slug: {
        required: true,     
        trim: true,        
        type: String
    },
    content: {
        required: true,    
        type: String
    },
    banner: {
        required: true,      
        type: String
    },
    createdAt: {
        default: Date.now,
        type: Date
    },
    updatedAt: {
        default: Date.now,
        type: Date
    }     
})

module.exports = mongoose.model('Blog', blogSchema);
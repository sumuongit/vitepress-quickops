const mongoose = require('mongoose');
const bCrypt = require('bcryptjs');

const blogSchema = new mongoose.Schema({
    title: {
        required: true,          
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
        type: String
    },
    description: {
        required: true,    
        type: String
    },
    content: {
        required: true,    
        type: String
    },
    banner: {
        required: true,      
        type: String
    }    
})

module.exports = mongoose.model('Blog', blogSchema);
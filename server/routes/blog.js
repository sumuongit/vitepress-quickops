const express = require('express');
const blogController = require('../controller/blog');
const jwtVerify = require('../middleware/jwt-verify');
const multerImageUpload = require('../middleware/multer-image-upload');
const router = express.Router();

router.post('/blog/create', jwtVerify.tokenVerify, multerImageUpload.imageUpload, blogController.create);
router.get('/blog/read/:id', blogController.read);
router.get('/blog/read-all', blogController.readAll);
router.patch('/blog/update/:id', jwtVerify.tokenVerify, multerImageUpload.imageUpload, blogController.update);
router.delete('/blog/delete/:id', jwtVerify.tokenVerify, blogController.delete);

module.exports = router;
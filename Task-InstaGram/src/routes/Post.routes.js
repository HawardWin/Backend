const express = require('express') 
const postRouter = express.Router()
const postController = require('../controller/post.controller')

postRouter.post('/create/:id' , postController.creatingPostController)

module.exports = postRouter
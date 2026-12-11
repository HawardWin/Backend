const express = require('express') 
const postRouter = express.Router()
const postController = require('../controller/post.controller')
const multer = require('multer')
const upload =  multer({storage : multer.memoryStorage()})

postRouter.post('/' , upload.single('Image') , postController.creatingPostController)
postRouter.get('/' , postController.getPostController) // user get their own all posts
postRouter.get('/details/:postid' , postController.getPostDetailsController  ) // user can get only own post detail

module.exports = postRouter
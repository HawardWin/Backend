const express = require('express') 
const postRouter = express.Router()
const postController = require('../controller/post.controller')
const multer = require('multer')
const upload =  multer({storage : multer.memoryStorage()})

const identifyUser = require('../middleware/auth.middleware')

postRouter.post('/' , upload.single('Image') , identifyUser , postController.creatingPostController)
postRouter.get('/' , identifyUser , postController.getPostController) // user get their own all posts
postRouter.get('/details/:postid' , identifyUser , postController.getPostDetailsController  ) // user can get only own post detail

module.exports = postRouter
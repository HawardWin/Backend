const express = require('express')
const userRouter = express.Router()

const identifyUser = require('../middleware/auth.middleware')
const followController = require('../controller/follow.controller')

userRouter.post('/follow/:id' , identifyUser, followController.followUserController)
userRouter.delete('/unfollow/:id' , identifyUser, followController.unFollowUserController)

module.exports = userRouter
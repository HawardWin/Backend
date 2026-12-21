const express = require('express')
const userRouter = express.Router()

const identifyUser = require('../middleware/auth.middleware')
const userController = require('../controller/user.controller')

userRouter.post('/follow/:id' , identifyUser, userController.followUserController)

module.exports = userRouter
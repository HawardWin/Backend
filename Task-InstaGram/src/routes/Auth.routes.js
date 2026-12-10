const express = require('express')
const authRouter = express.Router()
const authController = require('../controller/auth.controller')
const userModel = require('../Models/user.model')
const jwt = require("jsonwebtoken")
const bcrypt = require('bcrypt')

authRouter.post('/user/register' , authController.registerController)

authRouter.post('/protected' , async(req,res)=>{
      const data = req.cookies
      res.send(data)

})


authRouter.post('/user/login' ,authController.logInController ) 

module.exports = authRouter


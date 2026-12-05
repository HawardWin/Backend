const express = require('express')
const authRouter = express.Router()
const authController = require('../controller/auth.controller')

authRouter.post('/user/register' , authController.registerController)

authRouter.post('/protected' , async(req,res)=>{
      const data = req.cookies
      res.send(data)

})


authRouter.post('/user/login' ,authController.logInController ) 

module.exports = authRouter


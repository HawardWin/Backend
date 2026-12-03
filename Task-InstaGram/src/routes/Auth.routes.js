const express = require('express')
const authRouter = express.Router()
const userModel = require('../Models/user.model')
const jwt = require("jsonwebtoken")
const bcrypt = require('bcrypt')

authRouter.post('/user/register' , async (req,res)=>{
  const {userName ,email , password , bio , profilePic}  =  req.body
   

  const isUserAlreadyExist = await userModel.findOne({
    $or:[
      {userName},
      {email}    
    ]
  })

  if(isUserAlreadyExist){
    return res.status(409).json({
        message: 'user already exist' + (isUserAlreadyExist.email === email ? ' with this email' : 'with this username')
    })
  }

   const hashedPassword = await bcrypt.hash(password , 10)
   console.log(hashedPassword)
     const user = await userModel.create({
    userName, 
    email ,
    password : hashedPassword ,
    bio,
    profilePic
  })

  const token = await jwt.sign({
    id : user._id,
  }, process.env.JWT_SECRET ,
     {expiresIn: '1hr'}   
)

  res.cookie("jwt_token" , token)

  res.status(201).json({
    message : 'user id created successfully',
    user,
    token  })
})

authRouter.post('/protected' , async(req,res)=>{
      const data = req.cookies
      res.send(data)

})


authRouter.post('/user/login' , async(req,res)=>{
   const requestedCookie = req.cookies.jwt_token;
  
   const {email,userName , password} = req.body 

 const authorisedCookie = await jwt.verify(requestedCookie , process.env.JWT_SECRET)
   if(!authorisedCookie){
    return res.send('Cookie is not issued by our side')
  }

  let isUserExist = await userModel.findOne({
    $or : [
      {email},
      {userName}
    ]
  })

  if(!isUserExist){
    res.status(404).json({
    message: 'User does not exist'
  })

  }
  let isPasswordCorrect  = bcrypt.compare(password  , isUserExist.password) 
  if(!isPasswordCorrect){
    res.status(404).json({
    message : 'Your password is wronged'
  })
  }

  const token = jwt.sign({
    id:isUserExist._id 
  } , process.env.JWT_SECRET, {expiresIn : '1d'}
)
  res.status(200).json({
    message : 'log - in successfull' ,
    user : {
      userName ,
      email 
    },
    token
  })
}) 

module.exports = authRouter


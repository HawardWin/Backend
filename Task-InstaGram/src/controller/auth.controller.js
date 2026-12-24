const userModel = require('../Models/user.model')
const jwt = require("jsonwebtoken")
const bcrypt = require('bcrypt')

  async function registerController(req,res){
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
    userName
  }, process.env.JWT_SECRET ,
     {expiresIn: '1hr'}   
)

  res.cookie("jwt_token" , token)

  res.status(201).json({
    message : 'user id created successfully',
    user,
    token  })
}



async function logInController (req,res){
   const {email,userName , password} = req.body 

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

  const token = await jwt.sign({
    id:isUserExist._id ,
    userName : isUserExist.userName
  } , process.env.JWT_SECRET, {expiresIn : '1d'}
)
  res.cookie('JWT_token' , token)
  res.status(200).json({
    message : 'log - in successfull' ,
    user : {
      userName ,
      email 
    },
    token
  })
}

module.exports = {
    registerController ,
    logInController
}
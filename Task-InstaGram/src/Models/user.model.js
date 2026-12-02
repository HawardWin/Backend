const mongoose = require('mongoose')
const userSchema = new mongoose.Schema({
    userName : {
        type : String , 
        unique : [true, "Username already exist"] ,
        required : [true , "UserName is required"]
    },
    email : {
        type: String  ,
        unique : [true , "E-mail already exist" ],
        required : [true , "E-mail is required"]
    } ,
    password : {
        type: String ,
        required : [true , "Password is required" ],
    },

    bio : String ,
    profilePic : {
        type : String , 
        default : 'https://imgs.search.brave.com/YgFLh6Cq0TOVyVodW8elgtWezCnKDT1vTULz5cm0bEk/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9pbWcu/bWFnbmlmaWMuY29t/L3ByZW1pdW0tdmVj/dG9yL2RlZmF1bHQt/YXZhdGFyLXByb2Zp/bGUtaWNvbi1zb2Np/YWwtbWVkaWEtdXNl/ci1pbWFnZS1ncmF5/LWF2YXRhci1pY29u/LWJsYW5rLXByb2Zp/bGUtc2lsaG91ZXR0/ZS12ZWN0b3ItaWxs/dXN0cmF0aW9uXzU2/MTE1OC0zNDY3Lmpw/Zz9zZW10PWFpc19o/eWJyaWQmdz03NDAm/cT04MA'
    }
 })

 const userModel = mongoose.model('user' , userSchema)

 module.exports = userModel
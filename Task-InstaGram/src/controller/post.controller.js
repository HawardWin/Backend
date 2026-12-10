const postModel = require('../Models/post.model')
const {ImageKit , toFile } = require('@imagekit/nodejs')
const jwt = require('jsonwebtoken')

const imageKit = new ImageKit({
    privatekey : process.env.IMAGEKIT_PRIVATE_KEY
})

async function creatingPostController (req,res) {

        const {caption }= req.body
  
        const requestedCookie = req.cookies.JWT_token;

     if (!requestedCookie)
    { return res.status(401).json({error : 'Cookie is not provided , Unauthorized access'}) ;
}
   let decoded ;
   try{
     decoded = await jwt.verify(requestedCookie , process.env.JWT_SECRET)

   }
   catch(error){
    return res.status(401).json({
        error : 'Invalid token provided by you '
    })
   }
   
       



    // console.log( caption ,  req.file)
   
//   const response = await imageKit.files.upload({
//         file : await toFile(Buffer.from(req.file.buffer) , 'file')  ,
//         fileName : req.file.fieldname ,
//         folder : 'InstaGram'
//     })
  
  const post =  await  postModel.create({
        caption : req.body.caption ,
        imageUrl : response.url  , 
        user : decoded.id
    })

     
    res.status(201).json({
        message : 'post has been created' ,
        post
    })

}
  


module.exports = {
            creatingPostController
}
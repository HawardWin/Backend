const postModel = require('../Models/post.model')
const {ImageKit , toFile } = require('@imagekit/nodejs')
const jwt = require('jsonwebtoken')
const { post } = require('../routes/Post.routes')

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
   
  const response = await imageKit.files.upload({
        file : await toFile(Buffer.from(req.file.buffer) , 'file')  ,
        fileName : req.file.fieldname ,
        folder : 'InstaGram'
    })
  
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
  
async function getPostController (req,res) {
       const token = req.cookies.JWT_token
       let decode ;
    //    if(!token) return res.status(401).json({error : 'Empty token , Unathorized access'}) 
       try{
          decoded = jwt.verify(token , process.env.JWT_SECRET)
       }
       catch(error) {
        return res.status(401).json({error : 'Invalid token has provided , Unathorized access'})
       }
     
     const posts = await postModel.find({user : decoded.id})
 
    res.status(200).json({
        message : 'Posts fetched successfully' ,
        posts
    })
     
}

async function getPostDetailsController(req,res){
   const token =  req.cookies.JWT_token
   const postId = req.params.postid
   
   let decoded ;

   try{
    decoded = await jwt.verify(token , process.env.JWT_SECRET)
   } 
   catch(error) {
    return res.status(401).json({
        error : 'Invaild token , Unauthorized access'
    })
   }
  
 const post  =  await postModel.findById(postId)
 if(!post) return res.status(404).json({message : 'Post Not Found'})

  const postUser = post.user.toString()

 if(postUser !== decoded.id) return res.status(403).json({error : 'Frobidden Content'}) ;

  res.status(200).json({
    message : 'post fetched successfully' ,
    post
  })


}

module.exports = {
            creatingPostController ,
            getPostController ,
            getPostDetailsController
}
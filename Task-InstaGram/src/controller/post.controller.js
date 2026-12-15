const postModel = require('../Models/post.model')
const {ImageKit , toFile } = require('@imagekit/nodejs')
const jwt = require('jsonwebtoken')
const { post } = require('../routes/Post.routes')

const imageKit = new ImageKit({
    privatekey : process.env.IMAGEKIT_PRIVATE_KEY
})

async function creatingPostController (req,res) {

        const {caption }= req.body
    // console.log( caption ,  req.file)
   
  const response = await imageKit.files.upload({
        file : await toFile(Buffer.from(req.file.buffer) , 'file')  ,
        fileName : req.file.fieldname ,
        folder : 'InstaGram'
    })
  
  const post =  await  postModel.create({
        caption : req.body.caption ,
        imageUrl : response.url  , 
        user : req.user.id
    })

     
    res.status(201).json({
        message : 'post has been created' ,
        post
    })

}
  
async function getPostController (req,res) {
      
     
     const posts = await postModel.find({user : req.user.id})
 
    res.status(200).json({
        message : 'Posts fetched successfully' ,
        posts
    })
     
}

async function getPostDetailsController(req,res){
   const postId = req.params.postid
   const userId = req.user.id
  const post  =  await postModel.findById(postId)
 if(!post) return res.status(404).json({message : 'Post Not Found'})

  const postUser = post.user.toString()

 if(postUser !== userId) return res.status(403).json({error : 'Frobidden Content'}) ;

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
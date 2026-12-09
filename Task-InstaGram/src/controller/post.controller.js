const postModel = require('../Models/post.model')
const {ImageKit , toFile} = require('@imagekit/nodejs')

const imageKit = new ImageKit({
    privatekey : process.env.IMAGEKIT_PRIVATE_KEY 
})

async function creatingPostController (req,res) {
   
    const {caption }= req.body
    console.log( caption ,  req.file)

  const response = await imageKit.files.upload({
                   file : await  toFile(Buffer.from(req.file.buffer) , 'file') ,
                   fileName : req.file.fieldname
                   })

               res.send(response)    
                    }


module.exports = {
            creatingPostController
}
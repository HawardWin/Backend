const postModel = require('../Models/post.model')

async function creatingPostController (req,res) {
    const id = req.params
    const {caption , imageUrl}= req.body
    res.send(id)
}

module.exports = {
            creatingPostController
}
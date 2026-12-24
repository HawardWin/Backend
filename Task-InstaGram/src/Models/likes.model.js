const mongoose = require('mongoose')

const likeSchema = mongoose.Schema({
    post : {
        type : mongoose.Schema.Types.ObjectId,
        ref: 'posts' ,
        require : [true , 'Post is required to liked']
    } ,
    user : {
        type : String ,
        require : [true , 'User is required ']
    }
},
 {timestamps : true}
) 
    likeSchema.index({post : 1 ,user : 1} , {unique : true})
const likeModel = mongoose.model('likes' , likeSchema )


module.exports = likeModel
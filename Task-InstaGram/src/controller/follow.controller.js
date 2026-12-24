const userModel = require('../Models/user.model') 
 const followModel = require('../Models/follow.model')

 async function followUserController (req,res){
      const followee = req.params.id
      const follower = req.user.userName 
        
      if(!followee) return res.status(400).json({
        error : "followee must be required"
      });
           
    const isFolloweeExist = await userModel.findOne({userName : followee})
        //  console.log(isFolloweeExist)
    if(!isFolloweeExist ) return res.status(404).json({
        error : "User ,you are trying to follow, don't exist "
      });

    const isUserAlreadyFollow = await followModel.findOne({
        followee : followee ,
        follower : follower
    })
    
    if(isUserAlreadyFollow) return res.status(200).json({error : `You already follow ${followee}`})
    
    if(followee === follower) return res.status(400).json({error : "you can't follow yourself"});

      
   const response = await followModel.create({
        followee : followee ,
        follower : follower,
      } 
    ) 

    res.status(201).json({
        message : `You are following ${follower}` ,
        response
    })
}

async function unFollowUserController(req,res){
    const followee = req.params.id ;
    const follower = req.user.name ;
//  console.log(followee ,follower)

    let  followingId = await followModel.findOne({
        followee: followee ,
        follower : follower
    })
    if(!followingId) return res.status(200).json({
        message : `you aren't follow user ${followee}`
    })
     followingId = followingId._id
   const response = await followModel.findByIdAndDelete(followingId)

   res.status(202).json({
    message : `you unfollow user ${followee}`,
    
   })
}
module.exports  = {
    followUserController ,
    unFollowUserController
}
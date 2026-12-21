const userModel = require('../Models/user.model') 
 const followModel = require('../Models/follow.model')

 async function followUserController (req,res){
      const followee = req.params.id
      const follower = req.user.id.toString()
        
      if(!followee) return res.status(401).json({
        error : "followee box is empty"
      })
            // console.log(followee)
    const isFolloweeExist = await userModel.findById(followee)
        //  console.log(isFolloweeExist)
    if(!isFolloweeExist ) return res.status(401).json({
        error : "Followee don't exist "
      })

   const response = await followModel.create({
        followee : followee ,
        follower : follower,
      } 
    ) 

    res.status(201).json({
        message : `User follow followee successfully` ,
        response
    })
}

module.exports  = {
    followUserController
}
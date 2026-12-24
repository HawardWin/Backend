const jwt =  require('jsonwebtoken')

async function identifyUser(req,res,next){
   const requestedToken = req.cookies.JWT_token
    //  console.log(requestedToken)
    if(!requestedToken) return res.status(401).json({
        error : " token isn't provided , Unathorized Access  "
    }) ;
   
   let decoded  ;
   try{
   decoded =  await jwt.verify(requestedToken , process.env.JWT_SECRET)
     console.log(decoded.userName)
   } 
   catch (err) {
    res.status(401).json({
        error : 'invalid error , Unathorized access'
    })
   }
   
   req.user = decoded
    next()
}

module.exports = identifyUser
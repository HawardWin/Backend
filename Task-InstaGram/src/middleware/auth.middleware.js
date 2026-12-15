const jwt = require('jsonwebtoken')

async function identifyUser (req,res,next){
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

    req.user = decoded 
    next()
}

module.exports = identifyUser
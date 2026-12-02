const mongoose = require('mongoose')
async function connectedToDB(){
 await    mongoose.connect(process.env.MONGO_URL)
    console.log('connected to dataBase')
    
}

module.exports = connectedToDB
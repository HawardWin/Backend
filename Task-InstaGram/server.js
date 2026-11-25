require('dotenv').config()

const dns = require('node:dns');
dns.setServers(['8.8.8.8', '8.8.4.4']);

const server = require('./src/App')
const connectedToDB = require('./src/config/DataBase')
server.listen('3000' , ()=>{
    console.log('server has been created at port 3000')
})

connectedToDB()
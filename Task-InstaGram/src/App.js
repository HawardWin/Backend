
const express = require('express')
const authRouter = require('./routes/Auth.routes')
const app = express()
const cookieParser = require('cookie-parser')
app.use(express.json())
app.use(cookieParser())
app.use('/auth' , authRouter)

module.exports = app
const postRouter = require('./routes/Post.routes')
const express = require('express')
const authRouter = require('./routes/Auth.routes')
const app = express()
const cookieParser = require('cookie-parser')
app.use(express.json())
app.use(cookieParser())
app.use('/api/auth' , authRouter)
app.use('/api/post' , postRouter)

module.exports = app
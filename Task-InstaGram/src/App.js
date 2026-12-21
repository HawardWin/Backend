const postRouter = require('./routes/Post.routes')
const express = require('express')
const authRouter = require('./routes/Auth.routes')
const cookieParser = require('cookie-parser')
const userRouter = require('./routes/User.routes')

const app = express()

app.use(express.json())
app.use(cookieParser())
app.use('/api/auth' , authRouter)
app.use('/api/post' , postRouter)
app.use('/api/user' , userRouter)
module.exports = app
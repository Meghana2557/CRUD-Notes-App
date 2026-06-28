const {registerUser,loginUser,getMe} = require("../controllers/user")
const express = require("express")
const user_router = express.Router()

const {protect} = require("../middleware/userMiddleware")

user_router.post('/register',registerUser)
user_router.post('/login',loginUser)
user_router.get('/me',protect,getMe)


module.exports =  user_router
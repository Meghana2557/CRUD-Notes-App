const {registerUser,loginUser} = require("../controllers/user")
const express = require("express")
const user_router = express.Router()

user_router.post('/register',registerUser)
user_router.post('/login',loginUser)

module.exports =  user_router
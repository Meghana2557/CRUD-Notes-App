
const User = require("../models/Usermodel")
const bcrypt = require("bcrypt")
const jwt = require("jsonwebtoken")

const registerUser = async(req,res)=>{
    try{
        const {name,email,password} = req.body
        const userexists = await User.findOne({email})
        if(userexists){
            return res.status(400).json({message:"user already exists"})
        }
        const hashed_password = await bcrypt.hash(password,10)
        const user = await User.create({
            name,email,password:hashed_password
        })
        res.status(201).json({
            id:user._id,
            Username:user.name,
            email:user.email,
            token:generate_Token(user._id)
           })
    }
    catch(err){
        res.status(500).json({message:err.message})
    }
}

const loginUser = async(req,res)=>{
    try{
    const {email,password} = req.body
    const userexists = await User.findOne({email})
     if(!userexists){
        return res.status(404).json({message:"NO user exists"})
    }
    if(userexists){
        const userStatus = await bcrypt.compare(password,userexists.password)
        if(userStatus){
            res.status(200).json({
                  id:userexists._id,
                  name:userexists.name,
                  email:userexists.email,
                  token:generate_Token(userexists._id)
            })
        }
        else{
            res.status(401).json({message:"invalid credentials"})
        }
    }
   
}
catch(error){
    return res.status(500).json({message:error.message})
}
}

const getMe = async(req,res)=>{
    res.status(200).json(req.user)
}

const generate_Token = (id)=>{
    return jwt.sign({id},process.env.JWT_SECRET,{
        expiresIn:'2h'
    })
}

module.exports = {
    registerUser,
    loginUser,
    getMe
}
import athunticate from "./service/user.seevec.js"
import mongoose from "mongoose"
import bcrypt from "bcrypt"
import User from "./DB/models/user.model.js"
import Post from "./DB/models/post.model.js"
import JWT from "jsonwebtoken"
 const bootstrap = (app,express) => {
    app.post("/register",async (req,res) => {
     const {name,email,password} = req.body
     if(!name || !email || !password){
        return res.status(400).json({message:"All fields are required"})
     }
      const Email = await User.findOne({email})
      if(Email){
        return res.status(400).json({message:"User already exists"})
        const hashedPassword = await bcrypt.hash(password,10)

 const newUser = await User.create({name,email,password :hashedPassword})}
 return res.status(201).json({message:"User registered successfully"})
})
app.post("/login",async (req,res) => {
    const {email,password} = req.body   
    if(!email || !password){
        return res.status(400).json({message:"Email and password are required"})
     }
     const Email = await User.findOne({email})
     if(!Email){
        return res.status(400).json({message:"Can't find user"})
     }
     const Bass = await bcrypt.compare(password,Email.password)
        if(!Bass){
            return res.status(400).json({message:"Invalid password"})
        }
        const token = JWT.sign({id:Email._id},"123")
        return res.status(200).json({message:"Login successful",token})
})
 app.post("/createpost",athunticate,async (req,res) => {
    const {title,content,senderID} = req.body
    if(!title || !content || !senderID){
        return res.status(400).json({message:"Title, content and author are required"})
     }
     const Author = await User.findById(senderID)
     if(!Author){
        return res.status(400).json({message:"Can't find author"})
     }
     
     
     const newPost = await Post.create({title,content,author:senderID})

     return res.status(201).json({message:"Post created successfully",newPost}) 


 })
 app.get("/posts",athunticate,async (req,res) => {
    const posts = await Post.findById(req.user._id)
    return res.status(200).json({posts})
 })
}
 


export default bootstrap;
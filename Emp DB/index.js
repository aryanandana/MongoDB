import express, { json } from "express"
import dotenv from "dotenv"
import {admin} from "./Router/regroute.js"
import { login } from "./Router/adminreg.js"
import user from "./Router/employeelog.js"
import { authenticate } from "./Middleware/auth.js"
import checkadmin from "./Middleware/admin.js"
import mongoose from "mongoose"

dotenv.config()
const app=express()
app.use(json())
app.use('/',login)
app.use('/',user)
app.use('/',authenticate,checkadmin,admin)

const mongodbURI = process.env.MONGODB_URI || "mongodb://localhost:27017/EMPLOYEE-DATA"
mongoose.connect(mongodbURI).then(() => {
    console.log("MongoDB connected")
}).catch((err) => {
    console.log("MongoDB connection error:", err)
})


app.listen(process.env.PORT,(req,res)=>{
    console.log("App is listening to the port no:",process.env.PORT);
    
})


import express, { json } from "express"
import route from "./router/route.js"
import dotenv from "dotenv"
import {admin} from "./router/adminroute.js"
import { authenticate } from "./Middleware/auth.js"
import admincheck from "./Middleware/admin.js"
import user from "./router/courseroute.js"
import mongoose from "mongoose"

const app=express()
dotenv.config()
app.use(json())
app.use('/',route)
app.use('/',authenticate,user)
app.use('/',authenticate,admincheck,admin)

const mongodbURI = process.env.MONGODB_URI || "mongodb://localhost:27017/KBA-COURSE"
mongoose.connect(mongodbURI).then(() => {
    console.log("MongoDB connected")
}).catch((err) => {
    console.log("MongoDB connection error:", err)
})


app.listen(process.env.PORT,()=>{
    console.log("port is listening to port no:",process.env.PORT)
})
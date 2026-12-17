import express, { json } from "express"
import dotenv from "dotenv"
import bookroute from "./Router/bookRoute.js"
import mongoose from "mongoose"
dotenv.config()


const app=express()
app.use(json())
app.use('/',bookroute)

const mongodbURI = process.env.MONGODB_URI

mongoose.connect(mongodbURI)
.then(() => {
    console.log("MongoDB connected")

    app.listen(process.env.PORT, () => {
        console.log("The app is listening to the port no:", process.env.PORT)
    })
})
.catch((err) => {
    console.log("MongoDB connection error:", err)
})
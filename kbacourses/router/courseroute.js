import { Router } from "express"
// import { course } from "./adminroute.js"
import Course from "../models/courseModel.js"
const user=Router()

// user.get('/getCourseByName',(req,res)=>{
//     try{
//         const key=req.query.CourseName
//         const result=course.get(key)
//         if(result){
//             res.status(200).json({result})
//         }
//         else{
//             res.status(404).json({msg:"Course not found"})
//         }

//     }
//     catch(error){
//         res.status(500).json({msg:"Internal Server error"})
        
//     }
// })

//getCourseByName

user.get('/getCourseByName', async (req, res) => {
    try {
        const key = req.query.CourseName;

        const result = await Course.findOne({ CourseName: key });
        // console.log("result=" + result);
        if (result) {
            res.status(200).json({ result });
        }
        else {
            res.status(404).json({ msg: "Course not found" });
        }

    }
    catch (err) {
        console.log(err)
        res.status(500).json({
            msg: "Internal Server Error"
        });
    }
});

//getcourse:name

// user.get('/getcourse/:name',(req,res)=>{
//     try{
//         const key=req.params.name
//         const result=course.get(key)
//         if(result){
//             res.status(200).json({result})
//         }
//         else{
//             res.status(404).json({msg:"Course not found"})
//         }

//     }
//     catch(error){
//         res.status(500).json({msg:"Internal Server error"})
        
//     }

// })

user.get('/getCourse/:name', async (req, res) => {
    try {
        const key = req.params.name;

        // const result = course.get(key);
        const result = await Course.findOne({ CourseName: key });

        if (result) {
            res.status(200).json({ result });
        }
        else {
            res.status(404).json({ msg: "Course not found" });
        }

    }
    catch (err) {
        res.status(500).json({
            msg: "Internal Server Error"
        });
    }
});

//getAllCourses

// user.get('/getAllCourse',(req,res)=>{
//     try{
//         res.status(200).json(Object.fromEntries(course))
//     }
//     catch{
//         res.status(500).json({msg:"Internal Server error"})
//     }
// })

user.get("/getAllCourse", async (req, res) => {
    try {
        // res.status(200).json(Object.fromEntries(course))
        const allCourses = await Course.find();
        res.status(200).json(allCourses);
    }
    catch {
        res.status(500).json("Internal Server Error")
    }
})

export default user
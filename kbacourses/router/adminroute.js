import { Router } from "express";
import Course from "../models/courseModel.js";
const admin=Router()

const course=new Map()
const carts=new Map()

// admin.post('/course',async(req,res)=>{
    
// try {
//         const key = req.query.CourseName;

//         const result = await Course.findOne(: key });
//         console.log("result=" + result);
//         if (result) {
//             res.status(200).json({ result });
//         }
//         else {
//             res.status(404).json({ msg: "Course not found" });
//         }

//     }
//    catch (err) {
//         console.log(err)
//         res.status(500).json({
//             msg: "Internal Server Error"
//         });
//     }
// })

admin.post('/addCourse', async (req, res) => {
  try {
    const { CourseName, CourseId, CourseType, Description, Price } = req.body
    // if (course.get(CourseName)) {
    if (await Course.findOne({ CourseName: CourseName })) {
      return res.send("course already exist")
    }
    else {
      // course.set(CourseName, { CourseId, CourseType, Description, Price })
      const newCourse = new Course({
        CourseName: CourseName,
        CourseId: CourseId,
        CourseType: CourseType,
        Description: Description,
        Price: Number(Price)
      });
      await newCourse.save();
      return res.send("course added successfully")
    }
  }

  catch (error) {
    console.error(error);
    res.send("something went wrong")
  }
})


//PUT

// admin.put('/UpdateCourse',(req,res)=>{
//     try{
//         const {CourseName,CourseId,CourseType,Description,Price}=req.body
//         if(course.get(CourseName)){
//             course.set(CourseName,{
//                 CourseId,
//                 CourseType,
//                 Description,
//                 Price
//             })
//         res.status(200).json({msg:"Course updated Successfully"})  
//         } 
//         else{
//             res.status(404).json({msg:"Course not found"})
            
//         } 
//     }
//     catch{
//          res.status(500).json({msg:"Something gone wrong"})
//     }
// })

admin.put('/updateCourse', async(req, res) => {
  try {
    const { CourseName, CourseId, CourseType, Description, Price } = req.body;
    // if (course.get(CourseName)) {
    //   course.set(CourseName, { CourseId, CourseType, Description, Price });
    if (await Course.findOne({ CourseName: CourseName })) {
      await Course.updateOne({ CourseName: CourseName }, {
        CourseIdourseId: CourseId,
        CourseType: CourseType,
        Description: Description,
        Price: Number(Price)
      });

      res.status(200).json({ msg: "Course details updated succesfully" })
    }
    else {
      res.status(404).json({ msg: "Course not found" })
    }
  }
  catch {
    res.status(500).json({ msg: 'Something gone wrong' })
  }
})


//PATCH

// admin.patch('/updateCourse1',(req,res)=>{
//     try{
//         const{CourseName,Price}=req.body
//         const result=course.get(CourseName)
//         if(result){
//             course.set(CourseName,{
//                 CourseId:result.CourseId,
//                 CourseType:result.CourseType,
//                 Description:result.Description,
//                 Price
//             })
//             res.status(200).json({msg:"Course updated Successfully"})
//         }
//         else{
//             res.status(404).json({msg:"Course not found"})
//         }

//     }
//     catch{
//         res.status(500).json({msg:"Something gone wrong"})
        
//     }
// })
admin.patch('/updateCourse1', async (req, res) => {
  try {
    const { CourseName, Price } = req.body;
    // const result = course.get(CourseName);
    const result = await Course.findOne({ CourseName: CourseName });
    console.log(result);
    if (result) {
      // course.set(CourseName, { CourseId: result.CourseId, CourseType: result.CourseType, Description: result.Description, Price })
      await Course.updateOne({ CourseName: CourseName }, { Price: Number(Price) });
      res.status(200).json({ msg: "Course Updated" })
    }
    else {
      res.status(404).json({ msg: "Course doesnt exist" })
    }
  }
  catch {
    res.status(500).json({ msg: "Something went wrong" })
  }
})

//DELETE

// admin.delete('/deleteCourse',(req,res)=>{
//     try{
//         const{CourseName}=req.body
//         if(course.get(CourseName)){
//             course.delete(CourseName)
//             res.status(200).json({msg:'Course deleted succesfully'})
//         }
//        else{
//         res.status(404).json({msg:'Course not found'})
//        }

//     }
//     catch{
//         res.status(500).json({msg:"Something went wrong"})
//     }
// })

admin.delete('/deleteCourse', async (req, res) => {
  try {
    const { CourseName } = req.body;
    // if (course.get(CourseName)) {
    //   course.delete(CourseName)
    if (await Course.findOne({ CourseName: CourseName })) {
      await Course.deleteOne({ CourseName: CourseName });
      res.status(200).json({ msg: 'Course deleted successfully' })
    }
    else {
      res.status(404).json({ msg: 'Course not found' })
    }
  }
  catch {
    res.status(500).json({ msg: 'Something went wrong' })
  }
})


//new map added

admin.post('/addtoCart',(req,res)=>{

    try{
    const {CourseName,Price}=req.body
    const UserName=req.name

    if(!CourseName || !Price || !UserName){
        return res.status(400).json({msg:"Please enter all field"})
    }
    
    if(!carts.has(UserName)){
        carts.set(UserName,new Map())
    }

    const Usercart=carts.get(UserName)

    if(Usercart.has(CourseName))
        {
        const item=Usercart.get(CourseName)
        item.quantity += 1
        Usercart.set(CourseName,item)

    }
    else{
        Usercart.set(CourseName,{
            CourseName,
            Price,
            quantity:1
        })
        res.status(200).json({msg:"Item added to cart",cart:Object.fromEntries(Usercart)})
    }
}
catch{
    res.status(500).json({msg:"Something went wrong"})
}
})













export { admin,course }
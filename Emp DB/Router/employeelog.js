
import { Router } from "express"
import bcrypt from "bcrypt"
import jwt from "jsonwebtoken"
// import { admnlog } from "./adminreg.js"
// import { data } from "./regroute.js"
import Employee from "../Models/employeeModel.js"

const user = Router()

// user.post('/employeeLogin', async(req,res)=>{
//     try{
//         const {EmployeeId, Password} = req.body

//         const result = data.get(EmployeeId)
//         const admn = admnlog.get(EmployeeId)
        
//         if(result || admn){

//         if(result){
//             const valid = await bcrypt.compare(Password,result.newPassword)

//             if(valid){

//                 const token = jwt.sign({EmployeeId, UserRole:result.UserRole},process.env.SECRET_KEY,{expiresIn:"1h"})
//                     console.log(token);
//                     if(token)
//                     {                 
//                     res.cookie('authtoken',token,{
//                     httpOnly:true})
//                     return res.status(200).json({msg:"Successfully logged in!"})
//                     }               
//             else{
//                 res.status(400).json({msg:"Something went wrong while generating token"})
//             }
//         }
//             else{
//                 return res.status(401).json({msg:"Incorrect EmployeeID/Password"})
//             }
//         }

//         else if(admn)
//             {
//             const valid = await bcrypt.compare(Password,admn.newPassword)

//             if(valid)
//                 {
//                 const token = jwt.sign({EmployeeId, UserRole:admn.UserRole},process.env.SECRET_KEY,{expiresIn:"1h"})
//                 console.log(token);
//                 if(token)
//                 {
//                 res.cookie('authtoken',token,
//                 {httpOnly:true})
//                 return res.status(200).json({msg:"Login Successful!"})
//                 }
//                 else{
//                     res.status(400).json({msg:"Something went wrong while generating token."})
//             }
//         }
//             else{
//                 return res.status(401).json({msg:"Incorrect EmployeeID/Password"})
//             }
//         }
//     }

//         else{
//             return res.status(401).json({msg:"EmployeeId not found."})
//         }
//     }

//     catch{
//         res.status(400).json({msg:"Something went Wrong."})
//     }
// })

user.post('/employeeLogin', async (req, res) => {
    try {
        const { EmployeeId, Password } = req.body

        const result = await Employee.findOne({ EmployeeId })

        if (!result) {
            return res.status(401).json({ msg: "EmployeeId not found." })
        }

        const valid = await bcrypt.compare(Password, result.Password)

        if (!valid) {
            return res.status(401).json({msg: "Incorrect EmployeeID/Password"})
        }

        const token = jwt.sign({EmployeeId: result.EmployeeId,UserRole: result.UserRole},process.env.SECRET_KEY,{ expiresIn: "1h" })

        res.cookie('authtoken', token, {
            httpOnly: true
        })

        return res.status(200).json({msg: "Successfully logged in!"})
    }
    catch (error) {
        return res.status(500).json({msg: "Something went wrong.", error: error.message})
    }
})

export default user

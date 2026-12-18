
import { Router } from "express";
import bcrypt from "bcrypt"
import Employee from "../Models/employeeModel.js";


const admin=Router()
// const data=new Map()

// admin.post('/registerEmployee', async(req,res)=>{
//     try{
//         const {EmployeeName, EmployeeId, Email, Password ,UserRole}=req.body

//         if(!EmployeeName || !EmployeeId || !Email || !Password || !UserRole){
//             res.status(400).json({msg:"Please enter all field"})
//         }
//         else{
//             const result=data.get(EmployeeId)

//             if(result){
//                 res.status(400).json({msg:"EmployeeId already exist"})
//             }
//             else{
//                 const newPassword=await bcrypt.hash(Password,10)

//                 if(newPassword){
//                     data.set(EmployeeId,{
//                         EmployeeName,
//                         Email, 
//                         newPassword,
//                         UserRole
//                     })
//                     res.status(201).json({msg:"Employee Added Successfully."})
//                     console.log("Employee added");  
//                 }
//                 else{
//                     res.status(400).json({msg:"Something went wrong while hashing!"})
//                 }
//             }
//         }        
//     }
//     catch{
//         res.status(400).json({msg:"Something went wrong"})
//     }
// })

//POST REGISTER EMPLOYEE

admin.post('/registerEmployee', async (req, res) => {
    try {
        const { EmployeeName, EmployeeId, Email, Password } = req.body

        if (!EmployeeName || !EmployeeId || !Email || !Password) {
            return res.status(400).json({ msg: "Please enter all fields" })
        }

        const existingEmployee = await Employee.findOne({
            $or: [{ EmployeeId }, { Email }]
        })

        if (existingEmployee) {
            return res.status(400).json({
                msg: "EmployeeId or Email already exists"
            })
        }

        const newPassword = await bcrypt.hash(Password, 10)

        const employee = new Employee({
            EmployeeName,
            EmployeeId,
            Email,
            Password: newPassword,
            UserRole: "employee"
        })

        await employee.save()

        return res.status(201).json({
            msg: "Employee Added Successfully."
        })
    }
    catch (error) {
        return res.status(500).json({
            msg: "Something went wrong",
            error: error.message
        })
    }
})

// GET Employee By ID
// admin.get("/getEmployeeById/:id", (req, res) => {
//     try {
//         const key = req.params.id
//         const result = data.get(key)

//         if (result)
//             res.status(200).json({ result })
//         else
//             res.status(404).json({ msg: "Employee not Found" })
//     }
//     catch {
//         res.status(400).json({ msg: "Something went wrong " })
//     }
// })


admin.get("/getEmployeeById/:id", async (req, res) => {
    try {
        const result = await Employee.findOne({
            EmployeeId: req.params.id
        })

        if (result) {
            return res.status(200).json({ result })
        }

        return res.status(404).json({ msg: "Employee not Found" })
    }
    catch (error) {
        return res.status(500).json({ msg: "Something went wrong" })
    }
})


// GET All Employees
// admin.get("/getAllEmployees", (req, res) => {
//     try {
//         res.status(200).json(Object.fromEntries(data))
//     }
//     catch {
//         res.status(400).json({ msg: "Empty Data " })
//     }
// })

admin.get("/getAllEmployees", async (req, res) => {
    try {
        const result = await Employee.find()

        return res.status(200).json({ result })
    }
    catch (error) {
        return res.status(500).json({ msg: "Something went wrong" })
    }
})

// PUT

// admin.put("/updateEmployee", async (req, res) => {
//     try {
//         const { EmployeeName, EmployeeId, Email,UserRole ,Password} = req.body
//         const result = data.get(EmployeeId)

//         if (result) {
//             const newPassword = await bcrypt.hash(Password, 10)

//             if (newPassword) {
//                 data.set(EmployeeId, {
//                     EmployeeName,
//                     Email,
//                     newPassword,
//                     UserRole
//                 })
//                 return res.status(200).json({ msg: "Employee details Updated Successfully" })
//             }
//             else {
//                 return res.status(400).json({ msg: "Something went wrong while hashing " })
//             }
//         }
//         else {
//             res.status(404).json({ msg: "Employee not found." })
//         }
//     }
//     catch {
//         res.status(400).json({ msg: "Something went wrong " })
//     }
// })

admin.put("/updateEmployee", async (req, res) => {
    try {
        const { EmployeeName, EmployeeId, Email,Password } = req.body

        if (!EmployeeName || !EmployeeId || !Email || !Password) {
            return res.status(400).json({ msg: "Please enter all fields" })
        }

        const result = await Employee.findOne({ EmployeeId })

        if (!result) {
            return res.status(404).json({ msg: "Employee not found." })
        }

        const newPassword = await bcrypt.hash(Password, 10)

        result.EmployeeName = EmployeeName
        result.Email = Email
        result.Password = newPassword

        await result.save()

        return res.status(200).json({
            msg: "Employee details Updated Successfully"
        })
    }
    catch (error) {
        return res.status(500).json({ msg: "Something went wrong" })
    }
})


// PATCH
// admin.patch("/updateEmployee1", (req, res) => {
//     try {
//         const { EmployeeId, Email } = req.body
//         const result = data.get(EmployeeId)

//         if (result) {
//             data.set(EmployeeId,{
//                 EmployeeName:result.EmployeeName,
//                 EmployeeId:result.EmployeeId,
//                 Email,
//                 Password:result.newPassword,
//                 UserRole:result.UserRole,
//             })

//             res.status(201).json({msg:"Employee's mail Updated Successfully"})
//         }
//         else {
//             res.status(404).json({ msg: "Employee not found." })
//         }
//     }
//     catch {
//         res.status(400).json({ msg: "Something went wrong " })
//     }
// })


admin.patch('/updateEmployee1', async (req, res) => {
    try {
        const { EmployeeId, Email } = req.body
        console.log("Request body:", req.body)

        const result = await Employee.findOne({ EmployeeId: EmployeeId })

        console.log("Received EmployeeId:", EmployeeId)
        console.log("Email:", Email)

        if (result) {
            await Employee.updateOne(
                { EmployeeId: EmployeeId },
                { Email: Email }
            )

            return res.status(200).json({
                msg: "Employee's mail Updated Successfully"
            })
        }
        else {
            return res.status(404).json({
                msg: "Employee not found"
            })
        }
    }
    catch {
        return res.status(500).json({
            msg: "Something went wrong"
        })
    }
})


// DELETE
// admin.delete("/deleteEmployee", (req, res) => {
//     try {
//         const {EmployeeId} = req.body

//         if (data.has(EmployeeId))
//          {
//             data.delete(EmployeeId)
//             res.status(200).json({ msg: "Employee Deleted Successfully" })
//         }
//         else {
//             res.status(404).json({ msg: "Employee not found." })
//         }
//     }
//     catch {
//         res.status(400).json({ msg: "Something went wrong " })
//     }
// })


admin.delete("/deleteEmployee", async (req, res) => {
    try {
        const { EmployeeId } = req.body

        const result = await Employee.findOneAndDelete({ EmployeeId })

        if (!result) {
            return res.status(404).json({ msg: "Employee not found." })
        }

        return res.status(200).json({
            msg: "Employee Deleted Successfully"
        })
    }
    catch (error) {
        return res.status(500).json({ msg: "Something went wrong" })
    }
})

export {admin}

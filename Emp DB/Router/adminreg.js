
import { Router } from "express"
import bcrypt from "bcrypt"
import Employee from "../Models/employeeModel.js"

const login = Router()
// const admnlog = new Map()

// login.post('/log',async(req,res)=>{
//     try{
//         const {Password,UserRole} = req.body

//         const newPassword = await bcrypt.hash(Password,10)

//         if(newPassword){
//             admnlog.set('ADMNID',{
//                 newPassword,
//                 UserRole
//             })

//             return res.status(200).json({msg:"Admin registered Successfully"})
//         }
//         else{
//             return res.status(400).json({msg:"Something went wrong in hashing!"})
//         }
//     }
//     catch{
//         res.status(400).json({msg:"Something went wrong."})
//     }
// })
// export {login,admnlog}

login.post('/log', async (req, res) => {
    try {
        const { Password } = req.body

        if (!Password) {
            return res.status(400).json({ msg: "Password is required" })
        }

        const existingAdmin = await Employee.findOne({ EmployeeId: "ADMNID" })

        if (existingAdmin) {
            return res.status(400).json({ msg: "Admin already registered" })
        }

        const newPassword = await bcrypt.hash(Password, 10)

        const admin = new Employee({
            EmployeeName: "Admin",
            EmployeeId: "ADMNID",
            Email: "admin@",
            Password: newPassword,
            UserRole: "admin"
        })

        await admin.save()

        return res.status(201).json({
            msg: "Admin registered successfully"
        })
    }
    catch (error) {
        return res.status(500).json({
            msg: "Something went wrong.",
            error: error.message
        })
    }
})

export { login }




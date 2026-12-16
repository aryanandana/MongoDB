import { Router } from "express"
import bcrypt from "bcrypt"
import jwt from "jsonwebtoken"
import User from "../models/userModel.js"

const route = Router()
// const user = new Map()


route.post('/signup', async (req, res) => {
    try {

        const { FirstName, LastName,UserName,Password,UserRole } = req.body

        if (!FirstName || !LastName || !UserName || !Password || !UserRole) {
            res.status(400).json({ msg: "Please enter all field" })
        }
        console.log("Username:",UserName)

        // try {
        //     const newpassword = await bcrypt.hash(Password, 10)
        //     console.log("Hashed password:", newpassword)

        //     if (user.get(UserName)) 

        //     {
        //         console.log("user exist");
        //         res.status(400).send("user exist")
        //     }
        //     else {
        //         user.set(UserName, {
        //             UserName,
        //             FirstName,
        //             LastName,
        //             UserRole,
        //             newpassword
        //         }
        //         )
        //         res.status(200).json({ msg: "Registered Successfully" })
        //     }

        // }
        // catch(error) {
        //     return res.status(500).json({ msg: "Something went wrong "})
        //  }
        try {
            const newPassword = await bcrypt.hash(Password, 10)
            console.log(newPassword);

        const result = await User.findOne({ userName: UserName })

        if (result) {
                return res.status(400).json({ msg: "user already exist" })
            }
        
         else {
                const user = new User({
                    firstName: FirstName,
                    lastName: LastName,
                    userName: UserName,
                    password: newPassword,
                    userRole: UserRole
                });

                await user.save();
                return res.status(201).json({ msg: "user registered successfully" })
            }          
    }
     catch (err) {
            return res.send("something happened during password hashing")
        }
    }
        catch (err) {
        return res.send("something went wrong")
    }
})

//Login

route.post('/login', async (req, res) => {
    try {
        const { UserName, Password } = req.body
        // const result = user.get(UserName)
        const result = await User.findOne({ userName: UserName })

        console.log(result);

        if (!result) {
            return res.status(401).json({ msg: "user not registered" })
        }
        const valid = await bcrypt.compare(Password, result.password)
        // if(valid){
        //     return res.send("user logged in successfully")
        // }
        // else{
        //     return res.send("Incorrect username/Password")
        // }
        if (valid) {
            const token = jwt.sign({ UserName, UserRole: result.userRole }, process.env.SECRET_KEY, { expiresIn: '1h' })
            console.log(token);
            if (token) {
                res.cookie('authToken', token, {
                    httpOnly: true
                })
                res.status(200).json({ msg: 'Succesfully loggedin' })
            }
            else {
                res.status(400).json({ msg: 'Something wrong in token generation' })
            }
        }
        else {
            return res.status(401).json({ msg: "Incorrect username/Password" })
        }

    }
    catch (err) {
        console.log(err);
        
        res.send("something went wrong")
    }
})

export default route
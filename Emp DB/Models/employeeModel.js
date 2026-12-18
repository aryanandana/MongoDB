import { Schema } from "mongoose";
import { model } from "mongoose";

const employeeSchema = new Schema({
    EmployeeName: {type: String,required: true},
    EmployeeId: {type: String,required: true,unique: true},
    Email: {type: String,required: true,unique: true },
    Password: {type: String,required: true},
    UserRole: {type: String,required: true,
    enum: ["admin", "employee"]}
})

const Employee =model("employee", employeeSchema)

export default Employee
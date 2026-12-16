import { Schema } from "mongoose";
import { model } from "mongoose";

const courseSchema = new Schema({
    CourseName: { type: String, unique: true },
    CourseId: String,
    CourseType: String,
    Description: String,
    Price: Number
});

const Course = model("courses", courseSchema);

export default Course;
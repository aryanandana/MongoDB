import { Schema } from "mongoose";
import { model } from "mongoose";

const bookSchema=new Schema({
    Title: { type: String, unique: true },
    Author: String,
    Price: Number,
    PublishedYear: Number,
    Availability: Boolean
})

const Book=model("Books",bookSchema)

export default Book
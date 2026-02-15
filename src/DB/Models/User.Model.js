import mongoose from "mongoose";

const schemaUser = new mongoose.Schema({
    name: { 
        type: String,
         required: true 
        },
    email: {
         type: String, 
        required: true, 
        unique: true 
    },
    password: {
         type: String, 
         required: true 
        },
    phone: { 
        type: String,
         required: true 
        },
    age: { 
        type: Number,
         min: [18, "Must be between 18 and 60"], 
         max: [60, "Must be between 18 and 60"] }
},{
    timestamps:true,
    toObject:true
})



const userModel = mongoose.model("user", schemaUser)


export default userModel
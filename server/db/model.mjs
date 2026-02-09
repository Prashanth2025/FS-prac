import mongoose from "mongoose";


let userSchema= new mongoose.Schema({
    name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  age:{type: Number,require:true},
 password: { type: String, required: true },
  createdAt:{type:Date,default:Date.now},
  auth_token:{type:String}
},{timestamps:true})

userSchema.index({age:1})
let User = mongoose.model("User",userSchema)
export default User
import User from "../db/model.mjs";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

const saltRounds = 10;
export const Signup = async (req, res) => {
  try {
    let { name, email, password } = req.body;
    if (!name || !email || !password) {
      return res.status(400).json({ msg: "enter all the fields" });
    }
    const validateUser = await User.findOne({ email });
    if (validateUser) {
      return res.status(400).json({ msg: "email exists" });
    }
    const hashPassword = await bcrypt.hash(password, saltRounds);
    const newUser = new User({ name, email, password: hashPassword });
    await newUser.save();
    const returnToUser = {
      _id: newUser._id,
      name: newUser.name,
      email: newUser.email,
    };
    res.status(201).json({ msg: "user created", returnToUser });
  } catch (error) {
    return res.status(500).json({ msg: "internal server error" });
  }
};

export const Login = async (req, res) => {
  try {
    let { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ msg: "enter all the fields to login" });
    }
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(400).json({ msg: "email is incorrect" });
    }
    const passwordMatch = await bcrypt.compare(password, user.password);
    if (!passwordMatch) {
      return res.status(400).json({ msg: "passoword is incorrect" });
    }


    if (!process.env.JWT_SEC) {
      console.error("JWT_SEC is not defined in .env");
      return res.status(500).json({ msg: "JWT secret not configured" });
    }

    const token =jwt.sign({userId:user._id},process.env.JWT_SEC,{expiresIn:"1h"}) 
user.auth_token=token
await user.save()
res.cookie("auth_token",token,{
    httpOnly:true,
    sameSite:"lax",
    secure:false
})
const User_safe=({id:user._id,name:user.name,email:user.email})
return res.status(200).json({msg:"login successfull",User_safe})
  } catch (error) {
        return res.status(500).json({ msg: "internal server error in login" ,error});

  }
};

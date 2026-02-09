import User from "../db/model.mjs";
import mongoose from "mongoose";
import bcrypt from "bcrypt"

let SALT_ROUNDS=10
export let createUser = async (req, res) => {
  try {
    let { name, email,age,password } = req.body;
    if (!name || !email || !age || !password) {
      return res.status(400).json({ msg: "email and password is required" });
    }
let hashPassword=await bcrypt.hash(password,SALT_ROUNDS)
    const user = new User({ name, email,age,password:hashPassword });
    await user.save();
    return res.status(201).json({ msg: "user created succesfully", user });
  } catch (error) {
    res.status(500).json({ msg: error.message ,my:"from creay"});
  }
};

export let getUser = async (req, res) => {
  try {
    let { filter, value } = req.query;
    let users;
    if (filter && value) {
      let query = { [filter]: new RegExp(value, "i") };
      users = await User.find(query);
    } else {
      users = await User.find();
    }
    res.status(200).json({ users: users });
  } catch (error) {
    res.status(500).json({ msg: error.message });
  }
};

export let deleteUser = async (req, res) => {
  try {
    let deleteuser = await User.findByIdAndDelete(req.params.id);
    if (!deleteuser) {
      return res.status(404).json({ msg: "user deleted sucessfully" });
    }
    res.json({ msg: "user deleted sucessfully", Deleteduser: deleteuser });
  } catch (error) {
    res.status(500).json({ msg: error.message });
  }
};

export let updateUser = async (req, res) => {
  try {
    const { name, email } = req.body;
    if (!name || !email) {
      return res
        .status(400)
        .json({ msg: "email and password is required to update" });
    }
    let updateuser = await User.findBy(req.params.id, 
        { name, email });
        if(!updateUser) return res.status(404).json({ msg: "User not found" });
        res.status(201).json({msg:"user updated sucessfully",updateUser})
  } catch (error) {
        res.status(500).json({ msg: error.message });

  }
};


export let getByage= async(req,res)=>{
  try {
    let {type}=req.query

    let filter={}
    if(type==="under"){
      filter.age={$lt:18}
    }else if(type === "above"){
      filter.age={$gte:18}
    }else{
      return res.status(400).json({msg:"inavlid type"})
    }

    const users= await User.find(filter);
    return res.status(200).json({msg:users})
    }

   catch (error) {
    res.status(500).json({ message: error.message });
  }
}


export let ageStats= async (req,res)=>{
  try {
    const result= await User.aggregate([
      {
        $match:{age:{$gte:0}}
      },
      {
        $group:{
          _id:{
            $cond:[
              {$lt:["$age",18]  },
              "Under 18",
              "18 And above"
            ]
          },
          totalUsers:{$sum:1}
        }
      }
    ])
    res.status(200).json(result)
  } catch (error) {
    
  }
}
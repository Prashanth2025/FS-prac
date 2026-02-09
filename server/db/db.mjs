import mongoose from "mongoose";

let dbConnect = async () => {
  try {
    await mongoose.connect("mongodb://localhost:27017/merndb");
    console.log("connected");
  } catch (error) {
    console.log(error);
  }
};

export default dbConnect;

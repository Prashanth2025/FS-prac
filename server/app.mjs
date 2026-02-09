import express from "express";
import morgan from "morgan";
import router from "./routes/router.mjs";
import cors from "cors";
import dbConnect from "./db/db.mjs";
import dotenv from "dotenv"

dotenv.config()
let app = express();
console.log("JWT_SEC =", process.env.JWT_SEC);

let PORT = 2000;
app.use(cors());
app.use(express.json());
app.use(morgan("dev"));
 
app.use("/api/", router);
app.get("/", (req, res) => {
  res.send({ msg: "hello world" });
});

const connect = async () => {
  await dbConnect();

  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
};

connect()
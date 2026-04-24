import mongoose from "mongoose";
import { config } from "dotenv";

config();

const MONGO_URI = process.env.MONGO_URI;

mongoose.connect(MONGO_URI ,{
    "dbName" : "googleAuth"
})
.then(() => console.log("MongoDB is Connected"))
.catch((error) => console.log(error))
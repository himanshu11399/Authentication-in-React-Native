import mongoose from "mongoose"

export const connectdb=async()=>{
    try {
        await mongoose.connect("mongodb://127.0.0.1:27017/authDB")
        console.log("Databse connected Sucessfully!!"); 
    } catch (err) {
       console.log("Error in connecting in mongoDb");
       process.exit(1); 
    }
}
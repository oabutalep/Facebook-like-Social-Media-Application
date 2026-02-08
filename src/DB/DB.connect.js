import mongoose from "mongoose"
const dbconnect = async () => {
    await mongoose.connect("mongodb://localhost:27017/Facebook").then(() => {
        console.log("DB connected successfully")})}
    export default dbconnect;
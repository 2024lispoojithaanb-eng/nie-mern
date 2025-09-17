import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";

//create an express app
const app =express();
//load environment variables from .env file
dotenv.config();
//middleware to parse json bodies**
app.use(express.json());
//set the port from environment variables or default to 7000
const PORT = process.env.PORT || 7000;
//get the mongodb connection url from environment variables
const MONGOURL= process.env.MONGO_URL;
//connect to mongodb and start the server
mongoose.connect(MONGOURL).then(()=>{
    console.log("Database connected successfully.");
    app.listen(PORT, ()=>{
        console.log(`Server is running on port ${PORT}`);

    });
});
//define user schema 
const  userSchema=new mongoose.Schema({
    name:String,
    age:Number,
});
//create a mongoose model called "UserModel" based on the userSchema
const UserModel = mongoose.model("newise",userSchema,"newise");
//route to get users 
app.get("/getUsers", async(requestAnimationFrame, res) => {
    //await fetching all user data from the database using the UserModel
    const userData= await UserModel.find();
    //send the user data as JSON response
    res.json(userData);

});



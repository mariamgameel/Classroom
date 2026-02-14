require("dotenv").config();
const express = require ("express");
const mongoose = require ("mongoose");
const main = express();
main.use (express.json());

mongoose.connect("mongodb://127.0.0.1:27017/classroomdb")
.then(()=>console.log("Connected to mongoDB"))
.catch(err=>console.error("Could not connect",err));

const port = process.env.PORT || 3000;

main.get("/",(req,res)=>{
    res.send(`server is running on port${port}`);
});

main.post("/api/classrooms",async(req,res)=>{
    try{
        const classroom = new Classroom(req.body);
        await classroom.save();
        res.status(201).json(classroom);
    } catch (err){
        res.status
    }
});
app.listen(port,()=>{
    console.log(`server is running on port${port}`);
});
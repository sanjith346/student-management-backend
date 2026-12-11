// const express = require('express');
// const router = express.Router();
// const studentController = require('../models/Student');
// router.get("/add", async (req, res) => {
//     try {
//         const students=new student(req.body);
//         await students.save();
//         res.status(201).json({ message: "Student added successfully",student });
//     } catch (error) {
//         res.status(400).json({ message: error.message });

//     }
// });

// //READ - Get All Students
// router.get("/all",async(req,res) => {
//     try{
//         const student = await
//         Student.find();
//         res.json(Student);
//     }
//     catch(error){
//        res.status(500).json({
//         message:error.message
//      } );
//     }
// });


// //UPDATE = Update Students
// router.put("/update/:id",async(req,res)=>{
// try{
//     const students = awaitStudent.findByIdAndUpdate(
//         req.params.id,
//         req.body,
//         {new:true,runValidators:true}
//     );
//     if(!student){
//         return
//         res.status(404).json({message:"student not found"})
//     }
//     res.json({
//         message:"Student Updated Successfully"
//     })
// }) 


// //DELETE - Delete Student
// outer.delete("/delete/:id", async (req, res) => {
//     try {
//         const student = await student.findByIdAndDelete(req.params.id); 
//         if (!student) {
//             return res.status(404).json({ message: "Student not found" });
//         }
//         res.json({ message: "Student deleted successfully" });
//     } catch (error) {
//         res.status(400).json({ message: error.message });
//     }
// });
// module.exports = router;


// const express = required('express');
// const cors = required('cors');
// required('dotenv').config();
// const connectDB = require("./config/db");
// const app = express();
// app.use(cors());
// app.use(express.json());


// //STUDENT ROUTES
// app.use("/api/students",require("./routes/studentRoutes"));

// //STUDENT ROUTE
// app.get("/",(req,res) =>{
//     res.send("Student CRUD Backend Running");
// });




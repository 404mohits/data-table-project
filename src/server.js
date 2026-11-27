const express = require("express");
const app = express();
const PORT = 3000;

app.use(express.json());

let students = [
  { id: 1, name: "Rohan", course: "BCA", marks: 85 },
  { id: 2, name: "Priya", course: "B.Tech", marks: 92 },
  { id: 3, name: "Amit", course: "B.Sc", marks: 78 } 
];

app.get("/api/students", (req, res) => {
  res.json(students);
});

app.post("/api/students", (req, res) => {
  const newStudent = {
    id: students.length + 1,
    name: req.body.name,
    course: req.body.course,
    marks: req.body.marks
  };
  students.push(newStudent);
  res.status(201).json({
    message: "Student added successfully",
    data: students
  });
});

app.listen(PORT, () => {
  console.log("Server are working: http://localhost:3000");
});

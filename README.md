Student Data Table API (Node.js + Express)

A beginner-friendly Node.js and Express backend API to manage student records using JSON and test endpoints in Postman.

Project Structure

node-practice/
├── src/
│   └── server.js
├── package.json
├── README.md
└── .env


Prerequisites

Node.js installed on your system

Postman (or any REST API client)

Setup & Installation

Open your terminal inside the project folder (node-practice).

Initialize the project and install Express:

npm init -y
npm install express


Code (src/server.js)

const express = require("express");
const app = express();
const PORT = 3000;

app.use(express.json());

let students = [
  { id: 1, name: "Rohan", course: "BCA", marks: 85 },
  { id: 2, name: "Priya", course: "B.Tech", marks: 92 },
  { id: 3, name: "Amit", course: "B.Sc", marks: 78 }
];

// Get all students
app.get("/api/students", (req, res) => {
  res.json(students);
});

// Add a new student
app.post("/api/students", (req, res) => {
  const newStudent = {
    id: students.length + 1,
    name: req.body.name,
    course: req.body.course,
    marks: req.body.marks
  };
  students.push(newStudent);
  res.status(201).json({
    message: "Student add ho gaya",
    data: students
  });
});

app.listen(PORT, () => {
  console.log(`Server chal raha hai: http://localhost:${PORT}`);
});


Running the Server

Save your file (Ctrl + S) and start the server:

node src/server.js


Testing in Postman

1. Get All Students (GET)

Method: GET

URL: http://localhost:3000/api/students

Click Send to view the list of students in JSON format.

2. Add a New Student (POST)

Method: POST

URL: http://localhost:3000/api/students

Go to Body -> raw -> select JSON and paste:

{   "name": "Neha",   "course": "MCA",   "marks": 88 } 

Click Send to add the student and receive status 201 Created.

Common Troubleshooting

File not saved: Always press Ctrl + S in src/server.js before running the server.

SyntaxError: Make sure terminal commands are not accidentally pasted inside src/server.js.

500 Internal Server Error: Ensure app.use(express.json()) is placed before your routes and check the terminal logs for details.

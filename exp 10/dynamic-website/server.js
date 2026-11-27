
const express = require("express");
const path = require("path");

const app = express();

app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

let students = [];

app.post("/register", (req, res) => {
    const { name, email, course, year } = req.body;

    if (!name || !email || !course || !year) {
        return res.status(400).json({
            message: "Please fill all the fields."
        });
    }

    const student = {
        id: students.length + 1,
        name,
        email,
        course,
        year
    };

    students.push(student);

    res.status(201).json({
        message: "Registration successful!",
        student: student
    });
});

app.get("/students", (req, res) => {
    res.json({
        total: students.length,
        students: students
    });
});

const PORT = process.env.PORT || 7000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});

// Load environment variables (must come before other modules that rely on them)
require('dotenv').config();

const express = require("express");
const bodyParser = require("body-parser");
const cors = require("cors");
const supabase = require("./db");

const app = express();
app.use(bodyParser.json());
app.use(cors());
app.use(express.static("public"));

// global error handlers to prevent crashes from network/DNS issues
process.on('unhandledRejection', (reason, promise) => {
    console.error('Unhandled Rejection at:', promise, 'reason:', reason);
    // optional: send to monitoring, close resources, etc.
});
process.on('uncaughtException', err => {
    console.error('Uncaught Exception:', err);
    // optional: perform cleanup and exit if necessary
});

let dbConnected = false;
const fallbackStudents = [];

// Test Supabase connection only if the client was created successfully
(async () => {
    if (!supabase) {
        console.warn('Skipping Supabase connectivity test because client is unavailable.');
        dbConnected = false;
        return;
    }

    try {
        const { data, error } = await supabase.from('students').select('count').limit(1);
        if (error) throw error;
        console.log("Supabase Connected");
        dbConnected = true;
    } catch (err) {
        console.error("Supabase connection error:", err);
        dbConnected = false;
    }
})();

app.listen(5000, () => console.log('Server running on port 5000'));

app.post("/add-student", async (req, res) => {
    if (dbConnected) {
        try {
            const { data, error } = await supabase
                .from('students')
                .insert([{ name: req.body.name, present: 0, total: 0 }]);
            if (error) throw error;
            return res.send("Student Added");
        } catch (err) {
            console.error("Error adding student:", err);
            return res.status(500).send("Error adding student");
        }
    }
    // fallback in-memory
    const newStudent = { id: Date.now().toString(), name: req.body.name, total: 0, present: 0 };
    fallbackStudents.push(newStudent);
    res.send("Student added (in-memory fallback)");
});

app.get("/students", async (req, res) => {
    if (dbConnected) {
        try {
            const { data, error } = await supabase
                .from('students')
                .select('*');
            if (error) throw error;
            return res.json(data);
        } catch (err) {
            console.error("Error fetching students:", err);
            return res.status(500).send("Error fetching students");
        }
    }
    res.json(fallbackStudents);
});

app.post("/mark-attendance/:id", async (req, res) => {
    if (dbConnected) {
        try {
            // Get current student data
            const { data: student, error: fetchError } = await supabase
                .from('students')
                .select('*')
                .eq('id', req.params.id)
                .single();
            
            if (fetchError) throw fetchError;
            if (!student) return res.status(404).send("Student not found");

            // Update attendance
            const newTotal = student.total + 1;
            const newPresent = req.body.status === "present" ? student.present + 1 : student.present;

            const { error: updateError } = await supabase
                .from('students')
                .update({ total: newTotal, present: newPresent })
                .eq('id', req.params.id);
            
            if (updateError) throw updateError;
            return res.send("Attendance Updated");
        } catch (err) {
            console.error("Error updating attendance:", err);
            return res.status(500).send("Error updating attendance");
        }
    }

    // fallback path
    const student = fallbackStudents.find(s => s.id === req.params.id);
    if (!student) {
        return res.status(404).send("Student not found");
    }
    student.total++;
    if (req.body.status === "present") {
        student.present++;
    }
    res.send("Attendance Updated (in-memory fallback)");
});
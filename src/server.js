require("dotenv").config();

const express = require("express");
const mongoose = require("mongoose");
const Employee = require("./models/Employee");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3000;

// Get application version from Docker environment
const APP_VERSION = process.env.APP_VERSION || "local";

app.use(express.json());

// Health check API
app.get("/health", (req, res) => {
    res.json({
        status: "Application is running",
        database: mongoose.connection.readyState === 1
            ? "Connected"
            : "Disconnected"
    });
});

// Application version API
app.get("/version", (req, res) => {
    res.json({
        application: "Employee Management",
        version: APP_VERSION
    });
});

// Get all employees
app.get("/employees", async (req, res) => {
    try {
        const employees = await Employee.find();
        res.json(employees);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Add a new employee
app.post("/employees", async (req, res) => {
    try {
        const { name, role } = req.body;

        if (!name || !role) {
            return res.status(400).json({
                error: "Name and role are required"
            });
        }

        const employee = await Employee.create({ name, role });
        res.status(201).json(employee);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Update an employee
app.put("/employees/:id", async (req, res) => {
    try {
        const employee = await Employee.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        );

        if (!employee) {
            return res.status(404).json({ error: "Employee not found" });
        }

        res.json(employee);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
});

// Delete an employee
app.delete("/employees/:id", async (req, res) => {
    try {
        const employee = await Employee.findByIdAndDelete(req.params.id);

        if (!employee) {
            return res.status(404).json({ error: "Employee not found" });
        }

        res.json({ message: "Employee deleted successfully" });
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
});

// Serve React frontend
app.use(express.static(path.join(__dirname, "../public")));

// Handle frontend routes
app.get(/.*/, (req, res) => {
    res.sendFile(path.join(__dirname, "../public", "index.html"));
});

// Connect to MongoDB and start application
if (require.main === module) {
    mongoose.connect(process.env.MONGODB_URI)
        .then(() => {
            console.log("MongoDB connected successfully");

            app.listen(PORT, () => {
                console.log(`Employee application running on port ${PORT}`);
            });
        })
        .catch(error => {
            console.error("MongoDB connection failed:", error.message);
            process.exit(1);
        });
}

module.exports = app;

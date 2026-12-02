const express = require("express");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

// Sample employee data
let employees = [
    { id: 1, name: "Rahul", role: "Developer" },
    { id: 2, name: "Priya", role: "Tester" }
];

// Health check API
app.get("/health", (req, res) => {
    res.json({ status: "Application is running" });
});

// Get all employees
app.get("/employees", (req, res) => {
    res.json(employees);
});

// Add a new employee
app.post("/employees", (req, res) => {
    const { name, role } = req.body;

    if (!name || !role) {
        return res.status(400).json({
            error: "Name and role are required"
        });
    }

    const employee = {
        id: employees.length + 1,
        name,
        role
    };

    employees.push(employee);

    res.status(201).json(employee);
});

if (require.main === module) {
    app.listen(PORT, () => {
        console.log(`Employee API running on port ${PORT}`);
    });
}

module.exports = app;

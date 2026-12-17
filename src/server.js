
const express = require("express");
const fs = require("fs");
const path = require("path");

const app = express();
const PORT = 3000;

// CSV file path
const filePath = path.join(__dirname, "../data/practice-data.csv");

// Middleware
app.use(express.static(path.join(__dirname, "../public")));
app.use(express.json());

// GET API - Read all application records
app.get("/api/applications", (req, res) => {

    try {
        const data = fs.readFileSync(filePath, "utf8");

        const rows = data.trim().split(/\r?\n/);

        const headers = rows[0].split(",").map(header => header.trim());

        const applications = rows.slice(1)
            .filter(row => row.trim() !== "")
            .map(row => {

                const values = row.split(",");

                let application = {};

                headers.forEach((header, index) => {
                    application[header] = (values[index] || "").trim();
                });

                return application;
            });

        res.json(applications);

    } catch (error) {
        res.status(500).json({
            message: "Unable to read application data"
        });
    }
});

// POST API - Validate application data
app.post("/api/applications/validate", (req, res) => {

    const application = req.body;

    // T02: Check missing or empty fields
    if (
        !application ||
        !application.application_id ||
        !application.role ||
        !application.status ||
        !application.submitted_date ||
        !application.reviewer_role
    ) {
        return res.status(400).json({
            message: "Missing or empty fields"
        });
    }

    // T03: Check invalid status
    const validStatuses = ["pending", "open", "closed"];

    if (!validStatuses.includes(application.status)) {
        return res.status(400).json({
            message: "Invalid application status"
        });
    }

    // T01: Valid input
    res.status(200).json({
        message: "Application data is valid"
    });
});

// Start server
app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});

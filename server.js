const helmet = require("helmet");
const rateLimit = require("express-rate-limit");
const cors = require("cors");
const express = require("express");
const db = require("./database");

const app = express();

app.use(express.json());
// Request logging middleware
app.use((req, res, next) => {
    console.log(
        `${new Date().toISOString()} - ${req.method} ${req.url}`
    );
    next();
});
app.use(cors());
app.use(helmet());

const apiLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    max: 100,
    message: {
        success: false,
        message: "Too many requests. Please try again later."
    }
});

app.use("/api", apiLimiter);
// Home route
app.get("/", (req, res) => {
    res.json({
        success: true,
        message: "Internship Management API is running!"
    });
});

// Get all internships

app.get("/api/internships", (req, res) => {
    try {
    const page = req.query.page === undefined ? 1 : Number(req.query.page);
    const limit = req.query.limit === undefined ? 2 : Number(req.query.limit);
        if (
    !Number.isInteger(page) ||
    !Number.isInteger(limit) ||
    page < 1 ||
    limit < 1 ||
    limit > 100
) {
            return res.status(400).json({
                success: false,
                message: "Invalid page or limit"
            });
        }

        const offset = (page - 1) * limit;

        const total = db.prepare(
            "SELECT COUNT(*) AS count FROM internships"
        ).get().count;

        const internships = db.prepare(
            "SELECT * FROM internships LIMIT ? OFFSET ?"
        ).all(limit, offset);

        res.status(200).json({
            success: true,
            page,
            limit,
            total,
            totalPages: Math.ceil(total / limit),
            data: internships
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Failed to fetch internships"
        });
    }
});


// Get a single internship by ID
app.get("/api/internships/:id", (req, res) => {
    try {
        const id = req.params.id;

        const internship = db.prepare(
            "SELECT * FROM internships WHERE id = ?"
        ).get(id);

        if (!internship) {
            return res.status(404).json({
                success: false,
                message: "Internship not found"
            });
        }

        res.status(200).json({
            success: true,
            data: internship
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Failed to fetch internship"
        });
    }
});

// Create a new internship
app.post("/api/internships", (req, res) => {
    try {
        const {
            id,
            title,
            domain,
            mode,
            duration_weeks,
            applications_open
        } = req.body;

        // Validate required fields
        if (
            !id ||
            !title ||
            !domain ||
            !mode ||
            !Number.isInteger(duration_weeks) ||
            duration_weeks <= 0 ||
            ![0, 1].includes(applications_open)
        ) {
            return res.status(400).json({
                success: false,
                message: "Invalid internship details"
            });
        }

        // Check whether ID already exists
        const existing = db.prepare(
            "SELECT id FROM internships WHERE id = ?"
        ).get(id);

        if (existing) {
            return res.status(409).json({
                success: false,
                message: "Internship ID already exists"
            });
        }

        // Insert internship into database
        db.prepare(`
            INSERT INTO internships
            (id, title, domain, mode, duration_weeks, applications_open)
            VALUES (?, ?, ?, ?, ?, ?)
        `).run(
            id,
            title,
            domain,
            mode,
            duration_weeks,
            applications_open
        );

        res.status(201).json({
            success: true,
            message: "Internship created successfully"
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Failed to create internship"
        });
    }
});


 // Update an internship
app.put("/api/internships/:id", (req, res) => {
    try {
        const { id } = req.params;
        const {
            title,
            domain,
            mode,
            duration_weeks,
            applications_open
        } = req.body;

        if (
            !title ||
            !domain ||
            !mode ||
            !Number.isInteger(duration_weeks) ||
            duration_weeks <= 0 ||
            ![0, 1].includes(applications_open)
        ) {
            return res.status(400).json({
                success: false,
                message: "Invalid internship details"
            });
        }

        const result = db.prepare(`
            UPDATE internships
            SET title = ?, domain = ?, mode = ?,
                duration_weeks = ?, applications_open = ?
            WHERE id = ?
        `).run(
            title,
            domain,
            mode,
            duration_weeks,
            applications_open,
            id
        );

        if (result.changes === 0) {
            return res.status(404).json({
                success: false,
                message: "Internship not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Internship updated successfully"
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Failed to update internship"
        });
    }
});

// Delete an internship
app.delete("/api/internships/:id", (req, res) => {
    try {
        const { id } = req.params;

        const result = db.prepare(
            "DELETE FROM internships WHERE id = ?"
        ).run(id);

        if (result.changes === 0) {
            return res.status(404).json({
                success: false,
                message: "Internship not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Internship deleted successfully"
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Failed to delete internship"
        });
    }
});

const PORT = 3000;
app.post("/api/applications", (req, res) => {
    const { internship_id, applicant_name, applicant_email } = req.body;

    if (
        !internship_id ||
        !applicant_name?.trim() ||
        !applicant_email?.trim()
    ) {
        return res.status(400).json({
            success: false,
            message: "All fields are required"
        });
    }

    const email = applicant_email.trim().toLowerCase();
    const name = applicant_name.trim();

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        return res.status(400).json({
            success: false,
            message: "Please enter a valid email address"
        });
    }

    const internship = db.prepare(
        "SELECT * FROM internships WHERE id = ?"
    ).get(internship_id);

    if (!internship) {
        return res.status(404).json({
            success: false,
            message: "Internship not found"
        });
    }

    if (internship.applications_open !== 1) {
        return res.status(400).json({
            success: false,
            message: "Applications are closed for this internship"
        });
    }

    try {
        db.prepare(`
            INSERT INTO applications
            (internship_id, applicant_name, applicant_email)
            VALUES (?, ?, ?)
        `).run(internship_id, name, email);

        res.status(201).json({
            success: true,
            message: "Application submitted successfully!"
        });

    } catch (error) {
        if (error.code === "SQLITE_CONSTRAINT_UNIQUE") {
            return res.status(409).json({
                success: false,
                message: "You have already applied for this internship"
            });
        }

        res.status(500).json({
            success: false,
            message: "Unable to submit application"
        });
    }
});
// Health check route
app.get("/api/health", (req, res) => {
    try {
        db.prepare("SELECT 1").get();

        res.status(200).json({
            success: true,
            status: "healthy",
            message: "API and database are working correctly",
            timestamp: new Date().toISOString()
        });

    } catch (error) {
        console.error("Health check failed:", error.message);

        res.status(503).json({
            success: false,
            status: "unhealthy",
            message: "Database connection failed"
        });
    }
});

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});


const Database = require("better-sqlite3");

const db = new Database("internships.db");

// Enable foreign key checking
db.pragma("foreign_keys = ON");

// Create tables
db.exec(`
    CREATE TABLE IF NOT EXISTS internships (
        id TEXT PRIMARY KEY,
        title TEXT NOT NULL,
        domain TEXT NOT NULL,
        mode TEXT NOT NULL,
        duration_weeks INTEGER NOT NULL,
        applications_open INTEGER NOT NULL DEFAULT 1
    );

    CREATE TABLE IF NOT EXISTS applications (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        internship_id TEXT NOT NULL,
        applicant_name TEXT NOT NULL,
        applicant_email TEXT NOT NULL,
        created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
        UNIQUE (internship_id, applicant_email),
        FOREIGN KEY (internship_id) REFERENCES internships(id)
    );
`);

// Insert sample internship records
const insert = db.prepare(`
    INSERT OR IGNORE INTO internships
    (id, title, domain, mode, duration_weeks, applications_open)
    VALUES (?, ?, ?, ?, ?, ?)
`);

const internships = [
    ["INT-001", "Frontend Practice Internship", "Web Development", "Remote", 4, 1],
    ["INT-002", "Data Dashboard Internship", "Data Analytics", "Remote", 6, 1],
    ["INT-003", "Product Design Internship", "UI/UX", "Hybrid", 4, 1],
    ["INT-004", "C++ Utility Internship", "C++ Programming", "Remote", 5, 0]
];

const insertMany = db.transaction((records) => {
    for (const record of records) {
        insert.run(record);
    }
});

insertMany(internships);

console.log("SQLite database connected successfully!");

module.exports = db;

const Database = require("better-sqlite3");

const db = new Database("internships.db");

db.pragma("foreign_keys = ON");

db.exec(`
    CREATE TABLE IF NOT EXISTS internships (
        id TEXT PRIMARY KEY,
        title TEXT NOT NULL,
        domain TEXT NOT NULL,
        mode TEXT NOT NULL,
        duration_weeks INTEGER NOT NULL DEFAULT 4,
        applications_open INTEGER NOT NULL DEFAULT 1,
        location TEXT NOT NULL DEFAULT 'India',
        skills TEXT NOT NULL DEFAULT '[]',
        openings INTEGER NOT NULL DEFAULT 1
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

// Add new columns to an existing database if they are missing
const columns = db.prepare("PRAGMA table_info(internships)").all();
const columnNames = columns.map(column => column.name);

if (!columnNames.includes("location")) {
    db.exec("ALTER TABLE internships ADD COLUMN location TEXT NOT NULL DEFAULT 'India'");
}

if (!columnNames.includes("skills")) {
    db.exec("ALTER TABLE internships ADD COLUMN skills TEXT NOT NULL DEFAULT '[]'");
}

if (!columnNames.includes("openings")) {
    db.exec("ALTER TABLE internships ADD COLUMN openings INTEGER NOT NULL DEFAULT 1");
}

const insert = db.prepare(`
    INSERT OR IGNORE INTO internships
    (id, title, domain, mode, location, skills, openings, duration_weeks, applications_open)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
`);

const internships = [
    ["INT-101", "Frontend Intern", "Full Stack Development", "Remote", "India", JSON.stringify(["HTML", "CSS", "JavaScript"]), 3, 4, 1],
    ["INT-102", "API Engineering Intern", "Full Stack Development", "Hybrid", "Pune", JSON.stringify(["Node.js", "SQL", "Testing"]), 2, 4, 1],
    ["INT-103", "UI/UX Intern", "UI/UX", "Remote", "India", JSON.stringify(["Figma", "Research", "Accessibility"]), 1, 4, 1],
    ["INT-104", "Data Analyst Intern", "Data Analytics", "On-site", "Bengaluru", JSON.stringify(["Excel", "SQL", "Data visualisation"]), 2, 4, 1],
    ["INT-105", "Security Operations Intern", "Cyber Security", "Remote", "India", JSON.stringify(["Linux", "Logs", "Networking"]), 1, 4, 1]
];

const insertMany = db.transaction(records => {
    for (const record of records) {
        insert.run(record);
    }
});

insertMany(internships);

console.log("SQLite database connected successfully!");

module.exports = db;
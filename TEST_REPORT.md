# Task 4 – Secure Application Integration Test Report

## Project: Internship Management System

### 1. Frontend and Backend Integration

- Frontend successfully fetches internship records from the backend API.
- All 9 internship records are displayed.
- Five official EdVyro sample records (INT-101 to INT-105) are integrated.
- Loading and error messages are implemented.
- Retry option is implemented.
- Search and domain filtering are supported.
- Location, skills, and openings are displayed.

### 2. Application Form Testing

- Application dropdown is populated dynamically from API data.
- Closed internships are excluded from the dropdown.

| Test Case | Expected Result | Status |
|---|---|---|
| Submit valid application | Application submitted successfully | PASS |
| Submit duplicate application | Duplicate application rejected | PASS |
| Apply for closed internship | Application rejected | PASS |
| Submit empty required fields | Browser validation prevents submission | PASS |
| Submit invalid email format | Browser validation prevents submission | PASS |

### 3. Security Testing

| Security Feature | Verification | Status |
|---|---|---|
| Helmet security headers | Security headers received successfully | PASS |
| Rate limiting | 100 requests allowed; subsequent requests returned HTTP 429 | PASS |
| Parameterized SQL queries | Prepared statements used | PASS |
| Backend input validation | Required fields and email validation implemented | IMPLEMENTED |
| Duplicate application prevention | Unique database constraint verified | PASS |

### 4. Database Integration

- SQLite database used for storing internship and application records.
- Official EdVyro sample dataset integrated.
- Existing internship records preserved.
- Location, skills, and openings fields added.
- Foreign key constraints enabled.

### 5. Conclusion

The Internship Management System successfully integrates the frontend, backend API, and SQLite database.

Application submission, duplicate prevention, closed internship validation, official dataset integration, and basic security protections have been verified.
# Internship Management API

A RESTful API built using Node.js, Express.js, and SQLite to manage internship records.

## Features

- View all internships
- View internship details by ID
- Create new internships
- Update internship records
- Delete internships
- Pagination support
- Input validation
- SQLite database for persistent storage
- Proper HTTP status codes and error handling

## Technologies Used

- Node.js
- Express.js
- SQLite
- Better-SQLite3
- JavaScript

## Installation

1. Clone this repository.
2. Install dependencies:

```bash
npm install
```

3. Start the server:

```bash
node server.js
```

The API runs at:

`http://localhost:3000`

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/` | Check API status |
| GET | `/api/internships` | Get all internships |
| GET | `/api/internships?page=1&limit=2` | Get internships with pagination |
| GET | `/api/internships/:id` | Get internship by ID |
| POST | `/api/internships` | Create an internship |
| PUT | `/api/internships/:id` | Update an internship |
| DELETE | `/api/internships/:id` | Delete an internship |

## Database

The project uses SQLite to store internship records persistently.

The database contains two tables:

- `internships`
- `applications`

## Sample Internship Data

- INT-001: Frontend Practice Internship
- INT-002: Data Dashboard Internship
- INT-003: Product Design Internship
- INT-004: C++ Utility Internship

## Testing

API endpoints were tested using PowerShell and HTTP requests, including:

- GET requests
- POST requests
- PUT requests
- DELETE requests
## Task 4 – Secure Application Integration

### Features
- Frontend and backend API integration
- Internship application form
- Client-side and server-side validation
- Duplicate application prevention
- Closed internship validation
- Loading, error and retry messages

### Security
- Helmet security headers
- API rate limiting (100 requests per 15 minutes)
- Parameterized SQLite queries
- Input validation and error handling

### Documentation
- TEST_REPORT.md
- SECURITY_CHECKLIST.md
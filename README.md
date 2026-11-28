
# Internship Management System

A full-stack internship portal built using HTML, CSS, JavaScript, Node.js, Express.js, and SQLite. It allows users to explore internship opportunities and submit applications, while the backend provides APIs to manage internship records.

## Features

### Frontend
- Responsive internship listing interface
- View available internship opportunities
- Search and filter internships
- View internship details
- Apply for internships through an application form
- Form validation and error messages
- Loading indicators and retry support

### Backend
- RESTful API using Node.js and Express.js
- Create, read, update, and delete internship records
- Pagination support
- Internship application management
- Input validation
- Duplicate application prevention
- Closed internship validation
- SQLite database for persistent storage

### Security and Reliability
- Helmet security headers
- API rate limiting
- Parameterized SQL queries
- Request logging with timestamps
- Database health check
- Error handling

## Technologies Used

| Technology | Purpose |
|---|---|
| HTML | Frontend structure |
| CSS | Styling and responsive design |
| JavaScript | Frontend functionality |
| Node.js | Backend runtime |
| Express.js | REST API |
| SQLite | Database |
| Better-SQLite3 | Database integration |
| Helmet | Security headers |
| CORS | Cross-origin requests |
| Express Rate Limit | API rate limiting |

## Project Structure

```text
Internship-Management-API/
│
├── frontend/
│   ├── index.html
│   ├── internships.json
│   ├── README.md
│   ├── script.js
│   └── style.css
│
├── database.js
├── server.js
├── package.json
├── package-lock.json
├── README.md
├── SECURITY_CHECKLIST.md
├── TEST_REPORT.md
└── .gitignore
```

## Installation and Setup

### Prerequisites
- Node.js
- npm
- Visual Studio Code

### 1. Clone the repository

```bash
git clone https://github.com/sowmi-hash/Internship-Management-API.git
```

### 2. Open the project folder

```bash
cd Internship-Management-API
```

### 3. Install dependencies

```bash
npm install
```

### 4. Start the backend server

```bash
npm start
```

The API runs at:

`http://localhost:3000`

### 5. Open the frontend

Open `frontend/index.html` using VS Code Live Server or another local web server.

Make sure the backend is running while using the frontend.

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/` | Check API status |
| GET | `/api/health` | Check API and database health |
| GET | `/api/internships` | Get all internships |
| GET | `/api/internships?page=1&limit=2` | Get paginated internships |
| GET | `/api/internships/:id` | Get internship by ID |
| POST | `/api/internships` | Create an internship |
| PUT | `/api/internships/:id` | Update an internship |
| DELETE | `/api/internships/:id` | Delete an internship |
| POST | `/api/applications` | Submit an internship application |

## Database

The application uses SQLite for persistent data storage.

Database tables:
- `internships`
- `applications`

The database is initialized through `database.js`.

## Logging and Health Monitoring

- Incoming API requests are logged with timestamps.
- The `/api/health` endpoint checks database connectivity.
- The health endpoint returns an appropriate status if the database check fails.

## Testing

The application was tested using PowerShell HTTP requests.

Testing includes:
- API endpoint verification
- Internship CRUD operations
- Pagination
- Application submission
- Input validation
- Duplicate application prevention
- Closed internship validation
- Rate limiting
- Security headers
- Database connectivity

Refer to:
- `TEST_REPORT.md`
- `SECURITY_CHECKLIST.md`

## Future Improvements

- Deploy the frontend and backend
- Add user authentication
- Add an admin dashboard
- Improve application tracking
- Add automated testing

## Author

Developed as part of the EdVyro Full Stack Development Internship.

## Repository

[Internship Management System – GitHub](https://github.com/sowmi-hash/Internship-Management-API)

# Sweety – Blood Glucose Tracker

A full-stack blood glucose tracking application built with **React, Node.js, Express, and PostgreSQL**. Sweety allows users to securely record daily glucose readings, manage them, and monitor their glucose trends through reports and visualizations.

## Features

### Authentication

- User registration with name, email, and password.
- Secure password hashing using bcrypt.
- JWT-based authentication.
- Protected routes and user-specific reading access.

### Glucose Reading Management

- Add, view, edit, and delete glucose readings.
- Record readings in mg/dL.
- Four daily reading slots:
  - Morning fasting
  - After breakfast
  - After lunch
  - After dinner
- Validation for:
  - Required glucose values.
  - Whole-number values between 40 and 600 mg/dL.
  - No duplicate reading for the same slot and date.
  - Maximum of four readings per day.
  - No future dates.

### Reports and Visualization

- **Daily Report:** Readings and statistics for a selected date.
- **Month-to-date Report:** Statistics from the first day of the current month through the current date.
- **Monthly Report:** Statistics for the previous complete calendar month.
- Highest, lowest, average, and total reading count.
- Average glucose rounded to one decimal place.
- Empty states when no readings are available.
- Glucose trend visualization using Recharts.

## Screenshots

### Landing Page

![Sweety Landing Page](screenshots/landing.png)

### Login Page

![Sweety Login Page](screenshots/login.png)

### Dashboard

![Sweety Dashboard](screenshots/dashboard.png)

### Reports

![Sweety Reports](screenshots/reports.png)

## Tech Stack

| Layer              | Technology       |
| ------------------ | ---------------- |
| Frontend           | React, Vite      |
| Styling            | Tailwind CSS     |
| Routing            | React Router     |
| HTTP Client        | Axios            |
| Charts             | Recharts         |
| Backend            | Node.js, Express |
| Database           | PostgreSQL       |
| Authentication     | JSON Web Tokens  |
| Password Security  | bcrypt           |
| Backend Testing    | Jest, Supertest  |
| End-to-End Testing | Playwright       |

## Project Structure

```text
Sweety/
│
├── backend/
│   ├── src/
│   │   ├── config/
│   │   ├── middleware/
│   │   ├── routes/
│   │   ├── app.js
│   │   └── server.js
│   ├── scripts/
│   ├── tests/
│   ├── .env.example
│   ├── jest.config.js
│   └── package.json
│
├── frontend/
│   ├── src/
│   │   ├── api/
│   │   ├── components/
│   │   ├── layouts/
│   │   ├── pages/
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── tests/
│   ├── playwright.config.cjs
│   └── package.json
│
├── screenshots/
├── README.md
└── .gitignore
```

## Getting Started

### Prerequisites

Install the following before running the application:

- Node.js
- npm
- PostgreSQL

### 1. Clone the Repository

```bash
git clone https://github.com/krishnacreator74/Sweety.git
cd Sweety
```

### 2. Install Dependencies

Install backend dependencies:

```bash
cd backend
npm install
```

Install frontend dependencies:

```bash
cd ../frontend
npm install
```

### 3. Configure Environment Variables

Create a `.env` file inside the `backend` directory.

```env
PORT=5000

DB_HOST=localhost
DB_PORT=5432
DB_NAME=sweety
DB_USER=postgres
DB_PASSWORD=your_postgres_password

JWT_SECRET=your_secret_key
```

Replace the database credentials and JWT secret with your local values.

### 4. Set Up the Database

Create a PostgreSQL database:

```sql
CREATE DATABASE sweety;
```

Connect to the `sweety` database and create the required tables:

```sql
CREATE TABLE users (
    id SERIAL PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    email VARCHAR(255) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL
);

CREATE TABLE readings (
    id SERIAL PRIMARY KEY,
    user_id INTEGER NOT NULL REFERENCES users(id),
    reading_date DATE NOT NULL,
    slot VARCHAR(30) NOT NULL,
    glucose_level INTEGER NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT glucose_range
        CHECK (glucose_level BETWEEN 40 AND 600),

    CONSTRAINT valid_reading_slot
        CHECK (slot IN (
            'Morning fasting',
            'After breakfast',
            'After lunch',
            'After dinner'
        )),

    CONSTRAINT unique_daily_slot
        UNIQUE (user_id, reading_date, slot)
);
```

### 5. Seed the Database (Optional)

Sweety includes a seed script that creates a demo user and sample glucose readings.

From the backend directory, run:

```bash
npm run seed
```

This creates a demo account with sample readings for today and the previous day.

**Demo Credentials:**

| Field    | Value           |
| -------- | --------------- |
| Email    | demo@sweety.com |
| Password | SweetyDemo123!  |

You can use these credentials to log in and explore the dashboard and reports.

The seed script can be run multiple times without creating duplicate readings.

These database constraints provide an additional layer of validation and data integrity.

### 6. Start the Backend

From the `backend` directory:

```bash
npm run dev
```

The API runs at:

```text
http://localhost:5000
```

Health check:

```text
http://localhost:5000/api/health
```

### 7. Start the Frontend

Open another terminal:

```bash
cd frontend
npm run dev
```

Vite starts the frontend at:

```text
http://localhost:5173
```

Open the address in your browser.

## API Overview

All API endpoints are prefixed with `/api`.

### Authentication

| Method | Endpoint       | Description         |
| ------ | -------------- | ------------------- |
| POST   | `/auth/signup` | Register a new user |
| POST   | `/auth/login`  | Authenticate a user |

### Readings

All reading endpoints require a valid JWT bearer token.

| Method | Endpoint       | Description                                |
| ------ | -------------- | ------------------------------------------ |
| GET    | `/reading`     | Retrieve the authenticated user's readings |
| POST   | `/reading`     | Create a glucose reading                   |
| PUT    | `/reading/:id` | Update a reading                           |
| DELETE | `/reading/:id` | Delete a reading                           |

### Reports

| Method | Endpoint                                 | Description                |
| ------ | ---------------------------------------- | -------------------------- |
| GET    | `/reading/reports/daily?date=YYYY-MM-DD` | Daily report               |
| GET    | `/reading/reports/month-to-date`         | Current month report       |
| GET    | `/reading/reports/previous-month`        | Previous full month report |

## Testing

Sweety includes automated backend and end-to-end tests.

### Backend Tests

From the backend directory:

```bash
npm test
```

Backend tests cover authentication, reading operations, access control, validation, and reports.

### Frontend End-to-End Tests

From the frontend directory:

```bash
npm run test:e2e
```

Playwright runs a browser-based user journey covering registration, login, adding a reading, and navigating to reports.

Install the Chromium browser for Playwright if needed:

```bash
npx playwright install chromium
```

### Run All Tests

From the backend directory:

```bash
npm run test:all
```

This runs the backend test suite followed by the frontend end-to-end tests.

## Security and Data Integrity

- Passwords are hashed using bcrypt before storage.
- JWT authentication protects reading endpoints.
- Reading queries are scoped to the authenticated user's ID.
- Parameterized SQL queries are used to prevent SQL injection.
- PostgreSQL constraints enforce valid glucose ranges, reading slots, and unique daily slots.
- Environment variables are used for database credentials and JWT secrets.

## Assumptions and Future Improvements

### Assumptions

- Glucose readings are recorded in mg/dL.
- Each user can record one reading per time slot per calendar day.
- The four predefined slots represent the maximum four readings allowed per day.
- The monthly report refers to the previous complete calendar month.
- Users can access only their own glucose readings.

### Future Improvements

- Pagination for reading history.
- Docker-based development environment.
- Optional doctor and patient roles with controlled access to patient reports.

## Author

**Krishna Bharadwaj**

GitHub: [@krishnacreator74](https://github.com/krishnacreator74)

---

Built as a full-stack engineering assignment for the Junior Full Stack Developer – JavaScript & AI position at Kenpath.

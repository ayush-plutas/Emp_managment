# Employee Management Application

This is a simple full-stack employee management project. It lets you add, view, edit, and remove employee records through a clean web interface.

## Features

- Add a new employee
- View all employees
- Edit employee details
- Delete an employee
- Mark an employee as active or separated

## Technologies Used

### Frontend

- React
- Vite
- JavaScript
- Tailwind CSS

### Backend

- Node.js
- Express
- Sequelize
- PostgreSQL
- CORS
- dotenv

## Project Structure

```text
assignment/
├── frontend/   # React user interface
└── backend/    # Express API and PostgreSQL connection
```

## Getting Started

### 1. Create the Database

Create a PostgreSQL database for the project, for example:

```sql
CREATE DATABASE "employeeManagement";
```

### 2. Configure the Backend

Go to the backend folder and add a `.env` file:

```env
PORT=3000

DB_HOST=localhost
DB_PORT=5432
DB_NAME=employeeManagement
DB_USER=postgres
DB_PASSWORD=your_database_password
DB_DIALECT=postgres
```

Install the packages and start the backend:

```bash
cd backend
npm install
npm start
```

The backend runs at `http://localhost:3000`.

### 3. Start the Frontend

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

Open the address shown by Vite in your browser.

## Available API Routes

| Method | Route | Purpose |
|---|---|---|
| POST | `/api/createEmploye` | Create an employee |
| GET | `/api/getAllEmploye` | Get all employees |
| PATCH | `/api/editEmploye/:id` | Update an employee |
| DELETE | `/api/delete/:id` | Delete an employee |

## Employee Details

Each employee record contains:

- First name
- Last name
- Email
- Phone number
- Emergency contact
- Status (`active` or `separated`)

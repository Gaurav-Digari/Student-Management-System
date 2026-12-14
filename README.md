
# 🎓 React Student Management System

A simple Student Management System built using ReactJS,
React Router and JSON Server.

The application allows users to add, view, update and delete
student records using REST APIs. It demonstrates CRUD
operations, client-side routing and frontend-backend communication.

## ✨ Features

- Home page with total student count
- Display all student records
- Add new students
- Edit existing student details
- Delete student records
- Dynamic student count
- Navigation between multiple pages
- REST API integration
- Persistent data storage using JSON Server
- Simple and clean user interface

## 🛠️ Technologies Used

- ReactJS
- React Router
- JavaScript (ES6+)
- HTML5
- CSS3
- Vite
- JSON Server
- Fetch API
- Lucide React
- Git & GitHub

## 📚 React Concepts Implemented

- Functional Components
- Props
- useState Hook
- useEffect Hook
- State Management
- Lifting State Up
- React Router
- Routes and Route
- NavLink
- useNavigate Hook
- useParams Hook
- Event Handling
- Controlled Components
- Dynamic Rendering
- Asynchronous JavaScript
- REST API Integration
- CRUD Operations

## 🔗 Application Routes

| Route | Description |
|-------|-------------|
| / | Home page |
| /students | Display all students |
| /add-student | Add a new student |
| /edit-student/:id | Edit student details |

## 🌐 REST API Endpoints

Base URL: http://localhost:3000

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /students | Fetch all students |
| GET | /students/:id | Fetch a specific student |
| POST | /students | Create a new student |
| PUT | /students/:id | Update student details |
| DELETE | /students/:id | Delete a student |

## 📂 Component Structure

- App.jsx — Main application, routing and shared state
- Header.jsx — Navigation bar
- Home.jsx — Home page and total student count
- Student.jsx — Student list and deletion functionality
- addStudent.jsx — Add new student records
- EditUser.jsx — Fetch and update student details
- Footer.jsx — Application footer and developer attribution
- App.css — Application styling
- db.json — JSON Server database

## 🚀 Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/Gaurav-Digari/react-student-management.git
```

### 2. Navigate to the project folder

```bash
cd react-student-management
```

### 3. Install dependencies

```bash
npm install
```

### 4. Start the frontend server

Open the first terminal:

```bash
npm run dev
```

### 5. Start JSON Server

Open a second terminal:

```bash
npx json-server db.json
```

### 6. Open the application

- Frontend: http://localhost:5173
- Backend: http://localhost:3000
- Students API: http://localhost:3000/students

Both servers must be running simultaneously.

## 🔄 CRUD Operations

- Create — Add a new student using POST
- Read — Retrieve student records using GET
- Update — Modify student details using PUT
- Delete — Remove a student using DELETE

## 💾 Data Storage

The application uses JSON Server as a mock backend.
Student records are stored in the db.json file.

Changes made through API requests are saved in the local
JSON file, allowing records to remain available after
refreshing the application.


## 🎯 Learning Objective

The main objective of this project is to understand
client-side routing, REST APIs, CRUD operations and
communication between a React frontend and a backend.

## 📌 Project Status

Version 1.0 — Initial release

## 👨‍💻 Author

**Gaurav Digari**

GitHub: [Gaurav-Digari](https://github.com/Gaurav-Digari)

---

Built with ❤️ using ReactJS.

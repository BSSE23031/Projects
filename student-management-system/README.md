# 🎓 Student Management System

This is a **Student Management System** built using **React.js**. It follows the **MVC** design pattern with a **component-based architecture**, uses **React Router** for routing, and **LocalStorage** for data persistence. The app demonstrates CRUD operations, form validation, reusable components, and state management using React hooks.

## Features Implemented

### 1. Component-Based UI Design
- Reusable components like:
  - `StudentCard` for individual student display
  - `Form` fields and buttons
- Organized directory structure

### 2. Routing with React Router
- Configured using `react-router-dom`
- Routes:
  - `/` – Home page (student list)
  - `/add` – Add student form
  - `/edit/:id` – Edit student form
  - `*` – 404 fallback page

### 3. CRUD Operations
- **Add Student** – via `/add` form
- **Edit Student** – via `/edit/:id` with pre-filled form
- **Delete Student** – directly from list
- Student list updates dynamically on every operation

### 4. State Management
- Uses `useState` and `useEffect`
- Parent-child communication via props
- Controlled form fields for real-time input handling

### 5. LocalStorage Persistence
- Student data saved in browser using:
  - `getStudents()` – retrieves list
  - `saveStudents()` – saves updated list

### 6. Form Validation
- **Inline validation**
  - Prevents submission on empty fields
  - Displays error messages inside the form (not `alert`)
- Basic validation for name and roll number

### 7. UI/UX Design with Bootstrap
- Responsive layout using **Bootstrap**
- Styled forms, buttons, list items
- Proper margins, padding, alignment

---

## Getting Started

### Prerequisites
- Node.js and npm installed

### Install Dependencies
```bash
npm install

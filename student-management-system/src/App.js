import React from "react";
import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import AddStudent from "./pages/AddStudent";
import NotFound from "./pages/NotFound";
import NavBar from "./components/NavBar";
import EditStudent from "./pages/EditStudent";


function App() {
  return (
    <div className="container mt-5">
      <h1>Student Management System</h1>
      <NavBar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/add" element={<AddStudent />} />
        <Route path="/edit/:id" element={<EditStudent />} /> {/* optional */}
        <Route path="*" element={<NotFound />} />
      </Routes>
    </div>
  );
}

export default App;

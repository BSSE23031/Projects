import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { getStudents, saveStudents } from '../utils/storage';

const AddStudent = () => {
  const [name, setName] = useState('');
  const [roll, setRoll] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!name || !roll) {
      setError('All fields are required!');
      return;
    }

    const newStudent = {
      id: Date.now(),
      name,
      roll,
    };

    const existing = getStudents();
    existing.push(newStudent);
    saveStudents(existing);

    alert('Student added successfully!'); 

    setName('');
    setRoll('');
    setError('');

    navigate('/');
  };

  return (
    <div className="container mt-4">
      <h2>Add New Student</h2>
      <form onSubmit={handleSubmit}>
        <div className="mb-3">
          <label>Student Name</label>
          <input
            type="text"
            className="form-control"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Enter name"
          />
        </div>
        <div className="mb-3">
          <label>Roll Number</label>
          <input
            type="text"
            className="form-control"
            value={roll}
            onChange={(e) => setRoll(e.target.value)}
            placeholder="Enter roll number"
          />
        </div>

        {/* Error message display */}
        {error && <div className="text-danger mb-3">{error}</div>}

        <button type="submit" className="btn btn-primary">Add Student</button>
      </form>
    </div>
  );
};

export default AddStudent;

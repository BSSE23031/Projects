import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getStudents, saveStudents } from '../utils/storage';

const EditStudent = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [name, setName] = useState('');
  const [roll, setRoll] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    const students = getStudents();
    const student = students.find((s) => s.id === parseInt(id));
    if (student) {
      setName(student.name);
      setRoll(student.roll);
    }
  }, [id]);

  const handleUpdate = (e) => {
    e.preventDefault();

    if (!name || !roll) {
      setError('All fields are required!');
      return;
    }

    const students = getStudents();
    const updated = students.map((s) =>
      s.id === parseInt(id) ? { ...s, name, roll } : s
    );

    saveStudents(updated);
    setError('');
    navigate('/');
  };

  return (
    <div className="container mt-4">
      <h2>Edit Student</h2>
      <form onSubmit={handleUpdate}>
        <div className="mb-3">
          <label>Student Name</label>
          <input
            type="text"
            className="form-control"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </div>
        <div className="mb-3">
          <label>Roll Number</label>
          <input
            type="text"
            className="form-control"
            value={roll}
            onChange={(e) => setRoll(e.target.value)}
          />
        </div>
        {error && <div className="text-danger mb-3">{error}</div>}
        <button type="submit" className="btn btn-primary">Update Student</button>
      </form>
    </div>
  );
};

export default EditStudent;

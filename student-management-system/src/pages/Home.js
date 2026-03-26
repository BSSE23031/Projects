import React, { useEffect, useState } from 'react';
import StudentCard from '../components/StudentCard';
import { getStudents, saveStudents } from '../utils/storage';

const Home = () => {
  const [students, setStudents] = useState([]);

  useEffect(() => {
    const data = getStudents();
    setStudents(data);
  }, []);

  const handleDelete = (id) => {
    const updated = students.filter((s) => s.id !== id);
    saveStudents(updated);
    setStudents(updated); // Directly update state
  };

  return (
    <div className="container mt-4">
      <h2>All Students</h2>
      {students.length === 0 ? (
        <p>No students found. Click "Add Student" to create one.</p>
      ) : (
        <ul className="list-group">
          {students.map((student) => (
            <StudentCard key={student.id} student={student} onDelete={handleDelete} />
          ))}
        </ul>
      )}
    </div>
  );
};

export default Home;

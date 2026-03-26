import React from 'react';
import { Link } from 'react-router-dom';

const StudentCard = ({ student, onDelete }) => {
  return (
    <li className="list-group-item d-flex justify-content-between align-items-center">
      <div>
        <strong>{student.name}</strong> — Roll No: {student.roll}
      </div>
      <div>
        <Link to={`/edit/${student.id}`} className="btn btn-sm btn-warning me-2">
          Edit
        </Link>
        <button onClick={() => onDelete(student.id)} className="btn btn-sm btn-danger">
          Delete
        </button>
      </div>
    </li>
  );
};

export default StudentCard;

// Get students from localStorage
export function getStudents() {
  return JSON.parse(localStorage.getItem('students') || '[]');
}

// Save students to localStorage
export function saveStudents(students) {
  localStorage.setItem('students', JSON.stringify(students));
}

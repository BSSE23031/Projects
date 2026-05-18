const API_BASE = "https://cwpkyodb33.execute-api.us-east-1.amazonaws.com/prod";
const examList = document.getElementById("examList");

async function loadSubjectiveExams() {
  const teacherId = localStorage.getItem("userId");

  const res = await fetch(`${API_BASE}/getTeacherExams?teacherId=${teacherId}`);

  const exams = await res.json();
  examList.innerHTML = "";

  if (!exams || exams.length === 0) {
    examList.innerHTML = "<p>No subjective exams created yet.</p>";
    return;
  }

  exams.forEach((exam) => {
    examList.innerHTML += `
      <div class="exam-card">
        <h4>${exam.title}</h4>
        <p><b>Course:</b> ${exam.courseId}</p>
        <p><b>Class:</b> ${exam.class}</p>
        <p><b>Duration:</b> ${exam.duration} minutes</p>

        <a class="btn"
           href="teacher-exam-results.html?examId=${exam.examId}">
          View Results
        </a>
      </div>
    `;
  });
}

loadSubjectiveExams();

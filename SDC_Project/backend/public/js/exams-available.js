const API_BASE = "https://cwpkyodb33.execute-api.us-east-1.amazonaws.com/prod";
const examBody = document.getElementById("examBody");

const studentId = localStorage.getItem("userId");

if (!studentId) {
  alert("Student not logged in");
  window.location.href = "login.html";
}

// ================= LOAD AVAILABLE EXAMS =================
async function loadExams() {
  try {
    const res = await fetch(
      `${API_BASE}/available-exams?studentId=${studentId}`
    );

    if (!res.ok) {
      throw new Error("API error");
    }

    const exams = await res.json();
    console.log("EXAMS FROM API:", exams);

    examBody.innerHTML = "";

    if (!Array.isArray(exams) || exams.length === 0) {
      examBody.innerHTML = `
        <tr>
          <td colspan="5">No exams available</td>
        </tr>`;
      return;
    }

    exams.forEach((exam) => {
      examBody.innerHTML += `
        <tr>
          <td>${exam.courseId || "-"}</td>
          <td>${exam.class}</td>
          <td>${exam.title}</td>
          <td>${exam.questions?.length || 0}</td>
          <td>
            <a href="exam-attempt.html?examId=${exam.examId}" class="btn">
              Start Exam
            </a>
          </td>
        </tr>
      `;
    });
  } catch (err) {
    console.error("Load Exams Error:", err);
    examBody.innerHTML = `
      <tr>
        <td colspan="5">Error loading exams</td>
      </tr>`;
  }
}

// ================= START =================
loadExams();

const API_BASE = "https://cwpkyodb33.execute-api.us-east-1.amazonaws.com/prod";

async function loadTeacherQuizzes() {
  const teacherId = localStorage.getItem("userId");

  if (!teacherId) {
    alert("Please login again");
    return;
  }

  const res = await fetch(
    `${API_BASE}/getTeacherQuizzes?teacherId=${teacherId}`
  );

  const quizzes = await res.json();
  console.log("Teacher quizzes:", quizzes);

  const list = document.getElementById("quizList");
  list.innerHTML = "";

  if (!quizzes || quizzes.length === 0) {
    list.innerHTML = "<p>No quizzes created yet</p>";
    return;
  }

  quizzes.forEach((quiz) => {
    list.innerHTML += `
      <div class="exam-card">
        <h4>${quiz.title}</h4>
        <button class="btn"
          onclick="viewResults('${quiz.quizId}')">
          View Results
        </button>
      </div>
    `;
  });
}

function viewResults(quizId) {
  window.location.href = `teacher-quiz-results.html?quizId=${quizId}`;
}

loadTeacherQuizzes();

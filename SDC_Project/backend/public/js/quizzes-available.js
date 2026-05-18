const quizBody = document.getElementById("quizBody");
const studentId = localStorage.getItem("userId");

async function loadAvailableQuizzes() {
  if (!studentId) {
    alert("Student not logged in");
    return;
  }

  try {
    const res = await fetch(
      `https://cwpkyodb33.execute-api.us-east-1.amazonaws.com/prod/available-quizzes?studentId=${studentId}`
    );

    const quizzes = await res.json();
    quizBody.innerHTML = "";

    if (!quizzes || quizzes.length === 0) {
      quizBody.innerHTML = `
        <tr>
          <td colspan="4">No quizzes available</td>
        </tr>`;
      return;
    }

    quizzes.forEach((q) => {
      quizBody.innerHTML += `
            <tr>
            <td>${q.batch}-${q.section}</td>
            <td>${q.title}</td>
            <td>${q.questions.length}</td>
            <td>
                <button class="start-btn"
                onclick="window.location.href='./quiz_attempt.html?quizId=${q.quizId}'">
                Start Quiz
                </button>
            </td>
            </tr>
        `;
    });
  } catch (err) {
    console.error(err);
    quizBody.innerHTML = `
      <tr>
        <td colspan="4">Error loading quizzes</td>
      </tr>`;
  }
}

loadAvailableQuizzes();

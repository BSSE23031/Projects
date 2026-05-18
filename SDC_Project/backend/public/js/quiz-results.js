const API_BASE = "https://cwpkyodb33.execute-api.us-east-1.amazonaws.com/prod";

const resultBody = document.getElementById("resultBody");
const studentId = localStorage.getItem("userId");

async function loadQuizResults() {
  if (!studentId) {
    resultBody.innerHTML =
      "<tr><td colspan='6'>Student not logged in</td></tr>";
    return;
  }

  try {
    const res = await fetch(`${API_BASE}/quiz-results?studentId=${studentId}`);

    if (!res.ok) {
      resultBody.innerHTML =
        "<tr><td colspan='6'>Failed to load results</td></tr>";
      return;
    }

    const results = await res.json();
    resultBody.innerHTML = "";

    if (!results || results.length === 0) {
      resultBody.innerHTML =
        "<tr><td colspan='6'>No quiz attempts found</td></tr>";
      return;
    }

    results.forEach((r) => {
      const status = r.obtainedMarks >= r.totalMarks * 0.4 ? "Pass" : "Fail";

      resultBody.innerHTML += `
        <tr>
          <td>-</td>
          <td>${r.quizTitle}</td>
          <td>${r.quizId}</td>
          <td>${r.obtainedMarks}</td>
          <td>${r.totalMarks}</td>
          <td>
            <span class="${status === "Pass" ? "status-pass" : "status-fail"}">
              ${status}
            </span>
          </td>
        </tr>
      `;
    });
  } catch (err) {
    console.error("Quiz results error:", err);
    resultBody.innerHTML = "<tr><td colspan='6'>Server error</td></tr>";
  }
}

loadQuizResults();

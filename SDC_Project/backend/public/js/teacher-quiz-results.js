const API_BASE = "https://cwpkyodb33.execute-api.us-east-1.amazonaws.com/prod";

const resultBody = document.getElementById("resultBody");

// 🔹 quizId URL se lo
const params = new URLSearchParams(window.location.search);
const quizId = params.get("quizId");

if (!quizId) {
  alert("Quiz ID missing in URL");
}

// 🔹 Load results directly
async function loadResults() {
  try {
    const res = await fetch(`${API_BASE}/getQuizResults?quizId=${quizId}`);
    const results = await res.json();

    resultBody.innerHTML = "";

    if (!results || results.length === 0) {
      resultBody.innerHTML = `
        <tr>
          <td colspan="3">No student has attempted this quiz yet</td>
        </tr>
      `;
      return;
    }

    results.forEach((r) => {
      resultBody.innerHTML += `
        <tr>
          <td>${r.studentName}</td>
          <td>${r.rollNo}</td>
          <td>${r.obtainedMarks} / ${r.totalMarks}</td>
        </tr>
      `;
    });
  } catch (err) {
    console.error(err);
    alert("Error loading quiz results");
  }
}

loadResults();

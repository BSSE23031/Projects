const API_BASE = "https://cwpkyodb33.execute-api.us-east-1.amazonaws.com/prod";
const examId = new URLSearchParams(window.location.search).get("examId");
const examBody = document.getElementById("examBody");

async function loadResults() {
  const res = await fetch(`${API_BASE}/getExamResults?examId=${examId}`);
  const results = await res.json();

  examBody.innerHTML = "";

  if (!results || results.length === 0) {
    examBody.innerHTML = `<tr><td colspan="3">No student attempted yet</td></tr>`;
    return;
  }

  results.forEach((r) => {
    examBody.innerHTML += `
      <tr>
        <td>${r.studentName}</td>
        <td>${r.rollNo}</td>
        <td>${r.obtainedMarks} / ${r.totalMarks}</td>
      </tr>
    `;
  });
}

loadResults();

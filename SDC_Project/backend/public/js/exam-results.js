const API_BASE = "https://cwpkyodb33.execute-api.us-east-1.amazonaws.com/prod";
const resultBody = document.getElementById("resultBody");

const studentId = localStorage.getItem("userId");

async function loadResults() {
  try {
    const res = await fetch(`${API_BASE}/exam-results?studentId=${studentId}`);

    const results = await res.json();
    resultBody.innerHTML = "";

    if (!Array.isArray(results) || results.length === 0) {
      resultBody.innerHTML = `<tr><td colspan="4">No exam attempts</td></tr>`;
      return;
    }

    results.forEach((r) => {
      // ✅ 40% pass rule
      const percentage = (r.obtainedMarks / r.totalMarks) * 100;
      const status = percentage >= 40 ? "Pass" : "Fail";

      resultBody.innerHTML += `
        <tr>
          <td>${r.examId}</td>
          <td>
            <span class="${status === "Pass" ? "status-pass" : "status-fail"}">
              ${status}
            </span>
          </td>
          <td>${r.obtainedMarks}</td>
          <td>${r.totalMarks}</td>
        </tr>
      `;
    });
  } catch (err) {
    console.error("Load exam results error:", err);
    resultBody.innerHTML = `<tr><td colspan="4">Error loading results</td></tr>`;
  }
}

loadResults();

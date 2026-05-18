const API_BASE = "https://cwpkyodb33.execute-api.us-east-1.amazonaws.com/prod";
const examId = new URLSearchParams(window.location.search).get("examId");
const studentId = localStorage.getItem("userId");

let exam;
let timerInterval;
let timeLeft;

// ================= LOAD EXAM =================
async function loadExam() {
  const res = await fetch(`${API_BASE}/get-exam?examId=${examId}`);
  exam = await res.json();

  document.getElementById("examTitle").innerText = exam.title;

  timeLeft = exam.duration * 60; // minutes → seconds
  startTimer();

  const form = document.getElementById("examForm");
  form.innerHTML = "";

  exam.questions.forEach((q, i) => {
    form.innerHTML += `
      <div class="exam-card">
        <p><b>Q${i + 1}:</b> ${q.question}</p>
        <textarea id="ans${i}" required></textarea>
      </div>
    `;
  });
}

// ================= TIMER =================
function startTimer() {
  timerInterval = setInterval(() => {
    const min = Math.floor(timeLeft / 60);
    const sec = timeLeft % 60;

    document.getElementById("timer").innerText = `Time Left: ${min}:${
      sec < 10 ? "0" : ""
    }${sec}`;

    timeLeft--;

    if (timeLeft < 0) {
      clearInterval(timerInterval);
      autoSubmit();
    }
  }, 1000);
}

// ================= AUTO SUBMIT =================
function autoSubmit() {
  document.getElementById("msg").innerText =
    "⏰ Time over! Auto submitting exam...";
  submitExam(true);
}

// ================= SUBMIT EXAM =================
async function submitExam(isAuto = false) {
  clearInterval(timerInterval);
  document.getElementById("submitBtn").disabled = true;

  const answers = exam.questions.map((q, i) => ({
    questionId: q.questionId,
    answer: document.getElementById(`ans${i}`).value || "",
  }));

  try {
    const res = await fetch(`${API_BASE}/submit-exam`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        examId,
        studentId,
        answers,
      }),
    });

    const data = await res.json();

    if (!res.ok) {
      document.getElementById("msg").innerText =
        data.message || "Submission failed";
      return;
    }

    document.getElementById(
      "msg"
    ).innerText = `✅ Exam submitted successfully! Marks: ${data.obtainedMarks}/${data.totalMarks}`;

    setTimeout(() => {
      window.location.href = "exam-results.html";
    }, 2000);
  } catch (err) {
    document.getElementById("msg").innerText = "❌ Server error";
  }
}

document
  .getElementById("submitBtn")
  .addEventListener("click", () => submitExam(false));

loadExam();

const API_BASE = "https://cwpkyodb33.execute-api.us-east-1.amazonaws.com/prod";

const quizId = new URLSearchParams(window.location.search).get("quizId");
const studentId = localStorage.getItem("userId");

let quiz;
let timerInterval;
let timeLeft;

// 🚫 BASIC GUARD
if (!quizId || !studentId) {
  alert("Invalid quiz or session expired");
  window.location.href = "quizzes_available.html";
}

/* =========================
   LOAD QUIZ
========================= */
async function loadQuiz() {
  try {
    const res = await fetch(`${API_BASE}/getQuiz?quizId=${quizId}`);
    quiz = await res.json();

    if (!res.ok) {
      document.getElementById("msg").innerText =
        quiz.message || "Quiz not found";
      return;
    }

    document.getElementById("quizTitle").innerText = quiz.title;

    // ⏱️ TIMER (minutes → seconds)
    timeLeft = quiz.time * 60;
    startTimer();

    const form = document.getElementById("quizForm");
    form.innerHTML = "";

    quiz.questions.forEach((q, i) => {
      form.innerHTML += `
        <div class="exam-card">
          <p><b>Q${i + 1}:</b> ${q.question}</p>
          ${q.options
            .map(
              (opt, idx) => `
                <label>
                  <input type="radio" name="q${i}" value="${idx}" />
                  ${opt}
                </label><br>
              `
            )
            .join("")}
        </div>
      `;
    });
  } catch (err) {
    document.getElementById("msg").innerText = "❌ Failed to load quiz";
  }
}

/* =========================
   TIMER
========================= */
function startTimer() {
  const timerEl = document.getElementById("timer");

  timerInterval = setInterval(() => {
    const min = Math.floor(timeLeft / 60);
    const sec = timeLeft % 60;

    timerEl.innerText = `Time Left: ${min}:${sec < 10 ? "0" : ""}${sec}`;
    timeLeft--;

    if (timeLeft < 0) {
      clearInterval(timerInterval);
      autoSubmit();
    }
  }, 1000);
}

/* =========================
   AUTO SUBMIT
========================= */
function autoSubmit() {
  document.getElementById("msg").innerText =
    "⏰ Time over! Quiz auto-submitted.";
  submitQuiz(true);
}

/* =========================
   SUBMIT QUIZ
========================= */
async function submitQuiz(isAuto = false) {
  clearInterval(timerInterval);
  document.getElementById("submitBtn").disabled = true;

  const answers = quiz.questions.map((q, i) => {
    const selected = document.querySelector(`input[name="q${i}"]:checked`);
    return {
      questionIndex: i,
      selectedOption: selected ? Number(selected.value) : -1,
    };
  });

  try {
    const res = await fetch(`${API_BASE}/submit-quiz`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ quizId, studentId, answers }),
    });

    const data = await res.json();

    if (!res.ok) {
      document.getElementById("msg").innerText =
        data.message || "❌ Submission failed";
      document.getElementById("submitBtn").disabled = false;
      return;
    }

    document.getElementById("msg").innerText = `✅ Quiz Submitted Successfully!
Marks: ${data.obtainedMarks}/${data.totalMarks}`;

    // 🔁 redirect to results
    setTimeout(() => {
      window.location.href = "quiz_results.html";
    }, 2000);
  } catch (err) {
    document.getElementById("msg").innerText = "❌ Server error";
    document.getElementById("submitBtn").disabled = false;
  }
}

/* =========================
   EVENTS
========================= */
document
  .getElementById("submitBtn")
  .addEventListener("click", () => submitQuiz(false));

loadQuiz();

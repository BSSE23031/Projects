const API_BASE = "https://cwpkyodb33.execute-api.us-east-1.amazonaws.com/prod";

// 🔒 SAFE teacherId (JS crash se bachane ke liye)
const teacherId = localStorage.getItem("userId") || "TCHR_TEST";

let questionCount = 0;

// ================= ADD QUESTION =================
function addQuestion() {
  const i = questionCount;

  const div = document.createElement("div");
  div.className = "exam-card";

  div.innerHTML = `
    <input id="q${i}" placeholder="Question" required /><br><br>

    <input id="a${i}" placeholder="Option A" required />
    <input id="b${i}" placeholder="Option B" required />
    <input id="c${i}" placeholder="Option C" required />
    <input id="d${i}" placeholder="Option D" required /><br><br>

    <label>Correct Option:</label>
    <select id="correct${i}">
      <option value="0">A</option>
      <option value="1">B</option>
      <option value="2">C</option>
      <option value="3">D</option>
    </select>
    <hr/>
  `;

  document.getElementById("questions").appendChild(div);
  questionCount++;
}

// ================= SAVE QUIZ =================
document.getElementById("quizForm").addEventListener("submit", async (e) => {
  e.preventDefault();

  if (questionCount === 0) {
    msg.innerText = "Please add at least one question";
    return;
  }

  const classValue = `${batch.value}-${section.value}`;

  const quiz = {
    quizId: "QUIZ_" + Date.now(),
    teacherId,
    title: title.value,
    class: classValue,
    time: Number(time.value),
    type: "objective",
    questions: [],
  };

  for (let i = 0; i < questionCount; i++) {
    quiz.questions.push({
      question: document.getElementById(`q${i}`).value,
      options: [
        document.getElementById(`a${i}`).value,
        document.getElementById(`b${i}`).value,
        document.getElementById(`c${i}`).value,
        document.getElementById(`d${i}`).value,
      ],
      correct: Number(document.getElementById(`correct${i}`).value),
    });
  }

  try {
    const res = await fetch(`${API_BASE}/create-quiz`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(quiz),
    });

    const data = await res.json();
    msg.innerText = data.message;
    msg.style.color = "green";
  } catch (err) {
    msg.innerText = "Error creating quiz";
    msg.style.color = "red";
  }
});

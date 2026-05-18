let q = 0;
const API_BASE = "https://cwpkyodb33.execute-api.us-east-1.amazonaws.com/prod";
const msg = document.getElementById("msg");

function addQ() {
  const d = document.createElement("div");
  d.className = "exam-card";
  d.innerHTML = `
    <textarea id="ques${q}" placeholder="Question" required></textarea><br>
    <input id="marks${q}" type="number" placeholder="Marks" required />
    <input id="keys${q}" placeholder="Keywords (comma separated)" required /><hr/>
  `;
  document.getElementById("questions").appendChild(d);
  q++;
}

document.getElementById("examForm").addEventListener("submit", async (e) => {
  e.preventDefault();

  const teacherId = localStorage.getItem("userId");
  if (!teacherId) {
    alert("Teacher not logged in");
    return;
  }

  const exam = {
    examId: "EXAM_" + Date.now(),
    teacherId,
    type: "subjective",
    title: title.value,
    courseId: courseId.value,
    class: batch.value + "-" + section.value,
    duration: Number(duration.value),
    questions: Array.from({ length: q }).map((_, i) => ({
      question: document.getElementById(`ques${i}`).value,
      marks: Number(document.getElementById(`marks${i}`).value),
      keywords: document
        .getElementById(`keys${i}`)
        .value.split(",")
        .map((k) => k.trim().toLowerCase()),
    })),
  };

  try {
    const res = await fetch(`${API_BASE}/create-exam`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(exam),
    });

    const data = await res.json();
    if (!res.ok) throw new Error(data.message);

    msg.innerText = "Exam created successfully!";
    msg.style.color = "green";

    e.target.reset();
    document.getElementById("questions").innerHTML = "";
    q = 0;
  } catch (err) {
    console.error(err);
    msg.innerText = "Error creating exam";
    msg.style.color = "red";
  }
});

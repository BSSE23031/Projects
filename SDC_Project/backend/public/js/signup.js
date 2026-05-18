const API_BASE = "https://cwpkyodb33.execute-api.us-east-1.amazonaws.com/prod";

document
  .getElementById("signupForm")
  .addEventListener("submit", async function (e) {
    e.preventDefault();

    const role = document.getElementById("role").value;

    // COMMON DATA
    let userData = {
      name: document.getElementById("name").value,
      email: document.getElementById("email").value,
      password: document.getElementById("password").value,
      role: role,
    };

    // 👨‍🎓 STUDENT
    if (role === "student") {
      userData.rollNo = document.getElementById("rollNo").value;
      userData.batch = document.getElementById("batch").value;
      userData.section = document.getElementById("section").value;

      if (!userData.rollNo || !userData.batch || !userData.section) {
        alert("Please fill all student fields");
        return;
      }
    }

    // 👩‍🏫 TEACHER
    if (role === "teacher") {
      userData.rollNo = null;
      userData.batch = null;
      userData.section = null;
    }

    try {
      const response = await fetch(`${API_BASE}/signup`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(userData),
      });

      const result = await response.json();

      if (response.ok) {
        alert("Signup successful! Please login.");
        window.location.href = "login.html";
      } else {
        alert(result.message || "Signup failed");
      }
    } catch (error) {
      alert("Server error. Try again later.");
      console.error("Signup error:", error);
    }
  });

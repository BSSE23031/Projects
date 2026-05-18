// frontend/js/login.js

const API_BASE = "https://cwpkyodb33.execute-api.us-east-1.amazonaws.com/prod";

document
  .getElementById("loginForm")
  .addEventListener("submit", async function (e) {
    e.preventDefault();

    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value.trim();

    try {
      const response = await fetch(`${API_BASE}/login`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email, password }),
      });

      const result = await response.json();
      console.log("LOGIN RESPONSE:", result);

      if (!result.success) {
        alert(result.message || "Invalid email or password");
        return;
      }

      // ✅ SAVE USER INFO
      localStorage.setItem("userId", result.userId);
      localStorage.setItem("role", result.role);
      localStorage.setItem("name", result.name);

      // ✅ ROLE-BASED REDIRECT
      if (result.role === "student") {
        window.location.replace("student-dashboard.html");
      } else if (result.role === "teacher") {
        window.location.replace("teacher-dashboard.html");
      } else {
        alert("Unknown user role");
      }
    } catch (error) {
      console.error("Login error:", error);
      alert("Server error during login");
    }
  });

// ================================
// Student Attachment Portal Script
// ================================

document.addEventListener("DOMContentLoaded", () => {

  // ======== REGISTRATION PAGE ========
  const registrationForm = document.querySelector("form");

  if (registrationForm && registrationForm.action === "#") {
    registrationForm.addEventListener("submit", function (e) {
      e.preventDefault(); // Stop page reload

      // Collect form data
      const student = {
        fullname: document.getElementById("fullname").value.trim(),
        email: document.getElementById("email").value.trim(),
        studentid: document.getElementById("studentid").value.trim(),
        phone: document.getElementById("phone").value.trim(),
        company: document.getElementById("company").value.trim(),
        skill: document.getElementById("skill").value.trim(),
        location: document.getElementById("location").value.trim(),
      };

      // Basic validation
      if (!student.fullname || !student.email || !student.studentid) {
        alert("Please fill in all required fields!");
        return;
      }

      // ✅ Send data to backend
      fetch("http://localhost:5000/api/students", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(student),
      })
        .then(res => res.json())
        .then(data => {
          if (data.error) {
            alert("Error: " + data.error);
          } else {
            alert(data.message || "Registration successful!");
            registrationForm.reset();
          }
        })
        .catch(err => {
          console.error("Error:", err);
          alert("Server error. Please try again later.");
        });
    });
  }

  // ======== DASHBOARD PAGE ========
  const dashboardContainer = document.getElementById("studentList");
  if (dashboardContainer) {
    fetch("http://localhost:5000/api/students")
      .then(res => res.json())
      .then(students => {
        if (students.length === 0) {
          dashboardContainer.innerHTML = "<p>No students registered yet.</p>";
        } else {
          let html = `
            <table border='1' width='100%' cellpadding='8' style='border-collapse: collapse; text-align: left;'>
              <tr style='background-color: #007BFF; color: white;'>
                <th>Name</th>
                <th>Email</th>
                <th>ID</th>
                <th>Company</th>
                <th>Skill</th>
                <th>Location</th>
              </tr>
          `;
          students.forEach(s => {
            html += `
              <tr>
                <td>${s.fullname}</td>
                <td>${s.email}</td>
                <td>${s.studentid}</td>
                <td>${s.company}</td>
                <td>${s.skill}</td>
                <td>${s.location}</td>
              </tr>
            `;
          });
          html += "</table>";
          dashboardContainer.innerHTML = html;
        }
      })
      .catch(err => {
        console.error("Error loading students:", err);
        dashboardContainer.innerHTML = "<p>Failed to load student data.</p>";
      });
  }

  // ======== OPPORTUNITIES PAGE ========
  const searchInput = document.getElementById("search");
  const opportunities = document.querySelectorAll("article");

  if (searchInput) {
    searchInput.addEventListener("keyup", function () {
      const query = this.value.toLowerCase();
      opportunities.forEach(op => {
        const text = op.textContent.toLowerCase();
        op.style.display = text.includes(query) ? "block" : "none";
      });
    });
  }

});

          


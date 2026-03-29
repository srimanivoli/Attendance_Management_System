const API = "http://localhost:5000";

async function addStudent() {
    const name = document.getElementById("name").value;
    if (!name) {
        alert("Please enter a student name");
        return;
    }

    try {
        const res = await fetch(API + "/add-student", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ name })
        });
        
        if (res.ok) {
            document.getElementById("name").value = "";
            loadStudents();
        } else {
            alert("Error adding student");
        }
    } catch (error) {
        console.error("Error:", error);
        alert("Error connecting to server");
    }
}

async function markAttendance(id, status) {
    try {
        const res = await fetch(API + "/mark-attendance/" + id, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ status })
        });
        
        if (res.ok) {
            loadStudents();
        }
    } catch (error) {
        console.error("Error:", error);
    }
}

async function loadStudents() {
    try {
        const res = await fetch(API + "/students");
        const students = await res.json();

        const container = document.getElementById("students");
        if (!container) return;
        
        container.innerHTML = "";

        students.forEach(student => {
            const percentage = student.total === 0 ? 0 :
                ((student.present / student.total) * 100).toFixed(2);

            container.innerHTML += `
                <div class="card">
                    <h3>${student.name}</h3>
                    <p>Attendance: ${percentage}% (${student.present}/${student.total})</p>
                    <button onclick="markAttendance(${student.id},'present')">Present</button>
                    <button onclick="markAttendance(${student.id},'absent')">Absent</button>
                </div>
            `;
        });
    } catch (error) {
        console.error("Error loading students:", error);
        const container = document.getElementById("students");
        if (container) {
            container.innerHTML = "<p style='color:red;'>Error loading students. Make sure the server is running on http://localhost:5000</p>";
        }
    }
}

// Load students when page loads
if (document.getElementById("students")) {
    loadStudents();
}
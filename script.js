// Replace with your API Gateway base URL
const API_BASE = "https://vbge31mk81.execute-api.ap-south-1.amazonaws.com/prod";

// -------------------------------
// Convert file to Base64
// -------------------------------
function fileToBase64(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result.split(",")[1]);
    reader.onerror = err => reject(err);
    reader.readAsDataURL(file);
  });
}

// -------------------------------
// Upload Student Photos
// -------------------------------
async function uploadStudentPhotos() {
  const files = Array.from(document.getElementById("studentPhoto").files);
  if (!files.length) return alert("Please select at least one file!");

  const filesData = await Promise.all(files.map(async file => ({
    filename: file.name,
    body: await fileToBase64(file)
  })));

  try {
    const response = await fetch(`${API_BASE}/upload`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ files: filesData })
    });

    if (!response.ok) throw new Error(`HTTP error ${response.status}`);
    const text = await response.text();
    alert("✅ " + text);
    document.getElementById("studentPhoto").value = "";

  } catch (err) {
    console.error(err);
    alert("❌ Error uploading student photos");
  }
}

// -------------------------------
// Mark Attendance
// -------------------------------
async function markAttendance() {
  const files = Array.from(document.getElementById("classPhoto").files);
  if (!files.length) return alert("Please select at least one classroom photo.");

  const filesData = await Promise.all(files.map(async file => ({
    filename: file.name,
    body: await fileToBase64(file)
  })));

  try {
    const response = await fetch(`${API_BASE}/attendance`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ files: filesData })
    });

    if (!response.ok) throw new Error(`HTTP error ${response.status}`);
    const responseData = await response.json();
    const body = typeof responseData.body === "string" ? JSON.parse(responseData.body) : responseData.body;

    // Show Present/Absent in table
    const table = document.getElementById("attendanceTable");
    const tbody = document.getElementById("attendanceBody");
    tbody.innerHTML = "";

    body.present.forEach(student => {
      const row = `<tr><td>${student}</td><td style="color:green;">Present</td></tr>`;
      tbody.innerHTML += row;
    });

    body.absent.forEach(student => {
      const row = `<tr><td>${student}</td><td style="color:red;">Absent</td></tr>`;
      tbody.innerHTML += row;
    });

    table.style.display = "table";
    document.getElementById("classPhoto").value = "";

  } catch (err) {
    console.error(err);
    alert("❌ Error marking attendance");
  }
}

// -------------------------------
// Get Attendance Records
// -------------------------------
async function getAttendance() {
  try {
    const response = await fetch(`${API_BASE}/getattendance`);
    if (!response.ok) throw new Error(`HTTP error ${response.status}`);
    const data = await response.json();

    const container = document.getElementById("attendanceRecords");
    container.innerHTML = "<h4>Attendance Records:</h4>";

    if (!Array.isArray(data) || data.length === 0) {
      container.innerHTML += "<p>No attendance records found.</p>";
      return;
    }

    const table = document.createElement("table");
    table.innerHTML = `<thead><tr><th>Student ID</th><th>Date</th><th>Status</th></tr></thead>`;
    const tbody = document.createElement("tbody");

    data.forEach(record => {
      const row = document.createElement("tr");
      row.innerHTML = `<td>${record.StudentId}</td><td>${record.Date}</td><td>${record.Status}</td>`;
      tbody.appendChild(row);
    });

    table.appendChild(tbody);
    container.appendChild(table);

  } catch (err) {
    console.error(err);
    alert("❌ Error fetching attendance records");
  }
}

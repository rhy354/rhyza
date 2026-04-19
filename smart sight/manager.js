console.log("MANAGER JS LOADED");
let currentUserProfile = null; // To store the loaded user profile
window.showPanel = function (panel) {

  const sections = [
    "profilePanel",
    "monitorPanel",
    "usersPanel",
    "requestsPanel"
  ];

  sections.forEach(id => {
    const el = document.getElementById(id);
    if (el) el.classList.add("hidden");
  });

  const target = document.getElementById(panel + "Panel");
  if (target) target.classList.remove("hidden");

  if (panel === "profile") loadManagerProfile();
  if (panel === "users") loadUsers();
  if (panel === "requests") loadRequests();
};

// Load manager profile
function loadManagerProfile() {
  const manager = JSON.parse(sessionStorage.getItem("currentUser"));

  if (!manager) {
    document.getElementById("profilePanel").innerHTML = "<p>No profile data.</p>";
    return;
  }

  document.getElementById("mPic").src = manager.manager.photo || "default-profile.png";
  document.getElementById("mName").innerText = manager.manager.name;
  document.getElementById("mEmail").innerText = manager.manager.email;
  document.getElementById("mJob").innerText = manager.manager.job;
  document.getElementById("mDept").innerText = "Operations"; // Assuming
  document.getElementById("mPhone").innerText = manager.manager.phone || "N/A";
}

// Toggle manager info
function toggleManagerInfo() {
  document.getElementById("mInfo").classList.toggle("hidden");
}

// Edit manager
function editManager() {
  const newName = prompt("New Name:");
  const newJob = prompt("New Job:");

  if (!newName || !newJob) return;

  // For manager editing themselves, perhaps direct update or request
  alert("Profile update requested!");
}

// Toggle VI info
function toggleVI() {
  document.getElementById("viInfo").classList.toggle("hidden");
}

// Edit VI (same as in app.js)
function editVI() {
  const newName = prompt("New VI Name:");
  const newDevice = prompt("New Device ID:");

  if (!newName || !newDevice) return;

  const requests = JSON.parse(localStorage.getItem("editRequests")) || [];
  requests.push({
    type: "VI_UPDATE",
    uid: currentUserProfile ? currentUserProfile.guardian.email : "unknown",
    newData: { name: newName, deviceId: newDevice },
    status: "pending"
  });
  localStorage.setItem("editRequests", JSON.stringify(requests));

  alert("Edit request sent for approval");
}

// Edit Guardian
function editGuardian() {
  const name = prompt("New name:");
  const age = prompt("New age:");
  const address = prompt("New address:");

  if (!name || !age || !address) return;

  const requests = JSON.parse(localStorage.getItem("editRequests")) || [];
  requests.push({
    type: "GUARDIAN_UPDATE",
    uid: currentUserProfile ? currentUserProfile.guardian.email : "unknown",
    newData: { name, age, address },
    status: "pending"
  });
  localStorage.setItem("editRequests", JSON.stringify(requests));

  alert("Edit request sent for approval");
}

// Load monitoring data for users and their devices
function loadMonitoring() {
  const list = document.getElementById("monitorList");
  list.innerHTML = "";

  // Get users
  const users = JSON.parse(localStorage.getItem("users")) || [];
  const viUsers = users.filter(u => u.role === "user");

  // Initial device data
  window.devices = [
    { id: "DEV001", status: "Used", distance: 150, speed: 2.5, danger: "Safe" },
    { id: "DEV002", status: "Not Used", distance: 0, speed: 0, danger: "Safe" },
    { id: "DEV003", status: "Used", distance: 80, speed: 1.8, danger: "Warning" },
    { id: "DEV004", status: "Used", distance: 120, speed: 3.2, danger: "Safe" },
    { id: "DEV005", status: "Used", distance: 200, speed: 4.0, danger: "Safe" }
  ];

  viUsers.forEach(user => {
    const device = window.devices.find(d => d.id === user.viInfo.deviceId);
    if (device) {
      list.innerHTML += `
        <div class="card">
          <h3>User: ${user.viInfo.name}</h3>
          <p><b>Device ID:</b> ${device.id}</p>
          <p><b>Status:</b> ${device.status}</p>
          <p><b>Distance:</b> ${device.distance.toFixed(1)} cm</p>
          <p><b>Speed:</b> ${device.speed.toFixed(1)} km/h</p>
          <p><b>Danger Level:</b> <span style="color: ${device.danger === 'Safe' ? 'green' : device.danger === 'Warning' ? 'orange' : 'red'}">${device.danger}</span></p>
          <p><b>Guardian:</b> ${user.guardian.name} (${user.guardian.email})</p>
        </div>
      `;
    }
  });

  // Update every 2 seconds for live effect
  if (!window.monitoringInterval) {
    window.monitoringInterval = setInterval(updateMonitoringData, 2000);
  }
}

function updateMonitoringData() {
  window.devices.forEach(device => {
    if (device.status === "Used") {
      // Simulate movement
      device.distance += Math.random() * 10 - 5; // -5 to +5
      device.distance = Math.max(0, device.distance); // Not negative
      device.speed = Math.random() * 5; // 0-5 km/h

      // Danger level based on distance
      if (device.distance < 50) {
        device.danger = "Danger";
      } else if (device.distance < 100) {
        device.danger = "Warning";
      } else {
        device.danger = "Safe";
      }
    }
  });

  updateMonitoringDisplay();
}

function updateMonitoringDisplay() {
  const list = document.getElementById("monitorList");
  list.innerHTML = "";

  const users = JSON.parse(localStorage.getItem("users")) || [];
  const viUsers = users.filter(u => u.role === "user");

  viUsers.forEach(user => {
    const device = window.devices.find(d => d.id === user.viInfo.deviceId);
    if (device) {
      list.innerHTML += `
        <div class="card">
          <h3>User: ${user.viInfo.name}</h3>
          <p><b>Device ID:</b> ${device.id}</p>
          <p><b>Status:</b> ${device.status}</p>
          <p><b>Distance:</b> ${device.distance.toFixed(1)} cm</p>
          <p><b>Speed:</b> ${device.speed.toFixed(1)} km/h</p>
          <p><b>Danger Level:</b> <span style="color: ${device.danger === 'Safe' ? 'green' : device.danger === 'Warning' ? 'orange' : 'red'}">${device.danger}</span></p>
          <p><b>Guardian:</b> ${user.guardian.name} (${user.guardian.email})</p>
        </div>
      `;
    }
  });
}

// Load users list
function loadUsers() {
  const list = document.getElementById("usersList");
  list.innerHTML = "";

  const users = JSON.parse(localStorage.getItem("users")) || [];

  if (users.length === 0) {
    list.innerHTML = "<p>No users registered yet.</p>";
    return;
  }

  users.forEach(user => {
    if (user.role === "user") {
      list.innerHTML += `
        <div class="card">
          <h3>VI User: ${user.viInfo.name}</h3>
          <p><b>Device ID:</b> ${user.viInfo.deviceId}</p>
          <p><b>Guardian:</b> ${user.guardian.name} (${user.guardian.email})</p>
        </div>
      `;
    }
  });
}

// Load edit requests
function loadRequests() {
  const list = document.getElementById("requestsList");
  list.innerHTML = "";

  const requests = JSON.parse(localStorage.getItem("editRequests")) || [];

  if (requests.length === 0) {
    list.innerHTML = "<p>No edit requests.</p>";
    return;
  }

  requests.forEach((req, index) => {
    list.innerHTML += `
      <div class="card">
        <h3>Request: ${req.type}</h3>
        <p><b>User:</b> ${req.uid}</p>
        <p><b>New Data:</b> ${JSON.stringify(req.newData)}</p>
        <p><b>Status:</b> ${req.status}</p>
        <button onclick="approveRequest(${index})">Approve</button>
        <button onclick="rejectRequest(${index})">Reject</button>
      </div>
    `;
  });
}

// Approve request
function approveRequest(index) {
  const requests = JSON.parse(localStorage.getItem("editRequests")) || [];
  requests[index].status = "approved";
  localStorage.setItem("editRequests", JSON.stringify(requests));
  loadRequests(); // Reload
  alert("Request approved!");
}

// Reject request
function rejectRequest(index) {
  const requests = JSON.parse(localStorage.getItem("editRequests")) || [];
  requests[index].status = "rejected";
  localStorage.setItem("editRequests", JSON.stringify(requests));
  loadRequests(); // Reload
  alert("Request rejected!");
}

function editManager() {
  const newName = prompt("New name:");
  const newJob = prompt("New job position:");

  if (!newName || !newJob) return;

  const requests = JSON.parse(localStorage.getItem("editRequests")) || [];
  requests.push({
    type: "MANAGER_UPDATE",
    uid: JSON.parse(sessionStorage.getItem("currentUser")).manager.email,
    newData: { name: newName, job: newJob },
    status: "pending"
  });
  localStorage.setItem("editRequests", JSON.stringify(requests));

  alert("Profile update sent to admin for approval");
}

function loadLogs() {
  const list = document.getElementById("logsList");
  list.innerHTML = "";

  // Simulate logs since Firebase not set up
  const logs = [
    { email: "guardian@example.com", device: "DEV001", time: "2026-04-19 10:00" },
    { email: "manager@example.com", device: "DEV002", time: "2026-04-19 11:00" }
  ];

  logs.forEach(l => {
    list.innerHTML += `
      <div class="card">
        <p><b>Email:</b> ${l.email}</p>
        <p><b>Device:</b> ${l.device}</p>
        <p><b>Time:</b> ${l.time}</p>
      </div>
    `;
  });
}

window.logout = function () {
  sessionStorage.removeItem("currentUser");
  window.location.href = "login.html";
};
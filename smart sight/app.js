const currentUser = JSON.parse(sessionStorage.getItem("currentUser"));

if (!currentUser) {
  window.location.href = "login.html";
}

// ================= LOGOUT =================
function logout() {
  sessionStorage.removeItem("currentUser");
  window.location.href = "login.html";
}

// ================= INITIAL DEVICE =================
document.getElementById("deviceId").innerText =
  currentUser?.viInfo?.deviceId || "No Device";

// ================= PANEL SWITCH (CLEANED) =================
function showPanel(panel) {
  const panels = [
    "devicePanel",
    "profilePanel",
    "settingsPanel",
    "monitorPanel" // ADDED
  ];

  panels.forEach(id => {
    const el = document.getElementById(id);
    if (el) el.classList.add("hidden");
  });

  if (panel === "profile") {
    loadUserProfile();
    loadManagerProfile();
    document.getElementById("profilePanel").classList.remove("hidden");
  }

  if (panel === "settings") {
    loadSettings();
    document.getElementById("settingsPanel").classList.remove("hidden");
  }

  if (panel === "device") {
    document.getElementById("devicePanel").classList.remove("hidden");
  }

  // ================= LIVE MONITORING =================
  if (panel === "monitor") {
    loadLiveMonitoring();
    document.getElementById("monitorPanel").classList.remove("hidden");
  }
}

// ================= DEFAULT VIEW =================
showPanel("device");

// ================= USER PROFILE =================
function loadUserProfile() {
  if (!currentUser?.viInfo) return;

  document.getElementById("uName").innerText = currentUser.viInfo.name;
  document.getElementById("uEmail").innerText = currentUser.guardian?.email || "";
  document.getElementById("uDevice").innerText = currentUser.viInfo.deviceId;
  document.getElementById("uAddress").innerText = currentUser.viInfo.address;

  if (currentUser.guardian) {
    document.getElementById("gName").innerText = currentUser.guardian.name;
    document.getElementById("gEmail").innerText = currentUser.guardian.email;
    document.getElementById("gAge").innerText = currentUser.guardian.age;
    document.getElementById("gAddress").innerText = currentUser.guardian.address;
  }
}

// ================= MANAGER PROFILE =================
function loadManagerProfile() {
  const users = JSON.parse(localStorage.getItem("users")) || [];
  const manager = users.find(u => u.role === "manager");

  if (!manager) return;

  document.getElementById("mName").innerText = manager.manager.name;
  document.getElementById("mEmail").innerText = manager.manager.email;
  document.getElementById("mJob").innerText = manager.manager.job;
}

// ================= SETTINGS =================
function loadSettings() {
  document.getElementById("managerEmail").innerText =
    currentUser.manager?.email || "N/A";
}

// ================= THEME =================
function toggleTheme() {
  document.body.classList.toggle("dark");
}

// ================= LIVE MONITORING (NEW CLEAN FEATURE) =================
function loadLiveMonitoring() {
  const device = currentUser?.viInfo?.deviceId || "UNKNOWN";

  document.getElementById("monDevice").innerText = device;
  document.getElementById("monStatus").innerText = "Online";

  // placeholder values (replace with ESP32/Firebase later)
  document.getElementById("monDistance").innerText = "0 cm";
  document.getElementById("monSpeed").innerText = "0";
  document.getElementById("monDanger").innerText = "Safe";
}
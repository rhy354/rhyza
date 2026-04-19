// app.js
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.0/firebase-app.js";
import { getAuth, createUserWithEmailAndPassword, signInWithEmailAndPassword, signOut } from "https://www.gstatic.com/firebasejs/10.7.0/firebase-auth.js";
import { getFirestore, doc, setDoc, getDoc } from "https://www.gstatic.com/firebasejs/10.7.0/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyD-7pGe0XieMGyDqX4xhRBaZt85n0Mzf1c",
  authDomain: "smart-sight-627e3.firebaseapp.com",
  projectId: "smart-sight-627e3"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

// ================= REGISTER =================
window.register = async function () {
  const name = document.getElementById("name").value;
  const email = document.getElementById("email").value;
  const phone = document.getElementById("phone").value;
  const deviceId = document.getElementById("deviceId").value;
  const password = document.getElementById("password").value;
  const role = document.getElementById("role").value;

  if (!name || !email || !phone || !deviceId || !password) {
    alert("Please fill all fields!");
    return;
  }

  // caretaker fields if role = user
  let guardian = null;
  if(role === "user"){
    guardian = {
      name: document.getElementById("careName").value,
      email: document.getElementById("careEmail").value,
      phone: document.getElementById("careNumber").value,
      address: document.getElementById("careAddress").value,
      relation: document.getElementById("careRelation").value
    };
  }

  try {
    const userCred = await createUserWithEmailAndPassword(auth, email, password);

    await setDoc(doc(db, "users", userCred.user.uid), {
      name,
      email,
      phone,
      deviceId,
      role,
      guardian
    });

    await setDoc(doc(db, "devices", deviceId), { lat:0, lng:0 });

    alert("✅ Registered successfully!");
    window.location.href = "index.html";

  } catch (error) {
    aler// ================= REGISTER =================
window.register = function () {

  const name = document.getElementById("name").value;
  const email = document.getElementById("email").value;
  const phone = document.getElementById("phone").value;
  const deviceId = document.getElementById("deviceId").value;
  const password = document.getElementById("password").value;
  const role = document.getElementById("role").value;

  if (!name || !email || !phone || !deviceId || !password || !role) {
    alert("Please fill all fields!");
    return;
  }

  // 📦 load existing users
  let users = JSON.parse(localStorage.getItem("users")) || [];

  // ❌ check if email already exists
  let exists = users.find(u => u.email === email);
  if (exists) {
    alert("Email already registered!");
    return;
  }

  // 👤 caretaker (if user role)
  let guardian = null;
  if (role === "user") {
    guardian = {
      name: document.getElementById("careName").value,
      email: document.getElementById("careEmail").value,
      phone: document.getElementById("careNumber").value,
      address: document.getElementById("careAddress").value,
      relation: document.getElementById("careRelation").value
    };
  }

  // 🧠 create user object
  const newUser = {
    id: Date.now(), // fake UID
    name,
    email,
    phone,
    deviceId,
    password,
    role,
    guardian
  };

  // 💾 save user
  users.push(newUser);
  localStorage.setItem("users", JSON.stringify(users));

  // 📡 create fake device
  let devices = JSON.parse(localStorage.getItem("devices")) || {};
  devices[deviceId] = { lat: 0, lng: 0 };
  localStorage.setItem("devices", JSON.stringify(devices));

  alert("✅ Registered successfully!");
  window.location.href = "index.html";
};



// ================= LOGIN =================
window.login = function () {

  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;
  const selectedRole = document.getElementById("role").value;

  if (!email || !password || !selectedRole) {
    alert("Please enter all fields!");
    return;
  }

  let users = JSON.parse(localStorage.getItem("users")) || [];

  // 🔍 find user
  let user = users.find(u => u.email === email && u.password === password);

  if (!user) {
    alert("❌ Invalid email or password!");
    return;
  }

  if (user.role !== selectedRole) {
    alert("❌ Wrong role selected!");
    return;
  }

  // 💾 save session
  localStorage.setItem("currentUser", JSON.stringify(user));

  alert("✅ Login success!");

  // 🔀 redirect based on role
  if (user.role === "admin") {
    window.location.href = "adminDashboard.html";
  } else if (user.role === "manager") {
    window.location.href = "managerDashboard.html";
  } else {
    window.location.href = "userDashboard.html";
  }
};



// ================= LOGOUT =================
window.logout = function () {
  localStorage.removeItem("currentUser");
  window.location.href = "index.html";
};t("Error: " + error.message);
  }
};

// ================= LOGIN =================
window.login = async function () {
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;
  const selectedRole = document.getElementById("role").value;

  if (!email || !password) {
    alert("Please enter email & password!");
    return;
  }

  try {
    const userCred = await signInWithEmailAndPassword(auth, email, password);
    const snap = await getDoc(doc(db, "users", userCred.user.uid));

    if(!snap.exists()) { alert("User data not found!"); return; }

    const realRole = snap.data().role;
    if(realRole !== selectedRole){
      alert("❌ Wrong role selected!");
      await signOut(auth);
      return;
    }

    alert("✅ Login success!");
    if(realRole === "admin") window.location.href = "adminDashboard.html";
    else if(realRole === "manager") window.location.href = "managerDashboard.html";
    else window.location.href = "userDashboard.html";

  } catch (error) {
    alert("Login failed: " + error.message);
  }
};
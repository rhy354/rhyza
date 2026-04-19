
// ================= LOGIN (LOCAL STORAGE ONLY) =================
window.login = function () {

  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;
  
  const users = JSON.parse(localStorage.getItem("users")) || [];

  const user = users.find(u =>
    u.email === email &&
    u.password === password &&
    u.role === role
  );

  if (!user) {
    alert("Invalid username or password");
    return;
  }

  sessionStorage.setItem("currentUser", JSON.stringify(user));

  alert("Login successful!");

  if (role === "admin") {
    window.location.href = "admin.html";
  } else if (role === "manager") {
    window.location.href = "managerDashboard.html";
  } else {
    window.location.href = "userDashboard.html";
  }
};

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

  let caretaker = null;
  if (role === "user") {
    caretaker = {
      name: document.getElementById("careName")?.value,
      email: document.getElementById("careEmail")?.value,
      phone: document.getElementById("careNumber")?.value,
      address: document.getElementById("careAddress")?.value,
      relation: document.getElementById("careRelation")?.value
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
      caretaker
    });

    await setDoc(doc(db, "devices", deviceId), { lat: 0, lng: 0 });

    alert("Registered successfully!");
    window.location.href = "login.html";

  } catch (err) {
    alert("Error: " + err.message);
  }
};

// ================= LOGIN FIXED =================
window.login = async function () {
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;
  const selectedRole = document.getElementById("role").value;

  if (!email || !password) {
    alert("Please enter email & password!");
    return;
  }

  // 🔥 ================= ADMIN BYPASS FIX =================
  if (email === "admin@gmail.com" && password === "admin123") {
    const adminUser = {
      uid: "ADMIN001",
      email: email,
      role: "admin"
    };

    sessionStorage.setItem("currentUser", JSON.stringify(adminUser));

    alert("Admin login success!");
    window.location.href = "admin.html"; // IMPORTANT: match file name
    return;
  }

  try {
    const userCred = await signInWithEmailAndPassword(auth, email, password);
    const snap = await getDoc(doc(db, "users", userCred.user.uid));

    if (!snap.exists()) {
      alert("User data not found!");
      return;
    }

    const data = snap.data();

    if (data.role !== selectedRole) {
      alert("Wrong role selected!");
      await signOut(auth);
      return;
    }

    const sessionUser = {
      uid: userCred.user.uid,
      ...data
    };

    sessionStorage.setItem("currentUser", JSON.stringify(sessionUser));

    alert("Login success!");

    if (data.role === "admin") {
      window.location.href = "admin.html";
    } else if (data.role === "manager") {
      window.location.href = "managerDashboard.html";
    } else {
      window.location.href = "userDashboard.html";
    }

  } catch (err) {
    alert("Login failed: " + err.message);
  }
};
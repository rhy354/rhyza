function login() {
  const email = document.getElementById('email').value;
  const password = document.getElementById('password').value;

  const users = JSON.parse(localStorage.getItem('users')) || [];

  const user = users.find(u =>
    u.email === email ||
    u.manager?.email === email ||
    u.guardian?.email === email
  );

  if (!user) {
    alert("Invalid email or password");
    return;
  }

  const isPasswordCorrect =
    user.password === password ||
    user.manager?.password === password ||
    user.guardian?.password === password;

  if (!isPasswordCorrect) {
    alert("Wrong password");
    return;
  }

  // FORCE ADMIN IF EMAIL MATCHES
  if (email === "admin@gmail.com") {
    user.role = "admin";
  }

  sessionStorage.setItem("currentUser", JSON.stringify(user));

  if (user.role === "admin") {
    window.location.href = "admin.html";
  } else if (user.role === "manager") {
    window.location.href = "manager.html";
  } else {
    window.location.href = "user.html";
  }
}

let users = JSON.parse(localStorage.getItem("users")) || [];

const adminExists = users.some(u => u.role === "admin");

if (!adminExists) {
  users.push({
  id: Date.now(),
  email: "admin@gmail.com",
  password: "admin123",
  role: "admin"
});

 localStorage.setItem("users", JSON.stringify(users));
}


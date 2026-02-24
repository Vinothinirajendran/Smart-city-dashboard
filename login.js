const users = [
  { username: "admin", password: "1234", role: "admin" },
  { username: "vino", password: "1234", role: "user" }
];

function login() {
  const username = document.getElementById("username").value.trim();
  const password = document.getElementById("password").value.trim();
  const error = document.getElementById("error");

  const validUser = users.find(
    user => user.username === username && user.password === password
  );

  if (validUser) {
    localStorage.setItem("loggedIn", "true");
    localStorage.setItem("user", username);
    localStorage.setItem("role", validUser.role);
    window.location.href = "index.html";
  } else {
    error.innerText = "Invalid Username or Password!";
  }
}

// Public guest access
function skipLogin() {
  localStorage.setItem("loggedIn", "true");
  localStorage.setItem("user", "Guest");
  localStorage.setItem("role", "guest");  // role = guest
  window.location.href = "index.html";
}

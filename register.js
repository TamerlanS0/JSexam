const registerForm = document.getElementById("registerForm");
if (registerForm) {
  registerForm.addEventListener("submit", function(e) {
    e.preventDefault();

    const user = {
      firstName: document.getElementById("firstName").value.trim(),
      lastName: document.getElementById("lastName").value.trim(),
      email: document.getElementById("email").value.trim(),
      password: document.getElementById("password").value
    };


    localStorage.setItem("user", JSON.stringify(user));
    window.location.href = "login.html";
  });
}

const loginForm = document.getElementById("loginForm");
if (loginForm) {
  loginForm.addEventListener("submit", function(e) {
    e.preventDefault();

    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value;

    const savedUser = localStorage.getItem("user");
    
    const user = JSON.parse(savedUser);

    if (user.email === email && user.password === password) {
      localStorage.setItem("loggedIn", "true");
      window.location.href = "homepage.html";
    }
  });
}

if (window.location.pathname.includes("homepage.html")) {
  if (localStorage.getItem("loggedIn") !== "true") {
    window.location.href = "login.html";
  } else {
    const user = JSON.parse(localStorage.getItem("user"));
    if (user && document.getElementById("userName")) {
      document.getElementById("userName").textContent = `${user.firstName} ${user.lastName}`;
    }
  }
}

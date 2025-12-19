function togglePassword() {
  const pwd = document.getElementById("password");
  pwd.type = pwd.type === "password" ? "text" : "password";
}

function registerUser(e) {
  e.preventDefault();

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value;
  const role = document.getElementById("role").value;
  const error = document.getElementById("error");

  if (!name || !email || !password || !role) {
    error.innerText = "All fields are required!";
    return;
  }

  if (password.length < 6) {
    error.innerText = "Password must be at least 6 characters";
    return;
  }

  error.innerText = "";

  // DEMO SUCCESS
  alert("Account created successfully!");

  // Real project me yahan backend API call hoti hai
  // fetch('/register', { method:'POST', body: JSON.stringify(...) })

  window.location.href = "login.html";
}

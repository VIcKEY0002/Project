function loginUser(event) {
  event.preventDefault();

  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;
  const role = document.getElementById("role").value;
  const error = document.getElementById("error");

  if (!email || !password || !role) {
    error.innerText = "All fields are required";
    return;
  }

  error.innerText = "";

  // Demo redirect logic
  if (role === "admin") {
    window.location.href = "admin-dashboard.html";
  } else if (role === "vendor") {
    window.location.href = "vendor-dashboard.html";
  } else {
    window.location.href = "index.html";
  }
}

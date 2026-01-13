const form = document.getElementById("loginForm");
const message = document.getElementById("message");

form.addEventListener("submit", function(e) {
  e.preventDefault();

  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;

  // Sample credentials
  const sampleEmail = "test@example.com";
  const samplePassword = "123456";

  if (email === sampleEmail && password === samplePassword) {
    message.textContent = "Login successful!";
    message.className = "message success";
  } else {
    message.textContent = "Invalid email or password.";
    message.className = "message error";
  }
});

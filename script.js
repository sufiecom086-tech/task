// signup.js
function signup(event) {
  event.preventDefault();
  const name = document.getElementById("name").value;
  const email = document.getElementById("email").value;
  const phone = document.getElementById("phone").value;

  // You can add code here to save user data to a database or file
  alert("Thank you for signing up, " + name + "! You'll receive a confirmation email.");
  window.location.href = "index.html";
}

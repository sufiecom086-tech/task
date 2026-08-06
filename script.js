function signup(event) {
  event.preventDefault();
  const name = document.getElementById("name").value;
  const email = document.getElementById("email").value;
  const phone = document.getElementById("phone").value;

  alert("Thank you for signing up, " + name + "! You'll receive a confirmation email.");
  window.location.href = "dashboard.html";
}

function withdraw() {
  alert("Withdrawal initiated! $100 will be sent to your TRC20 wallet: TRCGboq8Uxd9tJmMHT7vG7bym99raqnJaU");
}

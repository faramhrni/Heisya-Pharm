window.addEventListener("DOMContentLoaded", () => {
  const navbar = document.getElementById("navbar");

  fetch("partials/navbar.html")
    .then(response => response.text())
    .then(data => {
      navbar.innerHTML = data;
    })
    .catch(err => console.log("Gagal load navbar:", err));
});

function loginValidation(e) {
  e.preventDefault();

  let u = username.value.trim();
  let p = password.value.trim();

  if (u === "" || p === "") {
    alert("Fill all fields!");
    return false;
  }

  alert("Login success!");
  window.location.href = "home.html";
}

document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll(".nav-link").forEach(link => {
    if (link.href === window.location.href) {
      link.classList.add("active");
    }
  });

  let tooltipList = [].slice.call(document.querySelectorAll('[data-bs-toggle="tooltip"]'));
  tooltipList.map(el => new bootstrap.Tooltip(el));
});

function updateRangeValue(val) {
  document.getElementById("rangeValue").innerText = val;
}

function validateBooking(e) {
  e.preventDefault();

  let name = document.getElementById("name").value;
  let email = document.getElementById("email").value;
  let gender = document.querySelector('input[name="gender"]:checked');

  if (!name || !email || !gender) {
    alert("Complete all fields!");
    return false;
  }

  if (!email.includes("@")) {
    alert("Invalid email!");
    return false;
  }

  alert("Booking Successful!");
}
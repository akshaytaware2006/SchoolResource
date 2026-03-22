function login() {
  const user = document.getElementById("username").value;
  const pass = document.getElementById("password").value;

  if (user === "admin" && pass === "1234") {
    localStorage.setItem("loggedIn", "true");
    window.location.href = "index.html";
  } else {
    document.getElementById("error").innerText = "Invalid Credentials!";
  }
}

function checkLogin() {
  if (localStorage.getItem("loggedIn") !== "true") {
    window.location.href = "login.html";
  }
}

function logout() {
  localStorage.removeItem("loggedIn");
  window.location.href = "login.html";
}

function openSubject(subject) {
  localStorage.setItem("subject", subject);
  window.location.href = "subject.html";
}

// Search
const searchBar = document.getElementById("searchBar");
const cards = document.querySelectorAll(".card");

if (searchBar) {
  searchBar.addEventListener("keyup", () => {
    const value = searchBar.value.toLowerCase();
    cards.forEach(card => {
      card.style.display = card.innerText.toLowerCase().includes(value) ? "block" : "none";
    });
  });
}

// Dark Mode
function toggleDark() {
  document.body.classList.toggle("dark");
}
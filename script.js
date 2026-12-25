
const navLinks = document.querySelectorAll("nav a");
const pages = document.querySelectorAll(".page");
const pageTitle = document.getElementById("page-title");

navLinks.forEach(link => {
  link.addEventListener("click", event => {
    event.preventDefault();

    const pageName = link.dataset.page;

    navLinks.forEach(item => item.classList.remove("active"));
    link.classList.add("active");

    pages.forEach(page => {
      page.classList.remove("active-page");
    });

    const selectedPage = document.getElementById(pageName);

    if (selectedPage) {
      selectedPage.classList.add("active-page");
      pageTitle.textContent = link.textContent.trim().replace(/^[^\w]+/, "");
    }
  });
});

// Console is intentionally disabled until the secure backend is connected.
const consoleForm = document.getElementById("console-form");
const consoleInput = document.getElementById("console-input");
const consoleOutput = document.getElementById("console-output");

consoleForm.addEventListener("submit", event => {
  event.preventDefault();

  const command = consoleInput.value.trim();

  if (!command) return;

  const message = document.createElement("p");
  message.textContent = "> " + command + " — Backend not connected. Command not sent.";
  consoleOutput.appendChild(message);

  consoleInput.value = "";
  consoleOutput.scrollTop = consoleOutput.scrollHeight;
});

// Backend connection will be configured in a later step.
const API_URL = "";

console.log("Eycore Server Panel loaded.");
console.log("Backend connection:", API_URL ? "Configured" : "Not configured");

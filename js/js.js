let themeButton = document.querySelector("#darkmode");
let body = document.querySelector("body")
themeButton.addEventListener("click", toggleTheme);

function toggleTheme() {
    let currentTheme = body.getAttribute("data-theme");
    if (currentTheme === "dark") {
        body.removeAttribute("data-theme");
    } else {
        body.setAttribute("data-theme", "dark");}
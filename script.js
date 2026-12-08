const bouton = document.querySelector("#theme");
const themeEnregistre = localStorage.getItem("theme");

if (themeEnregistre === "dark") {
    document.body.classList.add("dark");
}

bouton.addEventListener("click", () => {
    document.body.classList.toggle("dark");
    const theme = document.body.classList.contains("dark") ? "dark" : "light";
    localStorage.setItem("theme", theme);
});



const burger = document.querySelector("#burger");
const menu = document.querySelector("#menu");
burger.addEventListener("Click", () => menu.classList.toggle("ouverte"));

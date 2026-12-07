const header = document.querySelector(".header");
const menu = header.querySelector(".menu");
const navigation = header.querySelector("nav");

function closeMenu() {
  menu.setAttribute("aria-expanded", "false");
}

menu.hidden = false;
header.classList.add("enhanced");

menu.addEventListener("click", () => {
  menu.setAttribute("aria-expanded", String(menu.getAttribute("aria-expanded") !== "true"));
});

navigation.addEventListener("click", (event) => {
  if (event.target.closest("a")) closeMenu();
});

header.addEventListener("focusout", (event) => {
  if (!header.contains(event.relatedTarget)) closeMenu();
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && menu.getAttribute("aria-expanded") === "true") {
    closeMenu();
    menu.focus();
  }
});

window.matchMedia("(max-width: 850px)").addEventListener("change", closeMenu);
document.querySelector("#year").textContent = new Date().getFullYear();

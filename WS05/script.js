// Task 4: open and close the menu on small screens
const menuButton = document.querySelector(".menu-toggle");
const navList = document.querySelector(".nav-list");

menuButton.addEventListener("click", () => {
  const isOpen = navList.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(isOpen));
});

// Close the menu again after a link has been chosen
navList.addEventListener("click", (event) => {
  if (event.target.closest("a")) {
    navList.classList.remove("open");
    menuButton.setAttribute("aria-expanded", "false");
  }
});

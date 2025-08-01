const toggle = document.getElementById("solucionesToggle");
const dropdown = document.getElementById("solucionesDropdown");
const arrow = toggle.querySelector(".arrow");

toggle.addEventListener("click", (e) => {
  e.preventDefault();
  dropdown.classList.toggle("active");
  arrow.classList.toggle("open");
});

// Cierra el menú si haces clic fuera de él
document.addEventListener("click", (e) => {
  if (!toggle.contains(e.target) && !dropdown.contains(e.target)) {
    dropdown.classList.remove("active");
    arrow.classList.remove("open");
  }
});

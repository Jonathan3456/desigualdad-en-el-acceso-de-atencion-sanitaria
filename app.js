// CAMBIAR SECCIONES
function showSection(id) {
  document.querySelectorAll(".section").forEach(sec => {
    sec.classList.remove("active");
  });
  document.getElementById(id).classList.add("active");
}

// CARRUSEL
let index = 0;
const slides = document.getElementById("slides");

function updateSlide() {
  slides.style.transform = `translateX(-${index * 100}%)`;
}

function nextSlide() {
  index = (index + 1) % 3;
  updateSlide();
}

function prevSlide() {
  index = (index - 1 + 3) % 3;
  updateSlide();
}

// AUTO PLAY
setInterval(nextSlide, 4000);
// GRÁFICA
function loadChart() {
  new Chart(document.getElementById("chart"), {
    type: "bar",
    data: {
      labels: ["África", "Asia", "América", "Europa"],
      datasets: [{
        label: "% acceso a salud",
        data: [40, 55, 70, 85]
      }]
    }
  });
}

// cargar gráfica cuando entras a ODS
function showSection(id) {
  document.querySelectorAll(".section").forEach(sec => {
    sec.classList.remove("active");
  });

  document.getElementById(id).classList.add("active");

  if (id === "carrusel") {
    loadChart();
  }
}
const carousel = document.getElementById("carousel");
const items = document.querySelectorAll(".carousel-item");

const prevBtn = document.getElementById("prev-btn");
const nextBtn = document.getElementById("next-btn");

let index = 0;
const total = items.length;

function updateCarousel() {
  const width = items[0].clientWidth;
  carousel.style.transform = `translateX(-${index * width}px)`;
}

nextBtn.addEventListener("click", () => {
  if (index < total - 1) {
    index++;
    updateCarousel();
  }
});

prevBtn.addEventListener("click", () => {
  if (index > 0) {
    index--;
    updateCarousel();
  }
});
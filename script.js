
const slides = [
  "slides/slide1.html",
  "slides/slide2.html",
  "slides/slide3.html",
  "slides/slide4.html",
  "slides/slide5.html",
"slides/slide6.html",
"slides/slide7.html",
"slides/slide8.html",
"slides/slide9.html",
"slides/slide10.html",
"slides/slide11.html",
"slides/slide12.html",
"slides/slide13.html",
"slides/slide14.html"
];

let currentSlide = 0;

async function showSlide() {
  const response = await fetch(slides[currentSlide]);
  const html = await response.text();

  document.getElementById("slide-container").innerHTML = html;
}

function nextSlide() {
  if (currentSlide < slides.length - 1) {
    currentSlide++;
    showSlide();
  }
}

function prevSlide() {
  if (currentSlide > 0) {
    currentSlide--;
    showSlide();
  }
}

document.addEventListener("keydown", event => {
  if (event.key === "ArrowRight" || event.key === " ") nextSlide();
  if (event.key === "ArrowLeft") prevSlide();
});

showSlide();

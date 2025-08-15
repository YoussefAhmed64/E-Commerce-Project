
const heroImage = document.querySelector('.gallery-hero img');
const thumbs = document.querySelectorAll('.gallery-thumbs img');
const counter = document.querySelector('.gallery-counter');


let currentIndex = 0;


function updateCounter() {
  counter.textContent = `${currentIndex + 1} / ${thumbs.length}`;
}


thumbs.forEach((thumb, index) => {
  thumb.addEventListener('click', () => {
    heroImage.src = thumb.src;
    currentIndex = index;
    updateCounter();
  });
});


const yearSpan = document.getElementById('year');
if (yearSpan) {
  yearSpan.textContent = new Date().getFullYear();
}


updateCounter();

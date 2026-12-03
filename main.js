
// IMAGE SLIDER

const track = document.querySelector('.slider-track');
const slides = document.querySelectorAll('.slide');

const nextBtn = document.querySelector('.next-btn');
const prevBtn = document.querySelector('.prev-btn');

let currentIndex = 1;

function updateSlider() {

  slides.forEach((slide, index) => {

    slide.classList.remove('active', 'prev', 'next');

    if (index === currentIndex) {
      slide.classList.add('active');
    }

    if (index === currentIndex - 1) {
      slide.classList.add('prev');
    }

    if (index === currentIndex + 1) {
      slide.classList.add('next');
    }

  });

  const slideWidth = slides[0].offsetWidth + 25;

  const offset = (track.parentElement.offsetWidth / 2)
    - (slides[0].offsetWidth / 2)
    - (currentIndex * slideWidth);

  track.style.transform = `translateX(${offset}px)`;

}

nextBtn.addEventListener('click', () => {

  currentIndex++;

  if (currentIndex >= slides.length) {
    currentIndex = 0;
  }

  updateSlider();

});

prevBtn.addEventListener('click', () => {

  currentIndex--;

  if (currentIndex < 0) {
    currentIndex = slides.length - 1;
  }

  updateSlider();

});

window.addEventListener('resize', updateSlider);

updateSlider();


// LIGHTBOX

const lightbox = document.querySelector('.lightbox');
const lightboxImage = document.querySelector('.lightbox-image');
const closeLightbox = document.querySelector('.close-lightbox');

const galleryImages = document.querySelectorAll('.slide img');

galleryImages.forEach(image => {

  image.addEventListener('click', () => {

    if (!image.closest('.slide').classList.contains('active')) {
      return;
    }

    lightboxImage.src = image.src;
    lightbox.classList.add('active');

  });

});

closeLightbox.addEventListener('click', () => {
  lightbox.classList.remove('active');
});

lightbox.addEventListener('click', (event) => {

  if (event.target === lightbox) {
    lightbox.classList.remove('active');
  }

});

document.addEventListener('keydown', (event) => {

  if (event.key === 'Escape') {
    lightbox.classList.remove('active');
  }

});


// HAMBURGER MENU

const hamburger = document.querySelector('.hamburger');
const mobileMenu = document.querySelector('.mobile-menu');

hamburger.addEventListener('click', () => {

  const isOpen = mobileMenu.classList.toggle('active');

  hamburger.setAttribute('aria-expanded', isOpen);

});

// CLOSE MENU WHEN A LINK IS CLICKED

const mobileLinks = document.querySelectorAll('.mobile-menu a');

mobileLinks.forEach(link => {

  link.addEventListener('click', () => {

    mobileMenu.classList.remove('active');
    hamburger.setAttribute('aria-expanded', 'false');

  });

});

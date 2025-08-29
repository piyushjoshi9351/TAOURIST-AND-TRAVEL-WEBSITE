// document.querySelectorAll('a[href^="#"]').forEach(anchor => {
//     anchor.addEventListener('click', function(e) {
//         e.preventDefault();
//         const targetId = this.getAttribute('href').substring(1);
//         document.getElementById(targetId).scrollIntoView({
//             behavior: 'smooth',
//             block: 'start'
//         });
//     });
// });
// let currentIndex = 0;
// const slides = document.querySelectorAll('.carousel-slide');
// const totalSlides = slides.length;
// const showSlide = (index) => {
//     slides.forEach((slide, i) => {
//         slide.style.transform = `translateX(${(i - index) * 100}%)`;
//     });
// };
// setInterval(() => {
//     currentIndex = (currentIndex + 1) % totalSlides;
//     showSlide(currentIndex);
// }, 5000);
// document.querySelector('#nextBtn').addEventListener('click', () => {
//     currentIndex = (currentIndex + 1) % totalSlides;
//     showSlide(currentIndex);
// });
// document.querySelector('#prevBtn').addEventListener('click', () => {
//     currentIndex = (currentIndex - 1 + totalSlides) % totalSlides;
//     showSlide(currentIndex);
// });


// function moveSlide(step) {
//     currentSlide += step;
//     if (currentSlide < 0) {
//         currentSlide = totalSlides - 1;
//     } else if (currentSlide >= totalSlides) {
//         currentSlide = 0;
//     }
//     updateCarousel();
// }

// function updateCarousel() {
//     const carousel = document.querySelector('.carousel');
//     carousel.style.transform = `translateX(-${currentSlide * 100}%)`;
// }

// Optional: Auto-slide feature
setInterval(() => {
    moveSlide(1);
}, 5000);  // Change slides every 5 seconds
let currentSlide = 0; // Track the current slide index

const slides = document.querySelectorAll('.carousel-slide'); // Select all slides
const totalSlides = slides.length;

// Function to move the slides
function moveSlide(direction) {
    currentSlide += direction;
    
    // Loop around if we go past the first or last slide
    if (currentSlide < 0) {
        currentSlide = totalSlides - 1;
    } else if (currentSlide >= totalSlides) {
        currentSlide = 0;
    }

    // Apply the translation to move the carousel
    document.querySelector('.carousel').style.transform = `translateX(-${currentSlide * 100}%)`;
}

// Optional: Automatically move to the next slide every 5 seconds
setInterval(() => {
    moveSlide(1); // Move to the next slide every 5 seconds
}, 5000);


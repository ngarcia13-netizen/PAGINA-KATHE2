// =========================
// script.js
// =========================


// ===== MENU RESPONSIVE =====

const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

menuToggle.addEventListener("click", () => {
    navLinks.classList.toggle("active");
});




// ===== CARRUSEL =====

const slides = document.querySelectorAll(".slide");

const next = document.querySelector(".next");
const prev = document.querySelector(".prev");

let index = 0;


// MOSTRAR SLIDE

function showSlide(i){

    slides.forEach(slide => {
        slide.classList.remove("active");
    });

    slides[i].classList.add("active");

}


// BOTON SIGUIENTE

next.addEventListener("click", () => {

    index++;

    if(index >= slides.length){
        index = 0;
    }

    showSlide(index);

});


// BOTON ANTERIOR

prev.addEventListener("click", () => {

    index--;

    if(index < 0){
        index = slides.length - 1;
    }

    showSlide(index);

});


// AUTOMATICO

setInterval(() => {

    index++;

    if(index >= slides.length){
        index = 0;
    }

    showSlide(index);

}, 5000);
/* ==========================
   SCROLL REVEAL ANIMATION
========================== */

function revealSections() {

const reveals = document.querySelectorAll(".reveal");

reveals.forEach((element) => {

const windowHeight = window.innerHeight;

const elementTop =
element.getBoundingClientRect().top;

const revealPoint = 100;

if (elementTop < windowHeight - revealPoint) {

element.classList.add("active");

}

});

}

window.addEventListener("scroll", revealSections);

revealSections();

/* ==========================
   NAVBAR EFFECT ON SCROLL
========================== */

const navbar =
document.querySelector(".navbar");

window.addEventListener("scroll", () => {

if (window.scrollY > 50) {

navbar.style.background =
"rgba(255,255,255,0.95)";

navbar.style.boxShadow =
"0 10px 25px rgba(0,0,0,0.1)";

} else {

navbar.style.background =
"rgba(255,255,255,0.15)";

navbar.style.boxShadow =
"none";

}

});

/* ==========================
   SMOOTH NAVIGATION
========================== */

document
.querySelectorAll('a[href^="#"]')
.forEach(anchor => {

anchor.addEventListener("click", function(e) {

e.preventDefault();

const target =
document.querySelector(
this.getAttribute("href")
);

target.scrollIntoView({
behavior: "smooth"
});

});

});

/* ==========================
   ANIMATED COUNTERS
========================== */

const counters =
document.querySelectorAll(".stat-card h3");

const speed = 150;

function runCounter() {

counters.forEach(counter => {

const target =
counter.innerText.replace(/\D/g,'');

const updateCount = () => {

const count =
+counter.innerText.replace(/\D/g,'');

const increment =
target / speed;

if(count < target){

counter.innerText =
Math.ceil(count + increment) + "+";

setTimeout(updateCount,20);

}
else{

counter.innerText =
target + "+";

}

};

updateCount();

});

}

const statsSection =
document.querySelector(".stats");

let started = false;

window.addEventListener("scroll", () => {

if (
window.scrollY >
statsSection.offsetTop - 500
&& !started
) {

runCounter();
started = true;

}

});

/* ==========================
   ACTIVE NAV LINK
========================== */

const sections =
document.querySelectorAll("section");

const navLinks =
document.querySelectorAll(".nav-links a");

window.addEventListener("scroll", () => {

let current = "";

sections.forEach(section => {

const sectionTop =
section.offsetTop;

const sectionHeight =
section.clientHeight;

if (
pageYOffset >=
sectionTop - 200
) {

current =
section.getAttribute("id");

}

});

navLinks.forEach(link => {

link.classList.remove("active");

if (
link.getAttribute("href")
=== "#" + current
) {

link.classList.add("active");

}

});

});

/* ==========================
   PROJECT CARD HOVER EFFECT
========================== */

const projectCards =
document.querySelectorAll(".project-card");

projectCards.forEach(card => {

card.addEventListener("mouseenter", () => {

card.style.transform =
"translateY(-12px)";

});

card.addEventListener("mouseleave", () => {

card.style.transform =
"translateY(0px)";

});

});

/* ==========================
   GALLERY IMAGE ANIMATION
========================== */

const galleryImages =
document.querySelectorAll(".gallery img");

galleryImages.forEach(image => {

image.addEventListener("mouseover", () => {

image.style.transform =
"scale(1.05)";

});

image.addEventListener("mouseout", () => {

image.style.transform =
"scale(1)";

});

});

/* ==========================
   CTA BUTTON EFFECT
========================== */

const buttons =
document.querySelectorAll(".btn");

buttons.forEach(btn => {

btn.addEventListener("mouseenter", () => {

btn.style.transform =
"translateY(-4px)";

});

btn.addEventListener("mouseleave", () => {

btn.style.transform =
"translateY(0px)";

});

});

/* ==========================
   CONSOLE MESSAGE
========================== */

console.log(
"Welcome to InAmigos Foundation Website ❤️"
);
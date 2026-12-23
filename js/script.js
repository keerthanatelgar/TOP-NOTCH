/* ===================================
   TOP NOTCH - INTERACTIVE ANIMATIONS
=================================== */


/* PAGE LOADER */

window.addEventListener("load", function() {

    const loader = document.getElementById("loader");

    setTimeout(function() {

        loader.classList.add("hide");

    }, 1900);

});



/* NAVBAR SCROLL EFFECT */

const navbar = document.getElementById("navbar");


window.addEventListener("scroll", function() {

    if (window.scrollY > 50) {

        navbar.classList.add("scrolled");

    } else {

        navbar.classList.remove("scrolled");

    }

});



/* MOBILE MENU */

function toggleMenu() {

    const menu = document.getElementById("navMenu");

    menu.classList.toggle("active");

}



/* CLOSE MOBILE MENU */

document.querySelectorAll("#navMenu a").forEach(function(link) {

    link.addEventListener("click", function() {

        document.getElementById("navMenu")
        .classList.remove("active");

    });

});



/* SCROLL REVEAL ANIMATION */

const observer = new IntersectionObserver(function(entries) {

    entries.forEach(function(entry) {

        if (entry.isIntersecting) {

            entry.target.classList.add("show");

            observer.unobserve(entry.target);

        }

    });

}, {

    threshold: 0.12

});


document.querySelectorAll(".reveal").forEach(function(element) {

    observer.observe(element);

});



/* STAGGERED CARD ANIMATION */

document.querySelectorAll(
    ".collection-card, .trend-card, .store-card"
).forEach(function(card, index) {

    card.style.transitionDelay = (index % 3) * 100 + "ms";

});



/* CUSTOM CURSOR */

const cursor = document.querySelector(".cursor");

const cursorOutline = document.querySelector(".cursor-outline");


if (window.matchMedia("(pointer: fine)").matches) {

    let mouseX = 0;

    let mouseY = 0;

    let outlineX = 0;

    let outlineY = 0;


    document.addEventListener("mousemove", function(e) {

        mouseX = e.clientX;

        mouseY = e.clientY;

        cursor.style.left = mouseX + "px";

        cursor.style.top = mouseY + "px";

    });


    function animateCursor() {

        outlineX += (mouseX - outlineX) * 0.15;

        outlineY += (mouseY - outlineY) * 0.15;


        cursorOutline.style.left = outlineX + "px";

        cursorOutline.style.top = outlineY + "px";


        requestAnimationFrame(animateCursor);

    }


    animateCursor();


    document.querySelectorAll("a, button").forEach(function(element) {

        element.addEventListener("mouseenter", function() {

            cursorOutline.style.width = "55px";

            cursorOutline.style.height = "55px";

        });


        element.addEventListener("mouseleave", function() {

            cursorOutline.style.width = "35px";

            cursorOutline.style.height = "35px";

        });

    });

}



/* HERO IMAGE PARALLAX */

const heroImage = document.querySelector(".hero-image-main");


window.addEventListener("scroll", function() {

    if (!heroImage || window.innerWidth < 700) return;


    const scrollPosition = window.scrollY;

    if (scrollPosition < 650) {

        heroImage.style.transform =
            `translateY(${scrollPosition * 0.07}px)`;

    }

});



/* SMOOTH BUTTON INTERACTION */

document.querySelectorAll(".primary-btn, .contact-btn")
.forEach(function(button) {

    button.addEventListener("mouseenter", function() {

        button.style.transition = "0.4s";

    });

});



/* PAGE READY */

console.log("TOP NOTCH Fashion Website Loaded Successfully!");

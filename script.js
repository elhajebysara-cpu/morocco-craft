/* script.js */

/* MENU */

const menuBtn = document.getElementById("menu-btn");

const navLinks = document.querySelector(".nav-links");

menuBtn.addEventListener("click", () => {

  navLinks.classList.toggle("active");

});

/* NAVBAR */

window.addEventListener("scroll", () => {

  const navbar = document.querySelector(".navbar");

  navbar.classList.toggle("scrolled", window.scrollY > 50);

});

/* REVEAL */

const reveals = document.querySelectorAll(".reveal");

function revealSections(){

  reveals.forEach((section) => {

    const sectionTop = section.getBoundingClientRect().top;

    const windowHeight = window.innerHeight;

    if(sectionTop < windowHeight - 100){

      section.classList.add("active");

    }

  });

}

window.addEventListener("scroll", revealSections);

revealSections();

/* PARALLAX HERO */

window.addEventListener("scroll", () => {

  const hero = document.querySelector(".hero");

  hero.style.backgroundPositionY = window.scrollY * 0.5 + "px";

});

/* CARD EFFECT */

const cards = document.querySelectorAll(".card");

cards.forEach((card) => {

  card.addEventListener("mousemove", (e) => {

    const x = e.offsetX;
    const y = e.offsetY;

    card.style.transform = `
      rotateX(${-(y / 25)}deg)
      rotateY(${x / 25}deg)
      translateY(-10px)
    `;

  });

  card.addEventListener("mouseleave", () => {

    card.style.transform = "rotateX(0) rotateY(0)";

  });

});

/* POPUP */

const popup = document.getElementById("popup");

const buyBtns = document.querySelectorAll(".buy-btn");

const closeBtn = document.getElementById("close-btn");

buyBtns.forEach((btn) => {

  btn.addEventListener("click", () => {

    popup.classList.add("active");

  });

});

closeBtn.addEventListener("click", () => {

  popup.classList.remove("active");

});

window.addEventListener("click", (e) => {

  if(e.target === popup){

    popup.classList.remove("active");

  }

});

/* FORM + WHATSAPP */

const orderForm = document.getElementById("order-form");

orderForm.addEventListener("submit", (e) => {

  e.preventDefault();

  const inputs = orderForm.querySelectorAll("input");

  const name = inputs[0].value;

  const email = inputs[1].value;

  const product = inputs[2].value;

  const message = orderForm.querySelector("textarea").value;

  const whatsappMessage =
`Nouvelle Commande

Nom: ${name}

Email: ${email}

Produit: ${product}

Message: ${message}`;

  const whatsappURL =
`https://wa.me/212780078646?text=${encodeURIComponent(whatsappMessage)}`;

  window.open(whatsappURL, "_blank");

  orderForm.reset();

  popup.classList.remove("active");

});

/* WHATSAPP BUTTON */

const orderBtn = document.querySelector(".order-btn");

orderBtn.addEventListener("click", () => {

  alert("Redirection vers WhatsApp...");

});
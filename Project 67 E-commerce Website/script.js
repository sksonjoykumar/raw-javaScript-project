//  Initialize Swiper

var swiper = new Swiper(".mySwiper", {
  pagination: {
    el: ".swiper-pagination",
  },
});

// Navbar act class apply
// const navBtn = document.querySelectorAll(".nav-link");

// navBtn.forEach(function (btn) {
//   if (btn) {
//     btn.addEventListener("click", function () {
//       btn.classList.add("act");
//     });
//   }
// });

// Responsive Navbar JS
const barBtn = document.getElementById("bar-icon");
const closeBtn = document.getElementById("close-icon");
const navbar = document.querySelector(".navbar-wrapper ");

if (barBtn) {
  barBtn.addEventListener("click", function () {
    navbar.classList.add("act-class");
    // barBtn.style.display = "none";
    // closeBtn.style.display = "block";
  });
}

if (closeBtn) {
  closeBtn.addEventListener("click", function () {
    navbar.classList.remove("act-class");
    // barBtn.style.display = "block";
  });
}

// ======= Scroll Reveal JS Link =========
const sr = ScrollReveal({
  distance: "600px",
  duration: 3000,
  delay: 800,
  reset: true,
});

sr.reveal(".heading-text", { delay: 200, origin: "top" });
sr.reveal(".pikup-return-wrapper .pikup-wrapper", {
  delay: 800,
  origin: "left",
});
sr.reveal(".main-ride-wrapper .title", {
  delay: 200,
  origin: "top",
});
sr.reveal(".main-ride-wrapper .main-data-wrapper", {
  delay: 700,
  origin: "left",
});

sr.reveal(".about-section-wrapper .heading", {
  delay: 300,
  origin: "top",
});
sr.reveal(".about-section-wrapper .content-wrapper", {
  delay: 600,
  origin: "left",
});
sr.reveal(".review-section-wrapper .heading", {
  delay: 200,
  origin: "top",
});
sr.reveal(".review-section-wrapper .review-wrapper", {
  delay: 500,
  origin: "left",
});

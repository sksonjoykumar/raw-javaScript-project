//  Initialize Swiper

var swiper = new Swiper(".mySwiper", {
  pagination: {
    el: ".swiper-pagination",
    dynamicBullets: true,
  },
});

// Responsive Design
const barBtn = document.querySelector(".bar-btn");
const closeBtn = document.querySelector(".closeBtn");
const wrapper = document.querySelector(".my-main-wrapper ");

if (barBtn) {
  barBtn.addEventListener("click", function () {
    wrapper.classList.add("act");
    barBtn.style.display = "none";
    closeBtn.style.display = "block";
  });
}

if (closeBtn) {
  closeBtn.addEventListener("click", function () {
    wrapper.classList.remove("act");
    closeBtn.style.display = "none";
    barBtn.style.display = "block";
  });
}

// ========= All Departments Icon Btn  ==========

const barBtn2 = document.getElementById("bar-btn-2");
const closeBtn2 = document.getElementById("closeBtn-2");
const leftWrapper = document.getElementById("left-warpper");

if (barBtn2) {
  barBtn2.addEventListener("click", function () {
    leftWrapper.style.display = "block";
    barBtn2.style.display = "none";
    closeBtn2.style.display = "block";
  });
}

if (closeBtn2) {
  closeBtn2.addEventListener("click", function () {
    leftWrapper.style.display = "none";
    closeBtn2.style.display = "none";
    barBtn2.style.display = "block";
  });
}

// ============= Product Page Design JS ============

const mainImg = document.getElementById("main-img");
const allImgs = document.querySelectorAll("#all-img");

allImgs.forEach(function (evt) {
  evt.addEventListener("click", function () {
    mainImg.src = evt.src;
  });
});

// Review JS
const allStar = document.querySelectorAll("#star");

allStar.forEach(function (e) {
  if (e) {
    e.addEventListener("click", function () {
      e.classList.add("star");
    });
  }
});

// INFORMATION Details Custom JS
const submenu = document.querySelectorAll(".has-child .icon-small");

console.log(submenu);
submenu.forEach(function (menu) {
  menu.addEventListener("click", toggle);
});

function toggle(e) {
  e.preventDefault();
  const parent = this.closest(".has-child");
  console.log(parent);
  if (parent) {
    parent.classList.toggle("content-block");
  }
}

// menu-btn JS
const menuBtn = document.getElementById("menu-btn");
const closeMenuBtn = document.getElementById("close-menu-btn");
const leftContent = document.querySelector(".left-slider-wrapper");

if (menuBtn) {
  menuBtn.addEventListener("click", function () {
    leftContent.classList.add("left-act");
    menuBtn.style.display = "none";
    closeMenuBtn.style.display = "block";
  });
}

if (closeMenuBtn) {
  closeMenuBtn.addEventListener("click", function () {
    leftContent.classList.remove("left-act");
    menuBtn.style.display = "block";
  });
}

// Cart JS

const myCartBtn = document.getElementById("my-id-btn");
const myCart = document.querySelector(".main-cart");

if (myCartBtn) {
  myCartBtn.addEventListener("click", function () {
    myCart.style.display = "block";
  });
}

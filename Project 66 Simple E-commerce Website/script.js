//  Initialize Swiper
var swiper = new Swiper(".mySwiper", {
  pagination: {
    el: ".swiper-pagination",
  },
});

// SearchBtn click event
const searchBtn = document.getElementById("search-btn");
const searchBox = document.querySelector(".input-box");
const closeBtn = document.querySelector("#close");

if (searchBtn) {
  searchBtn.addEventListener("click", function () {
    searchBox.style.display = "block";
    searchBtn.style.display = "none";
    closeBtn.style.display = "block";
  });
}

if (closeBtn) {
  closeBtn.addEventListener("click", function () {
    searchBox.style.display = "none";
    closeBtn.style.display = "none";
    searchBtn.style.display = "block";
  });
}

// Login form  click event
const form = document.querySelector(".form-wrapper ");
const userIcon = document.getElementById("user");

if (userIcon) {
  setTimeout(() => {
    userIcon.addEventListener("click", function () {
      form.style.display = "block";
      setTimeout(() => {
        form.style.display = "none";
      }, 3000);
    });
  }, 3000);
}

// Responsive Navbar Design
const navBar = document.querySelector(".navbar-warper");
const barIcon = document.getElementById("bar-icon");
const closeIcon = document.getElementById("close-icon");

if (barIcon) {
  barIcon.addEventListener("click", function () {
    navBar.classList.add("act");
    barIcon.style.display = "none";
    closeIcon.style.display = "block";
  });
}
if (closeIcon) {
  closeIcon.addEventListener("click", function () {
    navBar.classList.remove("act");
    closeIcon.style.display = "none";
    barIcon.style.display = "block";
  });
}

// Product Page change img JS

const mainImg = document.getElementById("main-img");
const smallImg = document.querySelectorAll(".small-imgs");

smallImg.forEach(function (evt) {
  evt.addEventListener("click", function () {
    mainImg.src = evt.src;
  });
});

// INFORMATION Details Custom JS

// const subMenu = document.querySelectorAll(".has-child .small-icons");

// console.log(subMenu);
// subMenu.forEach(function (menu) {
//   menu.addEventListener("click", toggle);
  
// });
// function toggle(e) {
//   e.preventDefault();
//   const parent = this.closest(".has-child");
//   console.log(parent);
//   if (parent) {
//     parent.classList.toggle("content-block");
//   }
// }

const submenu = document.querySelectorAll(".has-child .icon-small");
  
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

// // INFORMATION Details Custom JS
// const submenu = document.querySelectorAll(".has-child .icon-small");

// console.log(submenu);
// submenu.forEach(function (menu) {
//   menu.addEventListener("click", toggle);
// });

// function toggle(e) {
//   e.preventDefault();
//   const parent = this.closest(".has-child");
//   console.log(parent);
//   if (parent) {
//     parent.classList.toggle("content-block");
//   }
// }

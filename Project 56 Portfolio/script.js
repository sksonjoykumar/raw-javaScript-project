// Select all html id
const skillBtn = document.getElementById("skill");
const experienceBtn = document.getElementById("experience");
const educationBtn = document.getElementById("education");
const skillText = document.querySelector(".skill-text");
const experienceText = document.querySelector(".experience-text");
const educationText = document.querySelector(".education-text");

// window onload function
window.onload = function () {
  mainFunction();
};

// mainFunction
function mainFunction() {
  // skillBtn addEventListener
  skillBtn.addEventListener("click", function () {
    skillText.style.display = "block";
    experienceText.style.display = "none";
    educationText.style.display = "none";
    skillBtn.style.borderBottom = "3px solid blue";
    experienceBtn.style.borderBottom = "none";
    educationBtn.style.borderBottom = "none";
  });
  //   educationBtn addEventListener
  educationBtn.addEventListener("click", function () {
    educationText.style.display = "block";
    skillText.style.display = "none";
    experienceText.style.display = "none";
    educationBtn.style.borderBottom = "3px solid blue";
    experienceBtn.style.borderBottom = "none";
  });
  //   experienceBtn addEventListener
  experienceBtn.addEventListener("click", function () {
    experienceText.style.display = "block";
    skillText.style.display = "none";
    educationText.style.display = "none";
    skillBtn.style.borderBottom = "none";
    experienceBtn.style.borderBottom = "3px solid blue";
    educationBtn.style.borderBottom = "none";
  });

  // Heading button section
  // const homeBtn = document.getElementById("home");
  // const aboutBtn = document.getElementById("about");
  // const servicesBtn = document.getElementById("services");
  // const portfolioBtn = document.getElementById("portfolio");
  // const contactBtn = document.getElementById("contact");

  // const nameInput = document.getElementById("name-input");
  // const emailInput = document.getElementById("email-input");
  // const textAreaInput = document.getElementById("textarea-input");
  // const message = document.getElementById("message");
  // console.log(message);
  // const submitBtn = document.getElementById("submitBtn");
  // console.log(submitBtn);
}

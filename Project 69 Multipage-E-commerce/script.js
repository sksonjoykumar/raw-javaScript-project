// Navbar search JS
const searchBtn = document.getElementById("searchBtn");
const searchItem = document.getElementById("search-wrapper");

if (searchBtn) {
  setTimeout(() => {
    searchBtn.addEventListener("click", function () {
      searchItem.style.display = "block";
      console.log(1);
      setTimeout(() => {
        searchItem.style.display = "none";
      }, 3000);
    });
  }, 3000);
}

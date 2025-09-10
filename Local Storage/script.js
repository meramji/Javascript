function setdarkorlightmode() {
  if (window.matchMedia("(prefers-color-scheme: dark)").matches) {
    document.body.classList.add("dark-mode");
    document.body.classList.remove("light-mode");
  } else {
    document.body.classList.add("light-mode");
    document.body.classList.remove("dark-mode");
  }
}
if(localStorage.getItem("theme")){
  document.body.classList.add(localStorage.getItem("theme"));
}
else{
  setdarkorlightmode();
}
window
  .matchMedia("(prefers-color-scheme: dark)")
  .addEventListener("change", function () {
    setdarkorlightmode();
  });
let button = document.querySelector("button");
button.addEventListener("click", function () {
  if (document.body.classList.contains("dark-mode")) {
    document.body.classList.remove("dark-mode");
    document.body.classList.add("light-mode");
    localStorage.setItem("theme", "light-mode");
  } else {
    document.body.classList.add("dark-mode");
    document.body.classList.remove("light-mode");
    localStorage.setItem("theme", "dark-mode");
  }
});
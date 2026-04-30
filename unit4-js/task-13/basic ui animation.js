const box = document.getElementById("box");

box.addEventListener("click", () => {
  box.style.transform = "translateX(100px)";
  box.style.transition = "0.5s";
});
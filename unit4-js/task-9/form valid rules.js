const form = document.getElementById("form");

form.addEventListener("submit", function(e) {
  const name = document.getElementById("name").value;

  if (name === "") {
    e.preventDefault();
    alert("Name required");
  }
});
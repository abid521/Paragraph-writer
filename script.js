let input = document.querySelector("#text");
let paragraph = document.querySelector("p");
input.addEventListener("input", function () {
  paragraph.innerText = input.value;
});

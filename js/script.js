console.log("script.js is connected!");

const bioHeading = document.querySelector("#bio-heading");
console.log(bioHeading);
const gameBtn = document.querySelector("#game-btn");
const gameFact = document.querySelector("#game-fact");

gameBtn.addEventListener("click", function () {
  gameFact.style.display = "block";
});
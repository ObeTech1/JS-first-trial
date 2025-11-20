// Select elements from the page
const heading = document.getElementById("welcome");
const button = document.getElementById("changeTextBtn");

// Add an event listener for button clicks
button.addEventListener("click", () => {
  heading.textContent = "You just made your first interactive webpage! 🎉";
  heading.style.color = "blue";
});


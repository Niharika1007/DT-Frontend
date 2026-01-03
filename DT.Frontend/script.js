const toggleBtn = document.getElementById("toggleBtn");
const journeyBoard = document.getElementById("journeyBoard");

toggleBtn.addEventListener("click", () => {
  journeyBoard.classList.toggle("collapsed");
  journeyBoard.classList.toggle("expanded");

  toggleBtn.textContent =
    journeyBoard.classList.contains("expanded") ? "⮜" : "⮞";
});

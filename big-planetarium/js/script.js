// Interactions for Big Planetarium
// This project includes AI-generated images. See sources.md for details.

const yearEl = document.getElementById("year");
if (yearEl) yearEl.textContent = new Date().getFullYear();

const factButton = document.getElementById("factButton");
const factPanel = document.getElementById("factPanel");

if (factButton && factPanel) {
  factButton.addEventListener("click", () => {
    const isHidden = factPanel.hasAttribute("hidden");

    if (isHidden) {
      factPanel.removeAttribute("hidden");
      factButton.setAttribute("aria-expanded", "true");
      factButton.textContent = "Hide the fun fact";
    } else {
      factPanel.setAttribute("hidden", "");
      factButton.setAttribute("aria-expanded", "false");
      factButton.textContent = "Reveal a fun fact";
    }
  });
}
// Interactive media: weight on Mars calculator (accessible)
const weightForm = document.getElementById("weightForm");
const earthWeightEl = document.getElementById("earthWeight");
const weightResultEl = document.getElementById("weightResult");

if (weightForm && earthWeightEl && weightResultEl) {
  weightForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const earthWeight = Number.parseFloat(earthWeightEl.value);

    if (!Number.isFinite(earthWeight) || earthWeight < 0) {
      weightResultEl.textContent = "Please enter a valid weight (0 or higher).";
      return;
    }

    const marsWeight = earthWeight * 0.38;
    weightResultEl.textContent = `On Mars you would weigh about ${marsWeight.toFixed(1)} kg.`;
  });
}

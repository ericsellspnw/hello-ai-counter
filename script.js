const themeButton = document.getElementById("theme-toggle");
const themeKey = "themePreference";

function loadTheme() {
  try {
    // Only a saved light preference overrides the dark default.
    return localStorage.getItem(themeKey) === "light" ? "light" : "dark";
  } catch {
    return "dark";
  }
}

function applyTheme(theme) {
  document.documentElement.dataset.theme = theme;
  // The label describes what the next click will do.
  themeButton.textContent = theme === "dark" ? "☀ Light mode" : "☾ Dark mode";
}

applyTheme(loadTheme());

themeButton.addEventListener("click", () => {
  const currentTheme = document.documentElement.dataset.theme;
  const nextTheme = currentTheme === "dark" ? "light" : "dark";
  applyTheme(nextTheme);

  try {
    localStorage.setItem(themeKey, nextTheme);
  } catch {
    // The theme still works on this page when saving is blocked.
  }
});

// Find the elements by their IDs in index.html.
const display = document.getElementById("count");
const increaseButton = document.getElementById("increase");
const resetButton = document.getElementById("reset");
const decreaseButton = document.getElementById("decrease");
const milestone = document.getElementById("milestone");

const storageKey = "counterValue";

function loadCount() {
  try {
    const saved = localStorage.getItem(storageKey);
    // Accept only whole numbers written as decimal digits.
    if (saved === null || !/^[0-9]+$/.test(saved)) return 0;

    const value = Number(saved);
    return Number.isSafeInteger(value) ? value : 0;
  } catch {
    // The browser may block access to storage.
    return 0;
  }
}

let count = loadCount();

function renderCount() {
  increaseButton.disabled = count === Number.MAX_SAFE_INTEGER;
  display.textContent = count;
  decreaseButton.disabled = count === 0;
  milestone.textContent = count === 10 ? "Milestone reached!" : "";
}

function updateCount(nextCount) {
  count = Math.max(0, nextCount);
  renderCount();

  try {
    localStorage.setItem(storageKey, String(count));
  } catch {
    // Keep the counter usable if the browser cannot save the change.
  }
}

renderCount();

increaseButton.addEventListener("click", () => updateCount(count + 1));
decreaseButton.addEventListener("click", () => updateCount(count - 1));
resetButton.addEventListener("click", () => updateCount(0));

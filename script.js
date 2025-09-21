const display = document.getElementById("display");
const buttons = document.querySelectorAll(".btn");
const toggleTheme = document.getElementById("toggleTheme");
const body = document.body;

// Calculator logic
buttons.forEach(button => {
  button.addEventListener("click", () => {
    if (button.classList.contains("clear")) {
      display.value = "";
    } else if (button.textContent === "←") {
      display.value = display.value.slice(0, -1);
    } else if (button.classList.contains("equal")) {
      try {
        display.value = eval(display.value);
      } catch {
        display.value = "Error";
      }
    } else {
      display.value += button.textContent;
    }
  });
});

// Dark Mode toggle
toggleTheme.addEventListener("click", () => {
  body.classList.toggle("dark");
  toggleTheme.textContent = body.classList.contains("dark") ? "☀️" : "🌙";
});

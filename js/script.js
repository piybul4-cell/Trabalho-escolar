const menuButton = document.querySelector(".menu-button");
const menu = document.querySelector(".menu");

menuButton.addEventListener("click", () => {
  const isOpen = menu.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(isOpen));
});

document.querySelectorAll(".menu a").forEach((link) => {
  link.addEventListener("click", () => {
    menu.classList.remove("open");
    menuButton.setAttribute("aria-expanded", "false");
  });
});

const quizButtons = document.querySelectorAll(".quiz-options button");

quizButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const options = button.closest(".quiz-options");
    const feedback = button.closest(".quiz-card").querySelector(".quiz-feedback");
    const isCorrect = button.dataset.correct === "true";

    options.querySelectorAll("button").forEach((option) => {
      option.disabled = true;
      option.setAttribute("aria-pressed", String(option === button));
    });

    button.classList.add("selected", isCorrect ? "correct" : "incorrect");
    feedback.textContent = button.dataset.feedback;
  });
});

document.querySelector(".quiz-reset").addEventListener("click", () => {
  quizButtons.forEach((button) => {
    button.disabled = false;
    button.classList.remove("selected", "correct", "incorrect");
    button.removeAttribute("aria-pressed");
  });

  document.querySelectorAll(".quiz-feedback").forEach((feedback) => {
    feedback.textContent = "";
  });
});

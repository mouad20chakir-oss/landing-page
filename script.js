const faqButtons = document.querySelectorAll(".faq-question");

faqButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const isExpanded = button.getAttribute("aria-expanded") === "true";

    faqButtons.forEach((otherButton) => {
      const answer = otherButton.closest(".faq-item")?.querySelector(".faq-answer");
      otherButton.setAttribute("aria-expanded", "false");
      if (answer) {
        answer.hidden = true;
      }
    });

    const targetAnswer = button.closest(".faq-item")?.querySelector(".faq-answer");
    if (!isExpanded && targetAnswer) {
      button.setAttribute("aria-expanded", "true");
      targetAnswer.hidden = false;
    }
  });
});

// Reveal elements once they enter the viewport.
const revealElements = document.querySelectorAll(".reveal");
const revealObserver = new IntersectionObserver(
  (entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  },
  {
    threshold: 0.15,
  }
);

revealElements.forEach((element) => revealObserver.observe(element));

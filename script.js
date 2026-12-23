const cards = document.querySelectorAll(".movie-card");

cards.forEach((card) => {
  const button = card.querySelector(".card-summary");

  button.addEventListener("click", () => {
    const isOpen = card.classList.toggle("open");
    button.setAttribute("aria-expanded", String(isOpen));
  });
});

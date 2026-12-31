document.querySelectorAll(".widget-demo-info-card.flip-card").forEach((card) => {
  const front = card.querySelector(".flip-card-front");
  const back = card.querySelector(".flip-card-back");
  const title = front?.querySelector("h3")?.textContent?.trim();

  if (!front || !back || !title) {
    return;
  }

  const flip = () => {
    const isFlipped = card.classList.toggle("is-flipped");

    card.setAttribute("aria-pressed", String(isFlipped));
    card.setAttribute(
      "aria-label",
      `${title}: ${isFlipped ? "show front" : "show more information"}`
    );
    front.setAttribute("aria-hidden", String(isFlipped));
    back.setAttribute("aria-hidden", String(!isFlipped));
  };

  card.addEventListener("click", flip);
  card.addEventListener("keydown", (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      flip();
    }
  });
});

document.addEventListener("DOMContentLoaded", () => {

  const startButton = document.getElementById("start-demo-tour");

  if (!startButton) return;

  startButton.addEventListener("click", () => {

    introJs()
      .setOptions({
        showProgress: true,
        showBullets: false,
        exitOnOverlayClick: false,
        nextLabel: "Next",
        prevLabel: "Back",
        doneLabel: "Finish"
      })
      .start();

  });

});
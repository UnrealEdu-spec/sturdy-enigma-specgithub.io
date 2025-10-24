document.addEventListener("DOMContentLoaded", () => {
  const buttons = document.querySelectorAll(".toggle-btn");

  buttons.forEach((btn) => {
    const ninja = btn.previousElementSibling; // La imagen arriba del botón

    btn.addEventListener("click", () => {
      if (btn.textContent === "OFF") {
        btn.textContent = "ON";
        btn.style.backgroundColor = "green";
        ninja.style.display = "block";
      } else {
        btn.textContent = "OFF";
        btn.style.backgroundColor = "red";
        ninja.style.display = "none";
      }
    });
  });
});

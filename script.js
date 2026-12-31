document.addEventListener("DOMContentLoaded", () => {
  const btn = document.getElementById("actionBtn");
  if (btn) {
    btn.addEventListener("click", () => {
      alert("Hello! Your static website is working.");
    });
  }
});

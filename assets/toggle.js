document.addEventListener("DOMContentLoaded", () => {
  const btn = document.querySelector(".btn-anno-toggle");
  if (!btn) return;
  const STORAGE_KEY = "fm-portfolio-anno-hidden";
  const apply = (hidden) => {
    document.body.classList.toggle("hide-anno", hidden);
    btn.classList.toggle("is-hidden", hidden);
    btn.textContent = hidden ? "Show annotations" : "Hide annotations";
  };
  apply(localStorage.getItem(STORAGE_KEY) === "1");
  btn.addEventListener("click", () => {
    const next = !document.body.classList.contains("hide-anno");
    localStorage.setItem(STORAGE_KEY, next ? "1" : "0");
    apply(next);
  });
});

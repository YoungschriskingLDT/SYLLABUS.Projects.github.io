(() => {
  const toggle = document.getElementById("language-toggle");
  const year = document.getElementById("year");
  let language = "fr";
  if (year) year.textContent = String(new Date().getFullYear());
  if (!toggle) return;
  toggle.addEventListener("click", () => {
    language = language === "fr" ? "en" : "fr";
    document.documentElement.lang = language;
    document.querySelectorAll("[data-fr][data-en]").forEach((element) => {
      element.textContent = element.dataset[language];
    });
    toggle.textContent = language === "fr" ? "EN" : "FR";
    toggle.setAttribute("aria-label", language === "fr" ? "Switch to English" : "Passer en français");
  });
})();
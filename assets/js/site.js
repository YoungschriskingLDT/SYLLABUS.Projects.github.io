(() => {
  "use strict";

  const STORAGE_KEY = "portfolio-language";
  const LANGUAGES = ["fr", "en"];

  const PAGE = {
    fr: {
      title: "Christlin FERDINAND — Portfolio académique",
      description: "Portfolio académique bilingue de Christlin FERDINAND : informatique, génie logiciel, science des données, IA et cybersécurité.",
      locale: "fr_FR",
      toggleLabel: "Switch to English",
      toggleText: "EN"
    },
    en: {
      title: "Christlin FERDINAND — Academic Portfolio",
      description: "Bilingual academic portfolio of Christlin FERDINAND: computer science, software engineering, data science, AI and cybersecurity.",
      locale: "en_US",
      toggleLabel: "Passer en français",
      toggleText: "FR"
    }
  };

  const toggle = document.getElementById("language-toggle");

  const normalize = (value) => (LANGUAGES.includes(value) ? value : null);

  const readStoredLanguage = () => {
    try {
      return normalize(window.localStorage.getItem(STORAGE_KEY));
    } catch (error) {
      return null;
    }
  };

  const storeLanguage = (language) => {
    try {
      window.localStorage.setItem(STORAGE_KEY, language);
    } catch (error) {
      /* Storage can be blocked (private mode): the choice simply is not remembered. */
    }
  };

  const setMeta = (selector, value) => {
    const element = document.querySelector(selector);
    if (element) element.setAttribute("content", value);
  };

  const applyLanguage = (language) => {
    const page = PAGE[language];

    document.documentElement.lang = language;
    document.title = page.title;
    setMeta('meta[name="description"]', page.description);
    setMeta('meta[property="og:title"]', page.title);
    setMeta('meta[property="og:description"]', page.description);
    setMeta('meta[property="og:locale"]', page.locale);

    document.querySelectorAll("[data-fr][data-en]").forEach((element) => {
      element.textContent = element.dataset[language];
    });

    document.querySelectorAll("[data-aria-fr][data-aria-en]").forEach((element) => {
      element.setAttribute("aria-label", element.getAttribute("data-aria-" + language));
    });

    if (toggle) {
      toggle.textContent = page.toggleText;
      toggle.setAttribute("aria-label", page.toggleLabel);
      toggle.setAttribute("lang", language === "fr" ? "en" : "fr");
    }
  };

  const year = document.getElementById("year");
  if (year) year.textContent = String(new Date().getFullYear());

  // The e-mail address is assembled here so it is not written in plain text in the HTML source.
  const emailLink = document.getElementById("email-link");
  if (emailLink && emailLink.dataset.user && emailLink.dataset.domain) {
    emailLink.setAttribute("href", "mailto:" + emailLink.dataset.user + "@" + emailLink.dataset.domain);
  }

  const requested = normalize(new URLSearchParams(window.location.search).get("lang"));
  let language = requested || readStoredLanguage() || "fr";
  applyLanguage(language);

  if (toggle) {
    toggle.addEventListener("click", () => {
      language = language === "fr" ? "en" : "fr";
      applyLanguage(language);
      storeLanguage(language);
    });
  }
})();

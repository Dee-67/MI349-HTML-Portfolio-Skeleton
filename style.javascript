(() => {
  const initializeThemeToggle = () => {
    const header = document.querySelector("header");

    if (!header) {
      throw new Error("The theme toggle requires a page header.");
    }

    const toggle = document.createElement("button");
    toggle.type = "button";
    toggle.style.cssText = [
      "padding: 0.55rem 0.8rem",
      "border: 1px solid rgb(233 216 166 / 48%)",
      "background: transparent",
      "color: #E9D8A6",
      "font: inherit",
      "cursor: pointer",
    ].join(";");
    header.append(toggle);

    const systemTheme = window.matchMedia("(prefers-color-scheme: dark)");
    let savedTheme = window.localStorage.getItem("portfolio-theme");
    if (savedTheme !== "dark" && savedTheme !== "light") {
      savedTheme = null;
    }
    let isDark = savedTheme ? savedTheme === "dark" : systemTheme.matches;

    const updateTheme = () => {
      document.documentElement.dataset.theme = isDark ? "dark" : "light";
      toggle.textContent = isDark ? "☀ Light mode" : "☾ Dark mode";
      toggle.setAttribute("aria-label", `Switch to ${isDark ? "light" : "dark"} mode`);
      toggle.setAttribute("aria-pressed", String(isDark));
    };

    toggle.addEventListener("click", () => {
      isDark = !isDark;
      savedTheme = isDark ? "dark" : "light";
      window.localStorage.setItem("portfolio-theme", savedTheme);
      updateTheme();
    });

    systemTheme.addEventListener("change", (event) => {
      if (savedTheme === null) {
        isDark = event.matches;
        updateTheme();
      }
    });

    updateTheme();
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initializeThemeToggle, { once: true });
  } else {
    initializeThemeToggle();
  }
  $("#my_elem").on("mousewheel", function(event) {
  console.log(event.deltaX, event.deltaY, event.deltaFactor);
});

})();

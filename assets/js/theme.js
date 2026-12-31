(() => {
  const root = document.documentElement;
  const toggle = document.querySelector(".theme-toggle");
  const systemTheme = window.matchMedia("(prefers-color-scheme: dark)");
  const themeColor = document.querySelector('meta[name="theme-color"]');

  if (!toggle) return;

  const getSavedTheme = () => {
    try {
      return localStorage.getItem("theme");
    } catch {
      return null;
    }
  };

  const updateThemeControl = () => {
    const dark = root.dataset.theme === "dark";
    const nextLabel = dark ? "浅色" : "深色";
    toggle.setAttribute("aria-label", `切换到${nextLabel}主题`);
    toggle.setAttribute("title", `切换到${nextLabel}主题`);
    toggle.setAttribute("aria-pressed", String(dark));
    if (themeColor) themeColor.content = getComputedStyle(root).getPropertyValue("--paper").trim();
  };

  toggle.addEventListener("click", () => {
    const nextTheme = root.dataset.theme === "dark" ? "light" : "dark";
    root.dataset.theme = nextTheme;
    try {
      localStorage.setItem("theme", nextTheme);
    } catch {}
    updateThemeControl();
  });

  systemTheme.addEventListener("change", event => {
    const savedTheme = getSavedTheme();
    if (savedTheme === "light" || savedTheme === "dark") return;
    root.dataset.theme = event.matches ? "dark" : "light";
    updateThemeControl();
  });

  updateThemeControl();
})();

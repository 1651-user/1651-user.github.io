const KEY = "sravya-theme";

export const isDark = () => document.documentElement.classList.contains("dark");

export const applyTheme = (dark: boolean) => {
  document.documentElement.classList.toggle("dark", dark);
  localStorage.setItem(KEY, dark ? "dark" : "light");
  window.dispatchEvent(new CustomEvent("themechange", { detail: { dark } }));
};

export const toggleTheme = () => applyTheme(!isDark());

export const initTheme = () => {
  const saved = localStorage.getItem(KEY);
  applyTheme(saved ? saved === "dark" : false);
};

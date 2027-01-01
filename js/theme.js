// Theme module: dark/light switching with CSS custom properties.
// The whole theme is one `data-theme` attribute on <html> (see :root and
// [data-theme="dark"] in css/style.css). The choice is saved to
// localStorage and restored on reload — an inline boot script in
// index.html restores it before first paint so there is no flash of the
// wrong theme, and initTheme() below re-applies/owns the toggle state.
const STORAGE_KEY = "sumit-portfolio-theme";

function savedTheme() {
    try {
        return localStorage.getItem(STORAGE_KEY);
    } catch (error) {
        return null; // storage unavailable (e.g. private mode) — use light
    }
}

export function initTheme(toggle) {
    if (!toggle) return;

    function apply(theme) {
        const dark = theme === "dark";
        document.documentElement.dataset.theme = theme;
        toggle.setAttribute("aria-pressed", String(dark));
        toggle.setAttribute(
            "aria-label",
            dark ? "Switch to light mode" : "Switch to dark mode"
        );
        toggle.textContent = dark ? "Light mode" : "Dark mode";
    }

    apply(savedTheme() === "dark" ? "dark" : "light");

    toggle.addEventListener("click", () => {
        const next =
            document.documentElement.dataset.theme === "dark" ? "light" : "dark";
        apply(next);
        try {
            localStorage.setItem(STORAGE_KEY, next);
        } catch (error) {
            /* theme still switches for this visit even if it cannot persist */
        }
    });
}

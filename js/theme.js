"use strict";

(() => {
    const storageKey = "portfolio-theme";

    function readPreference() {
        try {
            const stored = localStorage.getItem(storageKey);
            return stored === "dark" || stored === "light" ? stored : null;
        } catch {
            return null;
        }
    }

    let preference = readPreference();

    function applyTheme() {
        const theme = preference || "light";
        document.documentElement.dataset.theme = theme;

        const button = document.getElementById("theme-toggle");
        if (!button) return;

        const nextTheme = theme === "dark" ? "light" : "dark";
        button.querySelector("[data-theme-label]").textContent = nextTheme === "dark" ? "Dark mode" : "Light mode";
        button.setAttribute("aria-label", `Switch to ${nextTheme} mode`);
        const background = getComputedStyle(document.documentElement).getPropertyValue("--background").trim();
        document.querySelector('meta[name="theme-color"]').content = background;
    }

    applyTheme();

    document.addEventListener("DOMContentLoaded", () => {
        const button = document.getElementById("theme-toggle");
        if (!button) return;

        applyTheme();
        button.hidden = false;
        button.addEventListener("click", () => {
            preference = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
            try {
                localStorage.setItem(storageKey, preference);
            } catch {
                // Keep the toggle usable when browser storage is unavailable.
            }
            applyTheme();
        });
    });

    window.addEventListener("storage", (event) => {
        if (event.key !== storageKey && event.key !== null) return;
        preference = readPreference();
        applyTheme();
    });
})();

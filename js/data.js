// Project data module.
//
// This module owns ONLY the data: an array of project objects that
// js/render.js turns into cards. Keeping data, rendering and utilities in
// separate ES6 modules (data.js / render.js / utils.js) is the structure
// imported by the entry point, js/script.js.
//
// Card images are inline SVG data URIs generated here: the deployed page
// makes zero image requests, which keeps LCP/CLS/Waterfall small.

function svgPlaceholder(label, colour) {
    const svg =
        `<svg xmlns="http://www.w3.org/2000/svg" width="400" height="225" viewBox="0 0 400 225">` +
        `<rect width="400" height="225" fill="${colour}"/>` +
        `<circle cx="330" cy="42" r="34" fill="rgba(255,255,255,0.18)"/>` +
        `<circle cx="48" cy="196" r="52" fill="rgba(255,255,255,0.12)"/>` +
        `<text x="200" y="120" font-family="Arial, sans-serif" font-size="26" font-weight="bold" fill="#ffffff" text-anchor="middle">${label}</text>` +
        `</svg>`;
    return "data:image/svg+xml;utf8," + encodeURIComponent(svg);
}

const REPO = "https://github.com/mrsumit-sa/my-portfolio";

export const projects = [
    {
        title: "Personal Portfolio Website",
        description:
            "This site: semantic HTML sections (About, Skills, Projects, Education, Contact), sticky Flexbox navigation, a responsive CSS Grid card layout and a persistent dark/light theme.",
        technologies: ["HTML", "CSS Grid", "ES6 Modules"],
        image: svgPlaceholder("Portfolio", "#1d4ed8"),
        alt: "Blue illustrated placeholder for the personal portfolio website project",
        link: REPO,
        linkLabel: "View on GitHub",
    },
    {
        title: "Weather Application (Fetch API)",
        description:
            "Enter a city name to fetch current weather from the Open-Meteo geocoding and forecast APIs — temperature, condition and humidity — with loading, unknown-city and network-failure states.",
        technologies: ["JavaScript", "Fetch API", "Open-Meteo API"],
        image: svgPlaceholder("Weather App", "#0369a1"),
        alt: "Sky-blue illustrated placeholder for the weather application project",
        link: REPO,
        linkLabel: "View on GitHub",
    },
    {
        title: "Bookmarks Application",
        description:
            "Add, view and delete bookmarks with title/URL validation; the list persists across reloads via localStorage, with a clear empty state.",
        technologies: ["JavaScript", "DOM", "localStorage"],
        image: svgPlaceholder("Bookmarks", "#7c2d12"),
        alt: "Orange illustrated placeholder for the bookmarks application project",
        link: REPO,
        linkLabel: "View on GitHub",
    },
    {
        title: "CSS Grid Project Gallery",
        description:
            "Six project cards laid out with repeat(auto-fit, minmax(260px, 1fr)) and a 22px gap, collapsing cleanly to a single column at narrow widths.",
        technologies: ["CSS Grid", "Responsive design"],
        image: svgPlaceholder("Grid Gallery", "#166534"),
        alt: "Green illustrated placeholder for the CSS Grid project gallery",
        link: REPO,
        linkLabel: "View on GitHub",
    },
    {
        title: "Contact Form Validation",
        description:
            "Name, email, subject and message validated in JavaScript with field-specific error messages and a success announcement via aria-live — no page reload.",
        technologies: ["JavaScript", "Forms", "Accessibility"],
        image: svgPlaceholder("Contact Form", "#6d28d9"),
        alt: "Purple illustrated placeholder for the contact form validation project",
        link: REPO,
        linkLabel: "View on GitHub",
    },
    {
        title: "Dark/Light Theme Switcher",
        description:
            "One switch flips every CSS custom property via a data-theme attribute; the choice is saved to localStorage and restored before first paint on reload.",
        technologies: ["CSS variables", "localStorage", "data attributes"],
        image: svgPlaceholder("Theme Switcher", "#0f172a"),
        alt: "Dark illustrated placeholder for the dark/light theme switcher project",
        link: REPO,
        linkLabel: "View on GitHub",
    },
];

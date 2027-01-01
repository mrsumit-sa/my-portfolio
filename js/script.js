// Entry point (loaded with <script type="module">, so it already runs
// after the document is parsed — no DOMContentLoaded wrapper needed).
//
// ES6 module structure:
//   js/data.js   — project data array            (named export: projects)
//   js/utils.js  — pure validation helpers       (named exports)
//   js/render.js — builds project cards in the DOM (imports data.js)
//   js/theme.js  — dark/light theme + localStorage
//   js/form.js   — contact-form validation        (imports utils.js)
//   js/script.js — wires the modules to the page  (this file)
//
// Modules require an HTTP(S) origin: open this site through GitHub Pages
// or a local dev server (e.g. VS Code Live Server), not via file://.
import { renderProjects } from "./render.js";
import { initTheme } from "./theme.js";
import { initContactForm } from "./form.js";

const projectGrid = document.getElementById("project-grid");
renderProjects(projectGrid);

initTheme(document.getElementById("theme-toggle"));
initContactForm(document.getElementById("contact-form"));

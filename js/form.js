// Contact-form module: client-side validation with no page reload.
// Imports validateContact from utils.js; errors are shown next to the
// field they belong to and summarised in an aria-live status region,
// and focus moves to the first invalid field.
import { validateContact } from "./utils.js";

export function initContactForm(form) {
    if (!form) return;

    const status = document.getElementById("form-status");
    const fields = {
        name: document.getElementById("name"),
        email: document.getElementById("email"),
        subject: document.getElementById("subject"),
        message: document.getElementById("message"),
    };

    function showErrors(errors) {
        Object.entries(fields).forEach(([key, input]) => {
            if (!input) return;
            const message = errors[key] || "";
            const errorElement = document.getElementById(`${key}-error`);
            if (errorElement) errorElement.textContent = message;
            input.classList.toggle("invalid", Boolean(message));
            input.setAttribute("aria-invalid", message ? "true" : "false");
        });
    }

    // Clear a field's error as soon as the user starts correcting it.
    Object.values(fields).forEach((input) => {
        if (!input) return;
        input.addEventListener("input", () => {
            const errorElement = document.getElementById(`${input.id}-error`);
            if (errorElement) errorElement.textContent = "";
            input.classList.remove("invalid");
            input.setAttribute("aria-invalid", "false");
        });
    });

    form.addEventListener("submit", (event) => {
        event.preventDefault(); // validate without reloading the page

        const values = {
            name: fields.name ? fields.name.value : "",
            email: fields.email ? fields.email.value : "",
            subject: fields.subject ? fields.subject.value : "",
            message: fields.message ? fields.message.value : "",
        };

        const errors = validateContact(values);
        showErrors(errors);

        const firstInvalid = Object.keys(errors)[0];
        if (firstInvalid) {
            if (status) {
                status.textContent =
                    "Please fix the highlighted fields and try again.";
                status.className = "form-status error";
            }
            const input = fields[firstInvalid];
            if (input) input.focus();
            return;
        }

        if (status) {
            const firstName = values.name.trim().split(/\s+/)[0];
            status.textContent =
                `Thanks, ${firstName}! The form is valid. ` +
                "This is a front-end coursework demo, so no data is sent anywhere.";
            status.className = "form-status success";
        }
        form.reset();
        showErrors({});
    });
}

// Utility module: pure, DOM-free helpers shared by the other modules.
// Named exports are imported by form.js (validateContact / isValidEmail).

export function isValidEmail(value) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(value).trim());
}

/**
 * Validate the contact form values.
 * Returns an object keyed by field name whose values are specific,
 * human-readable error messages; an empty object means "all valid".
 * Key order (name, email, subject, message) matches the form layout so
 * callers can focus the first invalid field deterministically.
 */
export function validateContact(values) {
    const errors = {};

    const name = String(values.name || "").trim();
    if (!name) {
        errors.name = "Please enter your name.";
    } else if (name.length < 2) {
        errors.name = "Please enter your full name (at least 2 characters).";
    }

    const email = String(values.email || "").trim();
    if (!email) {
        errors.email = "Please enter your email address.";
    } else if (!isValidEmail(email)) {
        errors.email = "That does not look like an email address — check for an @ and a domain such as gmail.com.";
    }

    if (!String(values.subject || "").trim()) {
        errors.subject = "Please add a subject.";
    }

    const message = String(values.message || "").trim();
    if (!message) {
        errors.message = "Please write a message.";
    } else if (message.length < 10) {
        errors.message = "Please write at least 10 characters so I know how to help.";
    }

    return errors;
}

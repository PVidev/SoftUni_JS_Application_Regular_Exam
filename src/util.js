// ======================================================================
//  util.js – small helpers used everywhere in the app.
//  SAME IN EVERY PROJECT – copy as-is.
// ======================================================================

const USER_KEY = 'userData';

// ---------- User session (sessionStorage) ----------

export function getUserData() {
    const data = sessionStorage.getItem(USER_KEY) || localStorage.getItem(USER_KEY);
    return data ? JSON.parse(data) : null;
}

export function setUserData(data, remember = false) {
    clearUserData();
    const storage = remember ? localStorage : sessionStorage;
    storage.setItem(USER_KEY, JSON.stringify(data));
}

export function clearUserData() {
    sessionStorage.removeItem(USER_KEY);
    localStorage.removeItem(USER_KEY);
}

// Is the logged-in user the creator of this record?
export function isOwner(record) {
    const user = getUserData();
    return Boolean(user && record && user._id === record._ownerId);
}

// ---------- Forms ----------

// Wraps a submit handler:
//  - stops the page from reloading
//  - reads all named inputs into a plain object (values are trimmed)
//  - calls your callback with (data, form)
//
// Usage in a template:  <form @submit=${createSubmitHandler(onLogin)}>
//   async function onLogin({ email, password }, form) { ... }
export function createSubmitHandler(callback) {
    return function (event) {
        event.preventDefault();
        const form = event.currentTarget;
        const formData = new FormData(form);

        const data = {};
        for (const [key, value] of formData.entries()) {
            data[key] = typeof value === 'string' ? value.trim() : value;
        }

        callback(data, form);
    };
}

// ---------- Errors ----------

// One place to show errors. Starts as alert();
// for an exam with a notification box, change ONLY this function.
export function showError(message) {
    alert(message);
}
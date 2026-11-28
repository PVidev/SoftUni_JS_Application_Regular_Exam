// ======================================================================
//  nav.js – show the right links for guests / logged-in users.
//  ADJUST THE TWO SELECTORS to match the project's index.html.
// ======================================================================

import { getUserData } from '../util.js';

const userNav = document.querySelector('nav .user');   // links for logged-in users
const guestNav = document.querySelector('nav .guest'); // links for guests

export function updateNav() {
    const isLogged = Boolean(getUserData());

    userNav.style.display = isLogged ? '' : 'none';
    guestNav.style.display = isLogged ? 'none' : '';
}
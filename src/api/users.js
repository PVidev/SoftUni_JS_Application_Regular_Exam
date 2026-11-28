// ======================================================================
//  users.js – login / register / logout.
//  SAME IN EVERY PROJECT – copy as-is.
// ======================================================================

import { get, post } from './request.js';
import { setUserData, clearUserData } from '../util.js';

const endpoints = {
    login: '/users/login',
    register: '/users/register',
    logout: '/users/logout',
};

// Returns the user object and saves it (with its accessToken) in storage
export async function login(email, password, remember = false) {
    const user = await post(endpoints.login, { email, password });
    setUserData(user, remember);
    return user;
}

// Pass an object, so extra fields work too, e.g. register({ email, username, password })
export async function register(userInfo) {
    const user = await post(endpoints.register, userInfo);
    setUserData(user);
    return user;
}

export async function logout() {
    // Start the request first: it reads the token right now...
    const request = get(endpoints.logout);
    // ...then clear the session at once, so the UI can update straight away.
    clearUserData();
    await request;
}
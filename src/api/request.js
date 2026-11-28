// ======================================================================
//  request.js – one function that talks to the REST server.
//  SAME IN EVERY PROJECT – copy as-is.
// ======================================================================

import { getUserData, clearUserData } from '../util.js';

const host = 'http://localhost:3030';

async function request(method, url, data) {
    const options = {
        method,
        headers: {},
    };

    // Send a JSON body only when we have data (POST / PUT)
    if (data !== undefined) {
        options.headers['Content-Type'] = 'application/json';
        options.body = JSON.stringify(data);
    }

    // Send the token if someone is logged in
    const userData = getUserData();
    if (userData) {
        options.headers['X-Authorization'] = userData.accessToken;
    }

    const response = await fetch(host + url, options);

    if (!response.ok) {
        const error = await response.json().catch(() => ({}));

        // The server forgets tokens when it restarts.
        // Clear the old session so the user can log in again.
        if (response.status === 403 && error.message === 'Invalid access token') {
            clearUserData();
        }

        throw new Error(error.message || `Request failed (${response.status})`);
    }

    // 204 = No Content (e.g. logout) -> there is no JSON to parse
    if (response.status === 204) {
        return response;
    }

    return response.json();
}

export const get = (url) => request('GET', url);
export const post = (url, data) => request('POST', url, data);
export const put = (url, data) => request('PUT', url, data);
export const del = (url) => request('DELETE', url);
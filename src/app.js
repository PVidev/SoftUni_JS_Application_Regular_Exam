// ======================================================================
//  app.js – the entry point. Only routing lives here.
//  CHANGE PER PROJECT: the list of routes and the logout button id.
// ======================================================================

import { decorateContext } from './middlewares/decorate.js';
import { logout } from './api/users.js';
import { updateNav } from './views/nav.js';

import { homeView } from './views/home.js';
import { catalogView } from './views/catalog.js';
import { createView } from './views/create.js';
import { detailsView } from './views/details.js';
import { editView } from './views/edit.js';
import { searchView } from './views/search.js';
import { loginView } from './views/login.js';
import { registerView } from './views/register.js';

async function loadPage() {
    try {
        const mod = await import('../node_modules/page/page.mjs');
        if (mod && mod.default) {
            return mod.default;
        }
    } catch {}

    for (const file of ['../node_modules/page/index.js', '../node_modules/page/page.js']) {
        try {
            await import(file);
            if (window.page) {
                if (!window.page.redirect) {
                    window.page.redirect = (path) => window.page.show(path);
                }
                return window.page;
            }
        } catch {}
    }

    throw new Error('Could not load page router');
}

let page;

updateNav();
document.querySelector('nav .user a[href="javascript:void(0)"]').addEventListener('click', onLogout);

async function onLogout(event) {
    event.preventDefault();
    const request = logout();  // the session is cleared at once
    updateNav();
    if (page) {
        page.redirect('/');
    }

    try {
        await request;
    } catch (err) {
        // The session is already cleared on our side, so there's nothing else to do
    }
}

loadPage().then((p) => {
    page = p;
    window.page = p;

    // 1. Middleware: runs before every route (adds ctx.render, ctx.user, updates nav)
    page(decorateContext);

    // 2. Routes  (URL pattern -> view function)
    page('/', homeView);
    page('/index.html', () => page.redirect('/')); // the start page may load as /index.html
    page('/catalog', catalogView);
    page('/create', createView);
    page('/details/:id', detailsView);
    page('/edit/:id', editView);
    page('/search', searchView);
    page('/login', loginView);
    page('/register', registerView);

    // 3. Start the router
    page.start();
});
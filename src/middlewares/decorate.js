// ======================================================================
//  decorate.js – page.js middleware that runs BEFORE every route.
//  SAME IN EVERY PROJECT – copy as-is.
//
//  It adds to the page.js context (ctx):
//    ctx.render(template) -> draws a lit-html template inside <main>
//    ctx.user             -> the logged-in user, or null for guests
//  and refreshes the navigation bar on every page change.
// ======================================================================

import { render } from '../../node_modules/lit-html/lit-html.js';
import { getUserData } from '../util.js';
import { updateNav } from '../views/nav.js';

const root = document.querySelector('main');

function renderView(template) {
    render(template, root);
}

export function decorateContext(ctx, next) {
    ctx.render = renderView;
    ctx.user = getUserData();
    if (!ctx.page) {
        ctx.page = window.page;
    }
    updateNav();
    next();
}